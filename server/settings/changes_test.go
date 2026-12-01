package settings

import (
	"reflect"
	"strings"
	"testing"

	"server/log"
)

func TestChangedFieldsNamesWithoutValues(t *testing.T) {
	a := &BTSets{CacheSize: 64, EnableDLNA: true, TMDBSettings: TMDBConfig{APIKey: "k1"}}
	b := &BTSets{CacheSize: 128, EnableDLNA: true, TMDBSettings: TMDBConfig{APIKey: "k2"},
		TorznabUrls: []TorznabConfig{{Host: "h", Key: "secret"}}}
	got := ChangedFields(a, b)
	want := []string{"CacheSize", "TorznabUrls", "TMDBSettings"}
	if !reflect.DeepEqual(got, want) {
		t.Fatalf("got %v want %v", got, want)
	}
	if got := ChangedFields(a, a); len(got) != 0 {
		t.Fatalf("identical settings reported %v", got)
	}
	if ChangedFields(nil, b) != nil || ChangedFields(a, nil) != nil {
		t.Fatal("nil input must give nil")
	}
}

func TestSnapshotIsIndependent(t *testing.T) {
	old := BTsets
	t.Cleanup(func() { BTsets = old })
	BTsets = &BTSets{CacheSize: 1, TorznabUrls: []TorznabConfig{{Host: "a"}}}
	snap := Snapshot()
	BTsets.CacheSize = 2
	BTsets.TorznabUrls[0].Host = "b"
	if snap.CacheSize != 1 || snap.TorznabUrls[0].Host != "a" {
		t.Fatalf("snapshot follows the live settings: %+v", snap)
	}
}

func TestStringMasksTrackerLists(t *testing.T) {
	s := &BTSets{TrackersListURL: "https://h/l?passkey=SECRET", DefaultTrackers: "http://t/announce?passkey=SECRET"}
	if got := s.String(); strings.Contains(got, "SECRET") {
		t.Fatalf("String leaks: %s", got)
	}
}

func TestSetDefaultConfigResetsDebugLevel(t *testing.T) {
	old, oldSets, oldRO := log.GetLevel(), BTsets, ReadOnly
	ReadOnly = true // no database in this test
	t.Cleanup(func() { log.SetLevel(old); BTsets, ReadOnly = oldSets, oldRO })
	log.SetLevel(log.LevelDebug)
	SetDefaultConfig()
	if log.Enabled(log.LevelDebug) {
		t.Fatal("reset to defaults left the level at debug")
	}
}
