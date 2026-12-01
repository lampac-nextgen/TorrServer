package log

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"
)

func TestPeerIPIgnoresForwardedHeaders(t *testing.T) {
	gin.SetMode(gin.TestMode)
	c, _ := gin.CreateTestContext(httptest.NewRecorder())
	c.Request = httptest.NewRequest(http.MethodGet, "/", nil)
	c.Request.RemoteAddr = "203.0.113.9:5555"
	c.Request.Header.Set("X-Forwarded-For", "10.1.1.1")
	if got := PeerIP(c); got != "203.0.113.9" {
		t.Fatalf("PeerIP = %q", got)
	}
}

// A reopen that fails once must not end logging: the next write tries again.

func TestAccessClientForwardedOnlyFromLocalPeer(t *testing.T) {
	gin.SetMode(gin.TestMode)
	mk := func(remote string) *gin.Context {
		c, _ := gin.CreateTestContext(httptest.NewRecorder())
		c.Request = httptest.NewRequest(http.MethodGet, "/", nil)
		c.Request.RemoteAddr = remote
		c.Request.Header.Set("X-Forwarded-For", "203.0.113.7")
		return c
	}
	if got := accessClient(mk("127.0.0.1:1")); got != "127.0.0.1 (xff 203.0.113.7)" {
		t.Errorf("local proxy: %q", got)
	}
	if got := accessClient(mk("198.51.100.1:1")); got != "198.51.100.1" {
		t.Errorf("public peer must not be able to set the client: %q", got)
	}
}
