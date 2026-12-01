package log

import (
	"bytes"
	"log"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
)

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

func TestRecentRawFollowsFormat(t *testing.T) {
	core.ring.reset()
	oldF := CurrentFormat()
	SetOutput(&bytes.Buffer{}, FormatJSON)
	t.Cleanup(func() { SetOutput(os.Stderr, oldF); core.ring.reset() })
	Error("raw check")
	raw := RecentRaw()
	if len(raw) == 0 || !strings.HasPrefix(raw[len(raw)-1], "{") {
		t.Fatalf("raw = %v", raw)
	}
	if lines := RecentLines(); strings.HasPrefix(lines[len(lines)-1], "{") {
		t.Fatalf("Line must stay text: %v", lines)
	}
}

func TestLimiterOverflowBucket(t *testing.T) {
	l := NewLimiter(time.Minute)
	now := time.Now()
	l.now = func() time.Time { return now }
	for i := 0; i < limiterMaxKeys; i++ {
		l.seen[string(rune('a'))+string(rune(i+256))] = &limitState{last: now}
	}
	if ok, _ := l.Allow("fresh"); !ok {
		t.Fatal("first overflow key must pass")
	}
	if ok, _ := l.Allow("fresh2"); ok {
		t.Fatal("second overflow key in the interval must be held")
	}
	now = now.Add(2 * time.Minute)
	if ok, held := l.Allow("fresh3"); !ok || held != 0 {
		t.Fatalf("after the interval: ok=%v held=%d", ok, held)
	}
}

func TestRotatorBacksOffAfterFailedRotation(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "a.log")
	r, err := openRotator(path, 20, 2, nil)
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = r.Close() }()
	// A directory where the archive must go makes the rename fail.
	if err := os.Mkdir(path+".1", 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(path+".1", "x"), nil, 0o644); err != nil {
		t.Fatal(err)
	}
	for i := 0; i < 5; i++ {
		if _, err := r.Write([]byte("0123456789abcdef\n")); err != nil {
			t.Fatal(err)
		}
	}
	if r.retryAt.IsZero() {
		t.Fatal("failed rotation must set a retry delay")
	}
}

func TestInitWithKeepsLoggingAcrossReinit(t *testing.T) {
	withRestoredStdio(t)
	dir := t.TempDir()
	a, b := filepath.Join(dir, "a.log"), filepath.Join(dir, "b.log")
	t.Cleanup(Close)
	InitWith(Options{Path: a})
	Info("first")
	InitWith(Options{Path: b})
	Info("second")
	Close()
	if d, _ := os.ReadFile(a); !strings.Contains(string(d), "first") {
		t.Errorf("a.log: %q", d)
	}
	if d, _ := os.ReadFile(b); !strings.Contains(string(d), "second") {
		t.Errorf("b.log: %q", d)
	}
}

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
