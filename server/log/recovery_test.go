package log

import (
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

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

func TestServerErrorsLogsFiveHundredsOnce(t *testing.T) {
	gin.SetMode(gin.TestMode)
	serverErrorLimiter = NewLimiter(time.Hour)
	r := gin.New()
	r.Use(ServerErrors(), Recovery())
	r.GET("/fail", func(c *gin.Context) {
		_ = c.AbortWithError(http.StatusInternalServerError, errors.New("torrent connection timeout"))
	})
	r.GET("/boom", func(c *gin.Context) { panic("kaput") })
	r.GET("/missing", func(c *gin.Context) { c.Status(http.StatusNotFound) })
	run := func(path string) {
		r.ServeHTTP(httptest.NewRecorder(), httptest.NewRequest(http.MethodGet, path+"?secret=1", nil))
	}
	start := time.Now()
	for i := 0; i < 3; i++ {
		run("/fail")
	}
	run("/boom")
	run("/missing")

	var failed, panicked, other int
	for _, e := range Search(Query{MinLevel: LevelDebug}) {
		if e.Time.Before(start) {
			continue
		}
		switch {
		case e.Msg == "Request failed":
			failed++
			if !strings.Contains(e.Line, "path=/fail") || !strings.Contains(e.Line, "status=500") ||
				!strings.Contains(e.Line, "torrent connection timeout") || strings.Contains(e.Line, "secret") {
				t.Errorf("record: %s", e.Line)
			}
		case strings.HasPrefix(e.Msg, "Handler panicked"):
			panicked++
		default:
			other++
		}
	}
	if failed != 1 {
		t.Errorf("%d Request failed records for 3 identical failures, want 1", failed)
	}
	if panicked != 1 {
		t.Errorf("%d panic records, want 1 (and no second Request failed for it)", panicked)
	}
}
