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

// Every request gets its own sid, so a Disconnect record pairs with one Connect record
// even though the active-stream count goes back down between them.
func TestStreamSIDIsUniqueAndCtxErrOnlyWhenSet(t *testing.T) {
	tor, _ := connectShow(t)
	id := tor.Status().FileStats[0].Id
	buf := captureLog(t, -1)

	for i := 0; i < 3; i++ {
		req := httptest.NewRequest(http.MethodGet, "/stream", nil)
		req.Header.Set("Range", "bytes=0-9")
		if err := tor.Stream(id, req, httptest.NewRecorder()); err != nil {
			t.Fatal(err)
		}
	}
	out := buf.String()
	seen := map[string]bool{}
	for _, line := range strings.Split(out, "\n") {
		if !strings.Contains(line, "Connect client") {
			continue
		}
		i := strings.Index(line, "sid=")
		if i < 0 {
			t.Fatalf("no sid in %q", line)
		}
		sid := strings.Fields(line[i:])[0]
		if seen[sid] {
			t.Fatalf("%s repeated:\n%s", sid, out)
		}
		seen[sid] = true
	}
	if len(seen) != 3 {
		t.Fatalf("%d distinct sids, want 3:\n%s", len(seen), out)
	}
	if strings.Contains(out, "ctx_err") {
		t.Errorf("a clean finish logged ctx_err:\n%s", out)
	}
	if strings.Contains(out, "path=") {
		t.Errorf("the full path is back in the record:\n%s", out)
	}
}

func TestStreamDebugWriterForwardsFlushAndUnwrap(t *testing.T) {
	rec := httptest.NewRecorder()
	w := &streamDebugWriter{ResponseWriter: rec}
	w.Flush()
	if !rec.Flushed {
		t.Error("Flush not forwarded")
	}
	if w.Unwrap() != http.ResponseWriter(rec) {
		t.Error("Unwrap must return the wrapped writer")
	}
}
