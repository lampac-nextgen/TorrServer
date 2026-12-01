package log

import (
	"bytes"
	"encoding/json"
	"log/slog"
	"os"
	"strings"
	"testing"
)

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
	if es := Recent(); strings.HasPrefix(es[len(es)-1].Line, "{") {
		t.Fatalf("Line must stay text: %v", es[len(es)-1].Line)
	}
}

func TestEntryJSONHasLevelName(t *testing.T) {
	b, err := json.Marshal(Entry{Level: slog.LevelWarn, Msg: "m"})
	if err != nil || !strings.Contains(string(b), `"level":"warn"`) {
		t.Fatalf("level not serialized by name: %s %v", b, err)
	}
}
