package log

import (
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"unicode/utf8"

	"github.com/gin-gonic/gin"
)

func TestCutKeepsRunesWhole(t *testing.T) {
	s := "[" + strings.Repeat("Ф", 40) // 1 + 80 bytes: byte 64 is inside a letter
	got := Cut(s, 64)
	if !utf8.ValidString(got) || !strings.HasSuffix(got, "...") {
		t.Fatalf("Cut = %q", got)
	}
	if Cut("short", 64) != "short" {
		t.Fatal("short string changed")
	}
}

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
func TestRotatorRecoversFromFailedReopen(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "a.log")
	r, err := openRotator(path, 20, 2, nil)
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = r.Close() }()
	if _, err := r.Write([]byte("0123456789\n")); err != nil {
		t.Fatal(err)
	}
	// Make the next rotation's reopen fail: a directory sits where the file goes.
	_ = r.f.Close()
	r.f = nil
	if err := os.Remove(path); err != nil {
		t.Fatal(err)
	}
	if err := os.Mkdir(path, 0o755); err != nil {
		t.Fatal(err)
	}
	if _, err := r.Write([]byte("x\n")); err == nil {
		t.Fatal("write into an unopenable path should fail")
	}
	if err := os.Remove(path); err != nil {
		t.Fatal(err)
	}
	if _, err := r.Write([]byte("back\n")); err != nil {
		t.Fatalf("write after the path is usable again: %v", err)
	}
}
