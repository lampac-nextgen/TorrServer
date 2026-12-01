package log

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
)

func recoveryEngine() *gin.Engine {
	gin.SetMode(gin.TestMode)
	r := gin.New()
	r.Use(Recovery())
	r.GET("/boom", func(*gin.Context) { panic("boom") })
	r.GET("/abort", func(*gin.Context) { panic(http.ErrAbortHandler) })
	r.GET("/ok", func(c *gin.Context) { c.String(http.StatusOK, "ok") })
	return r
}

func TestRecoveryLogsPanicWithStack(t *testing.T) {
	buf := capture(t, LevelInfo, FormatText)
	w := httptest.NewRecorder()
	recoveryEngine().ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/boom?token=secret", nil))
	if w.Code != http.StatusInternalServerError {
		t.Fatalf("status %d", w.Code)
	}
	out := buf.String()
	for _, want := range []string{"ERROR [web] Handler panicked: boom", "method=GET", "path=/boom", "recovery_test.go"} {
		if !strings.Contains(out, want) {
			t.Errorf("output lacks %q:\n%s", want, out)
		}
	}
	if strings.Contains(out, "secret") {
		t.Errorf("query string leaked into the log:\n%s", out)
	}
}

func TestRecoveryAbortHandlerIsNotAFault(t *testing.T) {
	buf := capture(t, LevelInfo, FormatText)
	w := httptest.NewRecorder()
	recoveryEngine().ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/abort", nil))
	if buf.String() != "" {
		t.Fatalf("abort logged at info: %q", buf.String())
	}
	if w.Code != http.StatusInternalServerError {
		t.Fatalf("status %d", w.Code)
	}
}

func TestRecoveryPassesNormalRequests(t *testing.T) {
	buf := capture(t, LevelDebug, FormatText)
	w := httptest.NewRecorder()
	recoveryEngine().ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/ok", nil))
	if w.Code != http.StatusOK || buf.String() != "" {
		t.Fatalf("status %d, log %q", w.Code, buf.String())
	}
}
