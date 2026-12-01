package log

import (
	"bytes"
	"log"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"sync"
	"testing"

	"github.com/gin-gonic/gin"
)

func TestWebLogger(t *testing.T) {
	gin.SetMode(gin.TestMode)
	var buf bytes.Buffer
	old := webLog
	webLog = log.New(&buf, "", 0)
	t.Cleanup(func() { webLog = old })

	r := gin.New()
	r.Use(WebLogger())
	r.POST("/x", func(c *gin.Context) { c.String(http.StatusCreated, "ok") })

	req := httptest.NewRequest(http.MethodPost, "/x?q=1", strings.NewReader("hi"))
	req.Header.Set("Content-Type", "text/plain")
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)
	if w.Code != http.StatusCreated {
		t.Fatal(w.Code)
	}
	if !strings.Contains(buf.String(), "hi") || !strings.Contains(buf.String(), "/x?q=1") || !strings.Contains(buf.String(), "201") {
		t.Fatalf("log %q", buf.String())
	}

	req = httptest.NewRequest(http.MethodPost, "/x", strings.NewReader("secret"))
	req.Header.Set("Content-Type", "multipart/form-data; boundary=x")
	w = httptest.NewRecorder()
	r.ServeHTTP(w, req)
	if !strings.Contains(buf.String(), "body hidden") {
		t.Fatalf("multipart log %q", buf.String())
	}
}

func TestWebLoggerNilSkips(t *testing.T) {
	gin.SetMode(gin.TestMode)
	old := webLog
	webLog = nil
	t.Cleanup(func() { webLog = old })
	r := gin.New()
	r.Use(WebLogger())
	r.GET("/x", func(c *gin.Context) { c.Status(http.StatusNoContent) })
	w := httptest.NewRecorder()
	r.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/x", nil))
	if w.Code != http.StatusNoContent {
		t.Fatal(w.Code)
	}
}

func TestWebLogConcurrent(t *testing.T) {
	var buf bytes.Buffer
	old := webLog
	webLog = log.New(&buf, "", 0)
	t.Cleanup(func() { webLog = old })
	var wg sync.WaitGroup
	for i := 0; i < 40; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			WebLogln("line")
		}()
	}
	wg.Wait()
	if strings.Count(buf.String(), "line") != 40 {
		t.Fatalf("count %d", strings.Count(buf.String(), "line"))
	}
}

func TestWebLoggerHidesSecrets(t *testing.T) {
	gin.SetMode(gin.TestMode)
	var buf bytes.Buffer
	old := getWebLog()
	filesMu.Lock()
	webLog = log.New(&buf, "", 0)
	filesMu.Unlock()
	t.Cleanup(func() { filesMu.Lock(); webLog = old; filesMu.Unlock() })

	r := gin.New()
	r.Use(WebLogger())
	r.POST("/settings", func(c *gin.Context) { c.Status(200) })
	r.GET("/stream", func(c *gin.Context) { c.Status(200) })
	r.POST("/torrents", func(c *gin.Context) { c.Status(200) })

	req := httptest.NewRequest(http.MethodPost, "/settings", strings.NewReader(`{"APIKey":"TOPSECRET"}`))
	req.Header.Set("X-Forwarded-For", "9.9.9.9")
	req.RemoteAddr = "198.51.100.9:5555"
	r.ServeHTTP(httptest.NewRecorder(), req)
	req = httptest.NewRequest(http.MethodPost, "/torrents", strings.NewReader(`{"link":"https://t.example/dl/PASSKEY/x?k=1"}`))
	r.ServeHTTP(httptest.NewRecorder(), req)

	req = httptest.NewRequest(http.MethodGet, "/stream?index=1&link=magnet%3A%3Fxt%3Durn%3Abtih%3Aab%26tr%3Dhttp%253A%252F%252Ft.example%252Fann%253Fpasskey%253DQUERYKEY", nil)
	r.ServeHTTP(httptest.NewRecorder(), req)

	out := buf.String()
	if !strings.Contains(out, "urn:btih:ab") {
		t.Errorf("hash dropped from the query: %s", out)
	}
	for _, leak := range []string{"TOPSECRET", "PASSKEY", "k=1", "9.9.9.9", "QUERYKEY"} {
		if strings.Contains(out, leak) {
			t.Errorf("access log leaks %q: %s", leak, out)
		}
	}
	if !strings.Contains(out, "198.51.100.9") {
		t.Errorf("socket address missing: %s", out)
	}
}

func TestWebLoglnJSON(t *testing.T) {
	var buf bytes.Buffer
	old := getWebLog()
	oldF := CurrentFormat()
	filesMu.Lock()
	webLog = log.New(&buf, " ", log.LstdFlags)
	filesMu.Unlock()
	SetOutput(&bytes.Buffer{}, FormatJSON)
	t.Cleanup(func() { filesMu.Lock(); webLog = old; filesMu.Unlock(); SetOutput(os.Stderr, oldF) })

	WebLogln("200 | GET /x")
	line := strings.TrimSpace(buf.String())
	if !strings.HasPrefix(line, "{") || !strings.Contains(line, `"sub":"access"`) || !strings.Contains(line, "GET /x") {
		t.Fatalf("not a json access record: %q", line)
	}
}
