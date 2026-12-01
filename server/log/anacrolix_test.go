package log

import (
	"errors"
	"strings"
	"testing"

	anlog "github.com/anacrolix/log"
)

type named string

func (n named) String() string { return `"` + string(n) + `"` }

type client struct{ Big [4]string }

func TestLibraryLevelsAndSub(t *testing.T) {
	buf := capture(t, LevelDebug, FormatText)
	l := LibraryLogger()
	l.Levelf(anlog.Info, "started")
	l.Levelf(anlog.Warning, "slow")
	l.Levelf(anlog.Error, "broken")
	l.Levelf(anlog.Debug, "chatty")
	out := buf.String()
	for _, want := range []string{
		"INFO  [log] started", "WARN  [log] slow", "ERROR [log] broken", "DEBUG [log] chatty",
	} {
		if !strings.Contains(out, want) {
			t.Errorf("output lacks %q:\n%s", want, out)
		}
	}
	if !strings.Contains(out, "src=anacrolix_test.go:") {
		t.Errorf("debug/error lack the library call site:\n%s", out)
	}
}

func TestLibraryNamesBecomeSub(t *testing.T) {
	buf := capture(t, LevelInfo, FormatText)
	LibraryLogger("dlna", "dms").Levelf(anlog.Info, "hello")
	if !strings.Contains(buf.String(), "INFO  [dlna.dms] hello") {
		t.Fatalf("got %q", buf.String())
	}
}

func TestLibraryFilterFollowsLevel(t *testing.T) {
	buf := capture(t, LevelWarn, FormatText)
	l := LibraryLogger()
	l.Levelf(anlog.Info, "no")
	l.Levelf(anlog.Warning, "yes")
	if strings.Contains(buf.String(), "no\n") || !strings.Contains(buf.String(), "yes") {
		t.Fatalf("got %q", buf.String())
	}

	buf = capture(t, LevelNone, FormatText)
	LibraryLogger().Levelf(anlog.Error, "silent")
	if buf.String() != "" {
		t.Fatalf("level none wrote %q", buf.String())
	}
}

func TestLibraryLevellessMessages(t *testing.T) {
	buf := capture(t, LevelInfo, FormatText)
	l := LibraryLogger()
	l.Printf("closing connection: %s", errors.New("EOF"))
	l.Printf("got metadata from peers")
	l.Printf("unexpected error hashing piece with %T: %s", 1, errors.New("short read"))
	l.Println("LPD unable to start", errors.New("no iface"))
	out := buf.String()
	if strings.Contains(out, "closing connection") || strings.Contains(out, "got metadata") {
		t.Errorf("chatter shown at info:\n%s", out)
	}
	for _, want := range []string{"WARN  [log] unexpected error hashing piece with int: short read", "WARN  [log] LPD unable to start no iface"} {
		if !strings.Contains(out, want) {
			t.Errorf("lacks %q:\n%s", want, out)
		}
	}

	buf = capture(t, LevelDebug, FormatText)
	LibraryLogger().Printf("got metadata from peers")
	if !strings.Contains(buf.String(), "DEBUG [log] got metadata from peers") {
		t.Errorf("chatter hidden at debug: %q", buf.String())
	}

	buf = capture(t, LevelError, FormatText)
	LibraryLogger().Printf("unexpected error x")
	if buf.String() != "" {
		t.Errorf("warning shown at error level: %q", buf.String())
	}
}

func TestLibraryValues(t *testing.T) {
	buf := capture(t, LevelInfo, FormatText)
	l := LibraryLogger().WithValues(&client{}) // the client pointer every message carries
	anlog.Fmsg("piece failed").Add("piece", 7).AddValues(named("Show S01"), "url").LogLevel(anlog.Info, l)
	line := buf.String()
	if !strings.Contains(line, "piece=7") || !strings.Contains(line, `ctx="\"Show S01\" url"`) {
		t.Fatalf("values: %q", line)
	}
	if strings.Contains(line, "Big") || strings.Contains(line, "0x") {
		t.Fatalf("client struct leaked: %q", line)
	}
}

type panicky struct{}

func (*panicky) String() string { panic("dropped") }

func TestLibraryValueStringPanicIsContained(t *testing.T) {
	buf := capture(t, LevelInfo, FormatText)
	var p *panicky
	anlog.Fmsg("x").AddValues(p).LogLevel(anlog.Info, LibraryLogger())
	if !strings.Contains(buf.String(), "x") || strings.Contains(buf.String(), "ctx=") {
		t.Fatalf("got %q", buf.String())
	}
}

func TestBridgeLibrarySetsDefault(t *testing.T) {
	buf := capture(t, LevelInfo, FormatText)
	prev := anlog.Default
	t.Cleanup(func() { anlog.Default = prev })
	BridgeLibrary()
	anlog.Default.WithNames("dlna").Levelf(anlog.Info, "up")
	if !strings.Contains(buf.String(), "INFO  [dlna] up") {
		t.Fatalf("got %q", buf.String())
	}
}

func TestLibPackageSub(t *testing.T) {
	for in, want := range map[string]string{
		"github.com/anacrolix/torrent":     "bt",
		"github.com/anacrolix/dht/v2":      "dht",
		"github.com/anacrolix/torrent/mse": "mse",
		"main":                             "main",
	} {
		if got := libPackageSub(in); got != want {
			t.Errorf("libPackageSub(%q) = %q, want %q", in, got, want)
		}
	}
}
