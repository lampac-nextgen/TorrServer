package torr

import (
	"strings"
	"testing"

	"github.com/anacrolix/torrent"

	"server/log"
	"server/torr/offlinetest"
)

func preloadRecords(hash string) []log.Entry {
	return log.Search(log.Query{MinLevel: log.LevelDebug, Sub: "preload", Contains: hash})
}

// A preload writes a start record and a finish record with the amount read, the
// speed and the swarm, so a slow preload can be read from the log.
func TestPreloadLogsStartAndFinish(t *testing.T) {
	show := offlinetest.WriteShow(t)
	tor, _ := connectSeeded(t, show)
	hash := tor.Hash().HexString()
	before := len(preloadRecords(hash))

	tor.Preload(1, 4<<10)

	var started, finished string
	for _, e := range preloadRecords(hash)[before:] {
		switch e.Msg {
		case "Preload started":
			started = e.Line
		case "Preload finished":
			finished = e.Line
		}
	}
	for _, want := range []string{"hash=" + hash, "file=", "target="} {
		if !strings.Contains(started, want) {
			t.Errorf("start record lacks %q: %q", want, started)
		}
	}
	for _, want := range []string{"preloaded=", "target=", "percent=", "speed=", "peers=", "total_peers=", "seeds=", "elapsed=", "avg_speed="} {
		if !strings.Contains(finished, want) {
			t.Errorf("finish record lacks %q: %q", want, finished)
		}
	}
}

func TestPreloadAttrsPercent(t *testing.T) {
	got := preloadAttrs("h", 50, 200, 1024, torrent.TorrentStats{})
	var percent any
	for i := 0; i+1 < len(got); i += 2 {
		if got[i] == "percent" {
			percent = got[i+1]
		}
	}
	if percent != 25 {
		t.Fatalf("percent = %v, want 25 (%v)", percent, got)
	}
	// No target: no percent, no division by zero.
	for _, v := range preloadAttrs("h", 5, 0, 0, torrent.TorrentStats{}) {
		if v == "percent" {
			t.Fatal("percent reported without a target")
		}
	}
}
