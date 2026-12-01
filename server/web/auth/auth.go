package auth

import (
	"encoding/base64"
	"encoding/json"
	"net/http"
	"os"
	"strings"
	"time"
	"unsafe"

	"github.com/gin-gonic/gin"

	"server/log"
	"server/settings"
)

func SetupAuth(engine *gin.Engine) {
	if !settings.HttpAuth {
		return
	}
	setupAccounts(engine)
}

func readAccounts(path string) gin.Accounts {
	buf, err := os.ReadFile(path)
	if err != nil {
		return nil
	}
	var accs gin.Accounts
	err = json.Unmarshal(buf, &accs)
	if err != nil {
		log.Error("Parse accs.db failed", log.AttrSub, "auth", "err", err)
	}
	return accs
}

type authPair struct {
	value string
	user  string
}
type authPairs []authPair

func (a authPairs) searchCredential(authValue string) (string, bool) {
	if authValue == "" {
		return "", false
	}
	for _, pair := range a {
		if pair.value == authValue {
			return pair.user, true
		}
	}
	return "", false
}

func BasicAuth(accounts gin.Accounts) gin.HandlerFunc {
	return pairsAuth(processAccounts(accounts))
}

// pairsAuth marks the request as needing auth and sets the user whose
// credentials it carries.
func pairsAuth(pairs authPairs) gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Set("auth_required", true)

		user, found := pairs.searchCredential(c.Request.Header.Get("Authorization"))
		if found {
			c.Set(gin.AuthUserKey, user)
			return
		}

		if initData := c.GetHeader("X-Telegram-Init-Data"); initData != "" {
			if tgUser, ok := TryTelegramAuth(initData); ok {
				c.Set(gin.AuthUserKey, tgUser)
			}
		}
	}
}

// authFailLimiter writes one record per client a minute (with the number held back), so a
// password guess run is visible without filling the log.
var authFailLimiter = log.NewLimiter(time.Minute)

// noteAuthFailure records a request that presented credentials and was refused. A request
// with none is the normal first step of a browser or a probe and is not a failure.
func noteAuthFailure(c *gin.Context) {
	header := c.GetHeader("Authorization")
	tg := c.GetHeader("X-Telegram-Init-Data") != ""
	if header == "" && !tg {
		return
	}
	client := log.PeerIP(c)
	ok, held := authFailLimiter.Allow(client)
	if !ok {
		return
	}
	args := []any{log.AttrSub, "auth", "client", client, "path", c.Request.URL.Path}
	if tg {
		args = append(args, "method", "telegram")
	} else {
		args = append(args, "method", "basic", "user", basicUser(header))
	}
	if held > 0 {
		args = append(args, "suppressed", held)
	}
	log.Warn("Authentication failed", args...)
}

// basicUser is the user name of a Basic header, cut short; the password is never read out.
func basicUser(header string) string {
	const prefix = "basic "
	if len(header) <= len(prefix) || !strings.EqualFold(header[:len(prefix)], prefix) {
		return "-"
	}
	raw, err := base64.StdEncoding.DecodeString(strings.TrimSpace(header[len(prefix):]))
	if err != nil {
		return "-"
	}
	// Without a colon this is not a user:password pair; it may be a password or token.
	user, _, ok := strings.Cut(string(raw), ":")
	if !ok {
		return "-"
	}
	return log.Cut(user, 64)
}

func CheckAuth() gin.HandlerFunc {
	return func(c *gin.Context) {
		if !settings.HttpAuth {
			return
		}

		if _, ok := c.Get(gin.AuthUserKey); ok {
			return
		}

		if initData := c.GetHeader("X-Telegram-Init-Data"); initData != "" {
			if user, ok := TryTelegramAuth(initData); ok {
				c.Set(gin.AuthUserKey, user)
				return
			}
		}

		noteAuthFailure(c)

		// SPA XHR/fetch probes must not trigger the browser's native Basic dialog.
		// Third-party clients that already send Authorization never hit this path.
		if !shouldSendBasicChallenge(c) {
			c.AbortWithStatus(http.StatusUnauthorized)
			return
		}

		c.Header("WWW-Authenticate", "Basic realm=Authorization Required")
		c.AbortWithStatus(http.StatusUnauthorized)
	}
}

// shouldSendBasicChallenge is false for typical SPA/API clients (JSON Accept,
// X-Requested-With, or Sec-Fetch-Mode: cors) so axios can show a custom login UI.
func shouldSendBasicChallenge(c *gin.Context) bool {
	accept := strings.ToLower(c.GetHeader("Accept"))
	if strings.Contains(accept, "application/json") || strings.Contains(accept, "+json") {
		return false
	}
	if c.GetHeader("X-Requested-With") != "" {
		return false
	}
	if strings.EqualFold(c.GetHeader("Sec-Fetch-Mode"), "cors") {
		return false
	}
	return true
}

func processAccounts(accounts gin.Accounts) authPairs {
	pairs := make(authPairs, 0, len(accounts))
	for user, password := range accounts {
		value := authorizationHeader(user, password)
		pairs = append(pairs, authPair{
			value: value,
			user:  user,
		})
	}
	return pairs
}

func authorizationHeader(user, password string) string {
	base := user + ":" + password
	return "Basic " + base64.StdEncoding.EncodeToString(StringToBytes(base))
}

func StringToBytes(s string) (b []byte) {
	return unsafe.Slice(unsafe.StringData(s), len(s))
}
