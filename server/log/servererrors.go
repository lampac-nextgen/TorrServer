package log

import (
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
			route = c.Request.URL.Path
		}
		ok, held := serverErrorLimiter.Allow(c.Request.Method + " " + route)
		if !ok {
			return
		}
		args := []any{AttrSub, "web", "method", c.Request.Method, "path", c.Request.URL.Path,
			"status", status, "dur", time.Since(start).Round(time.Millisecond), "client", c.ClientIP()}
		if err := c.Errors.Last(); err != nil {
			msg := strings.Join(strings.Fields(err.Error()), " ")
			if len(msg) > 200 {
				msg = msg[:200] + "..."
			}
			args = append(args, "err", msg)
		}
		if held > 0 {
			args = append(args, "suppressed", held)
		}
		Error("Request failed", args...)
	}
}

// MarkFailureLogged tells ServerErrors that the failure of this request is in the log.
func MarkFailureLogged(c *gin.Context) { c.Set(ctxLoggedKey, true) }
