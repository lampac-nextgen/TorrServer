package torr

import (
	"strings"
	"testing"
	"time"

	"server/log"
	"server/settings"
	"server/torr/offlinetest"
)

func removalRecords(hash string, since time.Time) []string {
	var out []string
	for _, e := range log.Search(log.Query{MinLevel: log.LevelDebug, Sub: "torr", Contains: "Torrent removed by request"}) {
		if !e.Time.Before(since) && strings.Contains(e.Line, hash) {
			out = append(out, e.Line)
		}
	}
	return out
}

func recordsFor(msg, hash string, since time.Time) []string {
	var out []string
	for _, e := range log.Search(log.Query{MinLevel: log.LevelDebug, Sub: "torr", Contains: msg}) {
		if !e.Time.Before(since) && strings.Contains(e.Line, hash) {
			out = append(out, e.Line)
		}
	}
	return out
}

// Removing a torrent is logged whether or not it is loaded: a torrent that idled out of
// memory is deleted from the DB alone, and that path used to say nothing.
func TestRemoveTorrentIsLogged(t *testing.T) {
	offlinetest.Prepare(t)
	bt := NewBTS()
	InitApiHelper(bt)
	if err := bt.Connect(); err != nil {
		t.Fatalf("Connect: %v", err)
	}
	t.Cleanup(bt.Disconnect)

	// Stored only in the DB.
	stored := offlinetest.WriteShow(t)
	AddTorrentDB(&Torrent{TorrentSpec: stored.Spec, Title: "Stored show", Data: "{}"})
	began := time.Now()
	RemTorrent(stored.Spec.InfoHash.HexString())
	got := removalRecords(stored.Spec.InfoHash.HexString(), began)
	if len(got) != 1 || !strings.Contains(got[0], "loaded=false") || !strings.Contains(got[0], `title="Stored show"`) {
		t.Fatalf("DB-only removal: %v", got)
	}

	// Loaded in the client.
	live := offlinetest.WriteSized(t, "live.mkv", 1<<16, 1<<14)
	tor, err := AddTorrent(live.Spec, "Live show", "", "", "tv")
	if err != nil || !tor.GotInfo() {
		t.Fatalf("AddTorrent: %v", err)
	}
	hash := live.Spec.InfoHash.HexString()
	if n := len(recordsFor("Torrent info received", hash, time.Time{})); n != 1 {
		t.Fatalf("info records = %d, want 1", n)
	}
	tor.GotInfo() // a second request must not repeat it
	if n := len(recordsFor("Torrent info received", hash, time.Time{})); n != 1 {
		t.Fatalf("info records after second GotInfo = %d, want 1", n)
	}
	began = time.Now()
	RemTorrent(live.Spec.InfoHash.HexString())
	if got := recordsFor("Torrent summary", hash, began); len(got) != 1 || !strings.Contains(got[0], "read=") || !strings.Contains(got[0], "age=") {
		t.Fatalf("summary: %v", got)
	}
	got = removalRecords(live.Spec.InfoHash.HexString(), began)
	if len(got) != 1 || !strings.Contains(got[0], "loaded=true") || !strings.Contains(got[0], `title="Live show"`) {
		t.Fatalf("loaded removal: %v", got)
	}
}

// Saving settings logs which settings changed, by name.
func TestSetSettingsLogsChangedNames(t *testing.T) {
	offlinetest.Prepare(t)
	bt := NewBTS()
	InitApiHelper(bt)
	if err := bt.Connect(); err != nil {
		t.Fatalf("Connect: %v", err)
	}
	t.Cleanup(bt.Disconnect)

	next := settings.Snapshot()
	next.ConnectionsLimit = 31
	next.TMDBSettings.APIKey = "tmdb-secret-key"
	began := time.Now()
	SetSettings(next)

	var line string
	for _, e := range log.Search(log.Query{MinLevel: log.LevelDebug, Sub: "torr", Contains: "Settings saved"}) {
		if !e.Time.Before(began) {
			line = e.Line
		}
	}
	if !strings.Contains(line, "changed=TMDBSettings,ConnectionsLimit") {
		t.Fatalf("record = %q", line)
	}
	if strings.Contains(line, "tmdb-secret-key") {
		t.Fatalf("a value is in the record: %s", line)
	}
}
