package log

import (
	"net"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

// ctxLoggedKey marks a request whose failure is already in the log (a recovered panic).
const ctxLoggedKey = "ts_failure_logged"

var serverErrorLimiter = NewLimiter(10 * time.Second)

// ServerErrors writes one error record for every response with a 5xx status that no
// other record covers. Handlers answer with AbortWithError or JSON 500 and say nothing
// else, so without this a failing endpoint is visible only in the access log, which is
// off by default. The query is not logged; a repeating failure is written once per
// interval per route with the number held back.
func ServerErrors() gin.HandlerFunc {
	return func(c *gin.Context) {
		start := time.Now()
		c.Next()
		status := c.Writer.Status()
		if status < http.StatusInternalServerError {
			return
		}
		if _, done := c.Get(ctxLoggedKey); done {
			return
		}
		route := c.FullPath()
		if route == "" {
			// The raw path is client-chosen; as a key it would flood the limiter.
			route = "(no route)"
		}
		ok, held := serverErrorLimiter.Allow(c.Request.Method + " " + route)
		if !ok {
			return
		}
		args := []any{AttrSub, "web", "method", c.Request.Method, "path", c.Request.URL.Path,
			"status", status, "dur", time.Since(start).Round(time.Millisecond), "client", PeerIP(c)}
		if err := c.Errors.Last(); err != nil {
			msg := Redact(strings.Join(strings.Fields(err.Error()), " "))
			msg = Cut(msg, 200)
			args = append(args, "err", msg)
		}
		if held > 0 {
			args = append(args, "suppressed", held)
		}
		Error("Request failed", args...)
	}
}

// PeerIP is the address of the connection that sent the request. Records use it, not
// c.ClientIP(): gin trusts X-Forwarded-For from any peer, so that value is whatever the
// client wrote, and the WAF decides by the socket address too.
func PeerIP(c *gin.Context) string {
	host, _, err := net.SplitHostPort(c.Request.RemoteAddr)
	if err != nil {
		host = strings.Trim(c.Request.RemoteAddr, "[]")
	}
	host, _, _ = strings.Cut(host, "%")
	return host
}

// MarkFailureLogged tells ServerErrors that the failure of this request is in the log.
func MarkFailureLogged(c *gin.Context) { c.Set(ctxLoggedKey, true) }

// accessClient is the client column of the access log: the socket address, plus the
// X-Forwarded-For value when the peer is a local or private address (a reverse proxy
// on the same host or network). From any other peer the header is client-chosen and ignored.
func accessClient(c *gin.Context) string {
	peer := PeerIP(c)
	ip := net.ParseIP(peer)
	if ip == nil || (!ip.IsLoopback() && !ip.IsPrivate()) {
		return peer
	}
	fwd := strings.Join(strings.Fields(c.GetHeader("X-Forwarded-For")), "")
	if fwd == "" {
		return peer
	}
	return peer + " (xff " + Cut(fwd, 64) + ")"
}
