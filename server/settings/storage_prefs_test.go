package settings

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func initStorageTest(t *testing.T) {
	t.Helper()
	oldPath, oldSets, oldRO, oldWA := Path, BTsets, ReadOnly, SearchWA
	t.Cleanup(func() {
		CloseDB()
		Path, BTsets, ReadOnly, SearchWA = oldPath, oldSets, oldRO, oldWA
	})
	Path = t.TempDir()
	ReadOnly = false
	if err := InitSets(false, false); err != nil {
		t.Fatal(err)
	}
}

// Switching the backend through /storage/settings must carry the data across.
func TestSetStoragePreferencesKeepsViewedAcrossBackends(t *testing.T) {
	initStorageTest(t)
	hash := strings.Repeat("cd", 20)
	BTsets.TrackTimecode = true
	SetViewed(&Viewed{Hash: hash, FileIndex: 3, TimeCode: 42})

	for _, pref := range []string{"json", "yaml", "bbolt", "yaml"} {
		if err := SetStoragePreferences(map[string]interface{}{"viewed": pref}); err != nil {
			t.Fatalf("switch viewed to %s: %v", pref, err)
		}
		if BTsets.ViewedKind() != pref || BTsets.StoreViewedInJson != (pref == "json") {
			t.Fatalf("after %s: kind=%s StoreViewedInJson=%v", pref, BTsets.ViewedKind(), BTsets.StoreViewedInJson)
		}
		got := ListViewed(hash)
		if len(got) != 1 || got[0].FileIndex != 3 || got[0].TimeCode != 42 {
			t.Fatalf("after switch to %s viewed = %+v", pref, got)
		}
		if p := GetStoragePreferences(); p["viewed"] != pref {
			t.Fatalf("GetStoragePreferences viewed = %v, want %s", p["viewed"], pref)
		}
	}
}

func TestSetStoragePreferencesKeepsSettingsAcrossBackends(t *testing.T) {
	initStorageTest(t)
	BTsets.ConnectionsLimit = 77
	BTsets.RetrackersMode = 3
	SetBTSets(BTsets)

	for _, pref := range []string{"bbolt", "yaml", "json"} {
		if err := SetStoragePreferences(map[string]interface{}{"settings": pref}); err != nil {
			t.Fatalf("switch settings to %s: %v", pref, err)
		}
		if BTsets.SettingsKind() != pref || BTsets.StoreSettingsInJson != (pref == "json") {
			t.Fatalf("after %s: kind=%s StoreSettingsInJson=%v", pref, BTsets.SettingsKind(), BTsets.StoreSettingsInJson)
		}
		// Re-read from the store the switch just selected.
		loadBTSets()
		if BTsets.ConnectionsLimit != 77 || BTsets.RetrackersMode != 3 {
			t.Fatalf("after %s settings lost: conns=%d retrackers=%d", pref, BTsets.ConnectionsLimit, BTsets.RetrackersMode)
		}
	}
}

func TestSetStoragePreferencesIgnoresNoopAndJunk(t *testing.T) {
	initStorageTest(t)
	wasSettings, wasViewed := BTsets.SettingsKind(), BTsets.ViewedKind()

	for _, prefs := range []map[string]interface{}{
		nil,
		{},
		{"settings": "", "viewed": ""},
		{"settings": 1, "viewed": true}, // wrong types are skipped, not an error
		{"unknown": "json"},
	} {
		if err := SetStoragePreferences(prefs); err != nil {
			t.Errorf("%v: %v", prefs, err)
		}
		if BTsets.SettingsKind() != wasSettings || BTsets.ViewedKind() != wasViewed {
			t.Errorf("%v changed storage: settings=%v viewed=%v", prefs, BTsets.SettingsKind(), BTsets.ViewedKind())
		}
	}
	// Asking for the backend already in use is a no-op.
	cur := map[string]interface{}{"settings": wasSettings, "viewed": wasViewed}
	if err := SetStoragePreferences(cur); err != nil {
		t.Error(err)
	}
}

func TestSetStoragePreferencesRefusals(t *testing.T) {
	initStorageTest(t)
	want := BTsets.ViewedKind()

	ReadOnly = true
	if err := SetStoragePreferences(map[string]interface{}{"viewed": "json"}); err == nil {
		t.Error("read-only mode accepted a switch")
	}
	if BTsets.ViewedKind() != want {
		t.Error("read-only refusal still changed the setting")
	}

	ReadOnly = false
	saved := BTsets
	BTsets = nil
	if err := SetStoragePreferences(map[string]interface{}{"viewed": "json"}); err == nil {
		t.Error("nil BTsets accepted a switch")
	}
	// GetStoragePreferences falls back to the defaults without settings.
	p := GetStoragePreferences()
	if p["settings"] != "yaml" || p["viewed"] != "bbolt" {
		t.Errorf("defaults = %v", p)
	}
	BTsets = saved
}

// A new install keeps its settings in settings.yaml and finds them after a restart.
func TestFreshInstallUsesYamlAndSurvivesRestart(t *testing.T) {
	initStorageTest(t)
	if BTsets.SettingsKind() != StorageYAML {
		t.Fatalf("kind = %s, want yaml", BTsets.SettingsKind())
	}
	BTsets.ConnectionsLimit = 31
	SetBTSets(BTsets)
	if _, err := os.Stat(filepath.Join(Path, "settings.yaml")); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(filepath.Join(Path, "settings.json")); err == nil {
		t.Fatal("settings.json written on a yaml install")
	}

	CloseDB()
	BTsets = nil
	if err := InitSets(false, false); err != nil {
		t.Fatal(err)
	}
	if BTsets.SettingsKind() != StorageYAML || BTsets.ConnectionsLimit != 31 {
		t.Fatalf("after restart: kind=%s conns=%d", BTsets.SettingsKind(), BTsets.ConnectionsLimit)
	}
}

func TestSetStoragePreferencesRejectsUnknownName(t *testing.T) {
	initStorageTest(t)
	before := BTsets.SettingsKind()
	if err := SetStoragePreferences(map[string]interface{}{"settings": "xyz"}); err == nil {
		t.Fatal("unknown storage accepted")
	}
	if BTsets.SettingsKind() != before {
		t.Fatalf("kind changed to %s", BTsets.SettingsKind())
	}
}

// A client that only knows the old flag still switches the preference through /settings.
func TestSetBTSetsHonoursOldStorageFlag(t *testing.T) {
	initStorageTest(t)
	next := *BTsets
	next.SettingsStorage = ""
	next.StoreSettingsInJson = true
	SetBTSets(&next)
	if BTsets.SettingsKind() != StorageJSON {
		t.Fatalf("kind = %s, want json", BTsets.SettingsKind())
	}
	// an unaware client that leaves the flag as it is keeps the named backend
	next2 := *BTsets
	next2.SettingsStorage = ""
	SetBTSets(&next2)
	if BTsets.SettingsKind() != StorageJSON {
		t.Fatalf("kind = %s after a neutral post", BTsets.SettingsKind())
	}
}

func TestSettingsDBAfterClose(t *testing.T) {
	initStorageTest(t)
	if SettingsDB() == nil {
		t.Fatal("no store while open")
	}
	CloseDB()
	if SettingsDB() != nil {
		t.Fatal("store handed out after CloseDB")
	}
}

func TestWAFConfigRefusesDamagedSettingsFile(t *testing.T) {
	initStorageTest(t)
	if err := SetWAFConfig(WAFConfig{Whitelist: []string{"1.1.1.1"}}); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(Path, "settings.yaml"), []byte("BitTorr: [unclosed\n"), 0o666); err != nil {
		t.Fatal(err)
	}
	if _, _, err := GetWAFConfig(); err == nil {
		t.Fatal("damaged settings.yaml read as no WAF config")
	}
	if err := SetWAFConfig(WAFConfig{}); err == nil {
		t.Fatal("write over a damaged settings.yaml")
	}
	if _, err := os.Stat(filepath.Join(Path, "settings.yaml.bad")); err == nil {
		t.Fatal("damaged file was moved aside")
	}
}

// "Reset settings" must not change where the settings live.
func TestSetDefaultConfigKeepsStorage(t *testing.T) {
	initStorageTest(t)
	for _, kind := range []string{StorageYAML, StorageJSON, StorageBBolt} {
		BTsets.SettingsStorage, BTsets.ViewedStorage = kind, kind
		SetDefaultConfig()
		if BTsets.SettingsKind() != kind || BTsets.ViewedKind() != kind {
			t.Fatalf("after reset on %s: settings=%s viewed=%s", kind, BTsets.SettingsKind(), BTsets.ViewedKind())
		}
		if BTsets.StoreSettingsInJson != (kind == StorageJSON) {
			t.Fatalf("legacy flag out of step on %s", kind)
		}
		if BTsets.CacheSize != 64*1024*1024 {
			t.Fatal("defaults not applied")
		}
	}
}

// Right after a switch BTsets names the new backend but writes still go to the old one:
// a damaged file there must still be caught.
func TestWAFConfigChecksTheRoutedFileAfterASwitch(t *testing.T) {
	initStorageTest(t)
	if err := SetStoragePreferences(map[string]interface{}{"settings": "json"}); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(Path, "settings.yaml"), []byte("BitTorr: [unclosed\n"), 0o666); err != nil {
		t.Fatal(err)
	}
	if _, _, err := GetWAFConfig(); err == nil {
		t.Fatal("damaged routed settings.yaml read as no WAF config")
	}
}
