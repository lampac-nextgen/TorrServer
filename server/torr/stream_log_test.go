package torr

import (
	"bytes"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"sync"
	"testing"

	tlog "server/log"
)

type lockedBuf struct {
	mu sync.Mutex
	b  bytes.Buffer
}

func (l *lockedBuf) Write(p []byte) (int, error) {
	l.mu.Lock()
	defer l.mu.Unlock()
	return l.b.Write(p)
}

func (l *lockedBuf) String() string {
	l.mu.Lock()
	defer l.mu.Unlock()
	return l.b.String()
}

func captureLog(t *testing.T, level int) *lockedBuf {
	t.Helper()
	buf := &lockedBuf{}
	prev := tlog.GetLevel()
	tlog.SetOutput(buf, tlog.FormatText)
	tlog.SetLevel(tlog.LevelInfo)
	if level < 0 {
		tlog.SetLevel(tlog.LevelDebug)
	}
	t.Cleanup(func() {
		tlog.SetOutput(os.Stderr, tlog.FormatText)
		tlog.SetLevel(prev)
	})
	return buf
}

func TestStreamLogsRequestAtDebug(t *testing.T) {
	tor, _ := connectShow(t)
	id := tor.Status().FileStats[0].Id
	buf := captureLog(t, -1)

	req := httptest.NewRequest(http.MethodGet, "/stream", nil)
	req.RemoteAddr = "127.0.0.1:9"
	req.Header.Set("Range", "bytes=0-99")
	w := httptest.NewRecorder()
	if err := tor.Stream(id, req, w); err != nil {
		t.Fatal(err)
	}
	out := buf.String()
	for _, want := range []string{
		"DEBUG [stream] Connect client", "remote=127.0.0.1:9", `range="bytes=0-99"`, "hash=" + tor.Hash().HexString(),
		"DEBUG [stream] Disconnect client", "status=206", "sent=100",
	} {
		if !strings.Contains(out, want) {
			t.Errorf("log lacks %q:\n%s", want, out)
		}
	}
}

func TestStreamLogsNothingAtInfo(t *testing.T) {
	tor, _ := connectShow(t)
	id := tor.Status().FileStats[0].Id
	buf := captureLog(t, 0)

	req := httptest.NewRequest(http.MethodGet, "/stream", nil)
	req.RemoteAddr = "127.0.0.1:9"
	if err := tor.Stream(id, req, httptest.NewRecorder()); err != nil {
		t.Fatal(err)
	}
	if strings.Contains(buf.String(), "[stream]") {
		t.Fatalf("stream logged at info:\n%s", buf.String())
	}
}
