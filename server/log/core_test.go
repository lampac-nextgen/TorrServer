package log

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	stdlog "log"
	"log/slog"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"testing"
	"time"

	"server/leakcheck"
)

type syncBuf struct {
	mu sync.Mutex
	b  bytes.Buffer
}

func (s *syncBuf) Write(p []byte) (int, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.b.Write(p)
}

func (s *syncBuf) String() string {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.b.String()
}

// capture points the logger at a buffer and restores it afterwards.
func capture(t *testing.T, level slog.Level, f Format) *syncBuf {
	t.Helper()
	buf := &syncBuf{}
	core.mu.Lock()
	prevW, prevF := core.w, core.format
	core.mu.Unlock()
	prevLevel := core.level.Level()
	core.configure(buf, f)
	core.level.Set(level)
	core.ring.reset()
	t.Cleanup(func() {
		core.configure(prevW, prevF)
		core.level.Set(prevLevel)
		core.ring.reset()
	})
	return buf
}

func TestParseLevel(t *testing.T) {
	cases := map[string]slog.Level{
		"": LevelInfo, "info": LevelInfo, "INFO": LevelInfo, " debug ": LevelDebug,
		"warn": LevelWarn, "warning": LevelWarn, "error": LevelError,
		"none": LevelNone, "off": LevelNone, "mute": LevelNone,
	}
	for in, want := range cases {
		got, err := ParseLevel(in)
		if err != nil || got != want {
			t.Errorf("ParseLevel(%q) = %v, %v; want %v", in, got, err, want)
		}
	}
	if _, err := ParseLevel("loud"); err == nil {
		t.Error("ParseLevel(loud) accepted")
	}
}

func TestParseFormat(t *testing.T) {
	for in, want := range map[string]Format{"": FormatText, "text": FormatText, "JSON": FormatJSON} {
		if got, err := ParseFormat(in); err != nil || got != want {
			t.Errorf("ParseFormat(%q) = %v, %v", in, got, err)
		}
	}
	if _, err := ParseFormat("xml"); err == nil {
		t.Error("ParseFormat(xml) accepted")
	}
}

func TestLevelFilter(t *testing.T) {
	buf := capture(t, LevelWarn, FormatText)
	Debug("d")
	Info("i")
	Warn("w")
	Error("e")
	out := buf.String()
	if strings.Contains(out, " d\n") || strings.Contains(out, " i\n") {
		t.Fatalf("below-level records written:\n%s", out)
	}
	if !strings.Contains(out, "WARN  w") || !strings.Contains(out, "ERROR e") {
		t.Fatalf("missing records:\n%s", out)
	}
	if got := len(Recent()); got != 2 {
		t.Fatalf("ring holds %d records, want 2", got)
	}
}

func TestLevelNoneWritesNothing(t *testing.T) {
	buf := capture(t, LevelNone, FormatText)
	Error("e")
	Panic("p", "boom")
	if buf.String() != "" || len(Recent()) != 0 {
		t.Fatalf("level none wrote %q", buf.String())
	}
}

func TestSetLevelAtRunTime(t *testing.T) {
	buf := capture(t, LevelInfo, FormatText)
	Debug("hidden")
	SetLevel(LevelDebug)
	Debug("shown")
	if GetLevel() != LevelDebug || !Enabled(LevelDebug) {
		t.Fatal("level not applied")
	}
	if strings.Contains(buf.String(), "hidden") || !strings.Contains(buf.String(), "shown") {
		t.Fatalf("got:\n%s", buf.String())
	}
}

func TestTextFormat(t *testing.T) {
	buf := capture(t, LevelDebug, FormatText)
	With(AttrSub, "stream").Info("Connect client", "sid", 17, "remote", "10.0.0.1:5", "name", "a b", "ok", true, "dur", 1500*time.Millisecond)
	line := strings.TrimRight(buf.String(), "\n")
	for _, want := range []string{
		"INFO  [stream] Connect client ",
		"sid=17", "remote=10.0.0.1:5", `name="a b"`, "ok=true", "dur=1.5s",
	} {
		if !strings.Contains(line, want) {
			t.Errorf("line %q lacks %q", line, want)
		}
	}
	if !strings.HasSuffix(strings.SplitN(line, " ", 2)[0], "Z") {
		t.Errorf("timestamp is not UTC: %q", line)
	}
	if strings.Contains(line, "src=") {
		t.Errorf("info record carries a source: %q", line)
	}
}

func TestSourceOnDebugAndError(t *testing.T) {
	buf := capture(t, LevelDebug, FormatText)
	Debug("d")
	Error("e")
	Info("i")
	lines := strings.Split(strings.TrimSpace(buf.String()), "\n")
	if len(lines) != 3 {
		t.Fatalf("lines: %q", lines)
	}
	if !strings.Contains(lines[0], "src=core_test.go:") || !strings.Contains(lines[1], "src=core_test.go:") {
		t.Errorf("debug/error lack caller:\n%s", buf.String())
	}
	if strings.Contains(lines[2], "src=") {
		t.Errorf("info has a caller: %q", lines[2])
	}
}

func TestJSONFormat(t *testing.T) {
	buf := capture(t, LevelInfo, FormatJSON)
	With(AttrSub, "dht").Warn("no <peers>", "n", 3, "err", errors.New("timeout"), "f", 1.5, "ok", false)
	var rec map[string]any
	if err := json.Unmarshal(buf.b.Bytes(), &rec); err != nil {
		t.Fatalf("not json: %v\n%s", err, buf.String())
	}
	if rec["lvl"] != "warn" || rec["sub"] != "dht" || rec["msg"] != "no <peers>" ||
		rec["n"] != float64(3) || rec["err"] != "timeout" || rec["f"] != 1.5 || rec["ok"] != false {
		t.Fatalf("record: %v", rec)
	}
	if _, err := time.Parse(timeLayout, rec["ts"].(string)); err != nil {
		t.Fatalf("ts: %v", err)
	}
	// The ring keeps the text rendering whatever the file format is.
	if es := Recent(); len(es) != 1 || !strings.Contains(es[0].Line, "[dht] no <peers>") {
		t.Fatalf("ring: %+v", es)
	}
}

func TestNewlinesCannotForgeRecords(t *testing.T) {
	buf := capture(t, LevelInfo, FormatText)
	Info("name\n2099-01-01T00:00:00.000Z ERROR forged", "who", "a\r\nb", "[x\ny]", 1)
	if got := strings.Count(buf.String(), "\n"); got != 1 {
		t.Fatalf("record spans %d lines:\n%q", got, buf.String())
	}
}

func TestWithAttrsAndGroups(t *testing.T) {
	buf := capture(t, LevelInfo, FormatText)
	l := With("hash", "ab12").With(AttrSub, "torr")
	l.Info("added", slog.Group("file", "idx", 2, "name", "x"))
	line := buf.String()
	for _, want := range []string{"[torr] added", "hash=ab12", "file.idx=2", "file.name=x"} {
		if !strings.Contains(line, want) {
			t.Errorf("%q lacks %q", line, want)
		}
	}
	h := l.h.WithGroup("g").WithAttrs([]slog.Attr{slog.Int("k", 1)}).(*handler)
	buf2 := capture(t, LevelInfo, FormatText)
	r := slog.NewRecord(time.Now(), slog.LevelInfo, "m", 0)
	r.Add("z", 2)
	_ = h.Handle(context.Background(), r)
	if !strings.Contains(buf2.String(), "g.k=1") || !strings.Contains(buf2.String(), "g.z=2") {
		t.Fatalf("group prefix: %q", buf2.String())
	}
}

func TestFormattedHelpers(t *testing.T) {
	buf := capture(t, LevelDebug, FormatText)
	Debugf("a %d", 1)
	Infof("b %s", "x")
	Warnf("c %v", true)
	Errorf("d %v", 2.5)
	l := With(AttrSub, "x")
	l.Debugf("e")
	l.Infof("f")
	l.Warnf("g")
	l.Errorf("h")
	l.Debug("i")
	l.Info("j")
	l.Warn("k")
	l.Error("l")
	if n := strings.Count(buf.String(), "\n"); n != 12 {
		t.Fatalf("%d records:\n%s", n, buf.String())
	}
}

func TestStdLogBridge(t *testing.T) {
	buf := capture(t, LevelInfo, FormatText)
	applySink(buf, FormatText)
	t.Cleanup(func() { Close() })
	stdlog.Printf("legacy %d", 7)
	if !strings.Contains(buf.String(), "INFO  legacy 7\n") {
		t.Fatalf("got %q", buf.String())
	}
}

func TestPanicWritesStack(t *testing.T) {
	buf := capture(t, LevelInfo, FormatText)
	func() {
		defer func() {
			if r := recover(); r != nil {
				Panic("handler crashed", r)
			}
		}()
		panic("boom")
	}()
	out := buf.String()
	for _, want := range []string{"ERROR handler crashed: boom", "core_test.go", "TestPanicWritesStack"} {
		if !strings.Contains(out, want) {
			t.Errorf("output lacks %q:\n%s", want, out)
		}
	}
	if strings.Contains(strings.SplitN(out, "\n", 2)[0], "stack=") {
		t.Errorf("stack leaked into the header line:\n%s", out)
	}
	es := Recent()
	if len(es) != 1 || !strings.Contains(es[0].Line, "TestPanicWritesStack") {
		t.Fatalf("ring lacks the stack: %+v", es)
	}
}

func TestPanicJSONKeepsStackInOneRecord(t *testing.T) {
	buf := capture(t, LevelInfo, FormatJSON)
	With(AttrSub, "web").Panic("crash", "boom")
	var rec map[string]any
	if err := json.Unmarshal(buf.b.Bytes(), &rec); err != nil {
		t.Fatalf("not one json record: %v\n%s", err, buf.String())
	}
	if !strings.Contains(rec["stack"].(string), "goroutine") {
		t.Fatalf("stack: %v", rec["stack"])
	}
}

func TestRingOverwritesOldest(t *testing.T) {
	r := newRing(3)
	for i := 0; i < 5; i++ {
		r.add(Entry{Msg: string(rune('a' + i))})
	}
	var got string
	for _, e := range r.snapshot() {
		got += e.Msg
	}
	if got != "cde" {
		t.Fatalf("got %q", got)
	}
	r.reset()
	if len(r.snapshot()) != 0 {
		t.Fatal("reset left entries")
	}
}

func TestRingConcurrent(t *testing.T) {
	capture(t, LevelInfo, FormatText)
	var wg sync.WaitGroup
	for i := 0; i < 8; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for j := 0; j < 200; j++ {
				Info("x", "j", j)
				_ = Recent()
			}
		}()
	}
	wg.Wait()
	if n := len(Recent()); n != DefaultRingSize {
		t.Fatalf("ring holds %d", n)
	}
}

func TestDisabledLevelDoesNotAllocate(t *testing.T) {
	capture(t, LevelInfo, FormatText)
	if n := testing.AllocsPerRun(100, func() { Debug("x", "a", 1) }); n > 0 {
		t.Fatalf("disabled Debug allocates %v", n)
	}
}

func TestRotateKeepsArchives(t *testing.T) {
	path := filepath.Join(t.TempDir(), "s.log")
	r, err := openRotator(path, 100, 2, nil)
	if err != nil {
		t.Fatal(err)
	}
	line := strings.Repeat("x", 59) + "\n" // two lines fit, the third rotates
	for i := 0; i < 9; i++ {
		if _, err := r.Write([]byte(line)); err != nil {
			t.Fatal(err)
		}
	}
	_ = r.Close()
	for _, p := range []string{path, path + ".1", path + ".2"} {
		if _, err := os.Stat(p); err != nil {
			t.Errorf("missing %s: %v", p, err)
		}
	}
	if _, err := os.Stat(path + ".3"); err == nil {
		t.Error("archive beyond keep exists")
	}
	if fi, _ := os.Stat(path); fi.Size() > 100 {
		t.Errorf("live file is %d bytes", fi.Size())
	}
}

func TestRotateOversizedFileOnOpen(t *testing.T) {
	path := filepath.Join(t.TempDir(), "s.log")
	if err := os.WriteFile(path, bytes.Repeat([]byte("y"), 200), 0o666); err != nil {
		t.Fatal(err)
	}
	r, err := openRotator(path, 100, 3, nil)
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = r.Close() }()
	if fi, _ := os.Stat(path); fi.Size() != 0 {
		t.Errorf("live file not fresh: %d", fi.Size())
	}
	if fi, err := os.Stat(path + ".1"); err != nil || fi.Size() != 200 {
		t.Errorf("archive: %v %v", fi, err)
	}
}

func TestRotateReopenCallback(t *testing.T) {
	path := filepath.Join(t.TempDir(), "s.log")
	var opens int
	r, err := openRotator(path, 50, 1, func(*os.File) { opens++ })
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = r.Close() }()
	for i := 0; i < 4; i++ {
		_, _ = r.Write([]byte(strings.Repeat("z", 30)))
	}
	if opens < 2 {
		t.Fatalf("onOpen ran %d times; rotation must re-run it", opens)
	}
}

func TestWriteAfterClose(t *testing.T) {
	r, err := openRotator(filepath.Join(t.TempDir(), "s.log"), 100, 1, nil)
	if err != nil {
		t.Fatal(err)
	}
	_ = r.Close()
	if _, err := r.Write([]byte("x")); err == nil {
		t.Fatal("write on a closed rotator succeeded")
	}
	if err := r.Close(); err != nil {
		t.Fatal(err)
	}
}

func TestInitWithWritesFileAndNoLeak(t *testing.T) {
	withRestoredStdio(t)
	base := runtime.NumGoroutine()
	path := filepath.Join(t.TempDir(), "srv.log")
	InitWith(Options{Path: path, Level: LevelDebug, Format: FormatJSON})
	Debug("hello", "k", 1)
	Close()
	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(data), `"msg":"hello"`) || !strings.Contains(string(data), `"k":1`) {
		t.Fatalf("file: %s", data)
	}
	leakcheck.AssertNoGoroutineLeak(t, base)
}

func TestSyncDebug(t *testing.T) {
	capture(t, LevelInfo, FormatText)
	t.Cleanup(func() { levelPinned.Store(false) })

	levelPinned.Store(false)
	SyncDebug(true)
	if GetLevel() != LevelDebug {
		t.Fatal("EnableDebug did not raise the level")
	}
	SyncDebug(false)
	if GetLevel() != LevelInfo {
		t.Fatal("clearing EnableDebug did not restore info")
	}

	levelPinned.Store(true)
	SetLevel(LevelWarn)
	SyncDebug(true)
	if GetLevel() != LevelWarn {
		t.Fatal("a pinned level was changed by EnableDebug")
	}
}

func TestSearchFiltersAndSubsystems(t *testing.T) {
	capture(t, LevelDebug, FormatText)
	With(AttrSub, "stream").Debug("seek", "n", 1)
	With(AttrSub, "stream").Warn("slow peer")
	With(AttrSub, "dht").Info("bootstrapped")
	Error("no sub")

	if got := Search(Query{MinLevel: LevelWarn}); len(got) != 2 {
		t.Errorf("warn+: %d records", len(got))
	}
	if got := Search(Query{MinLevel: LevelDebug, Sub: "stream"}); len(got) != 2 {
		t.Errorf("sub=stream: %d records", len(got))
	}
	if got := Search(Query{MinLevel: LevelDebug, Contains: "BOOT"}); len(got) != 1 || got[0].Sub != "dht" {
		t.Errorf("contains: %+v", got)
	}
	if got := Search(Query{MinLevel: LevelDebug, Limit: 2}); len(got) != 2 || got[1].Msg != "no sub" {
		t.Errorf("limit keeps the newest: %+v", got)
	}
	if got := Search(Query{MinLevel: LevelDebug, Contains: "absent"}); len(got) != 0 {
		t.Errorf("no match returned %d", len(got))
	}
	if got := Subsystems(); strings.Join(got, ",") != "dht,stream" {
		t.Errorf("subsystems: %v", got)
	}
}

func TestEntryJSONUsesLevelName(t *testing.T) {
	capture(t, LevelInfo, FormatText)
	With(AttrSub, "web").Warn("careful")
	b, err := json.Marshal(Recent())
	if err != nil {
		t.Fatal(err)
	}
	var out []map[string]any
	if err := json.Unmarshal(b, &out); err != nil {
		t.Fatal(err)
	}
	if len(out) != 1 || out[0]["level"] != "warn" || out[0]["sub"] != "web" || out[0]["msg"] != "careful" {
		t.Fatalf("got %s", b)
	}
}

func TestPinLevelAndFormat(t *testing.T) {
	capture(t, LevelInfo, FormatJSON)
	t.Cleanup(func() { levelPinned.Store(false) })
	levelPinned.Store(false)
	SetLevel(LevelWarn)
	PinLevel()
	SyncDebug(true)
	if GetLevel() != LevelWarn {
		t.Fatal("pinned level was changed")
	}
	if CurrentFormat() != FormatJSON {
		t.Fatal("format not reported")
	}
}

func TestErrTextIsOneLine(t *testing.T) {
	if got := ErrText(nil); got != "" {
		t.Fatalf("nil error: %q", got)
	}
	err := errors.New("racing lookup:\n\tlookup a: no route to host\n\tcontext deadline exceeded\n")
	got := ErrText(err)
	want := "racing lookup: | lookup a: no route to host | context deadline exceeded"
	if got != want {
		t.Fatalf("got %q want %q", got, want)
	}
	if strings.ContainsAny(got, "\n\t") {
		t.Fatalf("still multi-line: %q", got)
	}
}
