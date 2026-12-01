package log

import (
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
)

// Recovery is gin.Recovery with the panic in this log: one error record with the
// request and the stack, instead of an unstructured dump on stderr. The client
// gets a bare 500. A connection closed by the peer is left alone, as in gin.
func Recovery() gin.HandlerFunc {
	// gin logs to this writer itself; the record below replaces it.
	return gin.CustomRecoveryWithWriter(io.Discard, func(c *gin.Context, recovered any) {
		l := With(AttrSub, "web", "method", c.Request.Method, "path", c.Request.URL.Path, "client", c.ClientIP())
		if recovered == http.ErrAbortHandler {
			// The deliberate way for a handler to drop a connection, not a fault.
			l.Debug("Handler aborted the request")
		} else {
			l.Panic("Handler panicked", recovered)
		}
		MarkFailureLogged(c)
		c.AbortWithStatus(http.StatusInternalServerError)
	})
}
