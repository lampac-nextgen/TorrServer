package settings

import (
	"bytes"
	"encoding/json"
	"os"
	"path/filepath"
	"testing"
)

// The shipped example must load into BTSets without unknown fields.
func TestSettingsExampleIsValid(t *testing.T) {
	data, err := os.ReadFile("../../docs/examples/settings.example.yaml")
	if err != nil {
		t.Fatal(err)
	}
	old := Path
	Path = t.TempDir()
	t.Cleanup(func() { Path = old })
	if err := os.WriteFile(filepath.Join(Path, "settings.yaml"), data, 0o600); err != nil {
		t.Fatal(err)
	}
	raw := NewYamlDB().Get("Settings", "BitTorr")
	if raw == nil {
		t.Fatal("no BitTorr section")
	}
	var sets BTSets
	dec := json.NewDecoder(bytes.NewReader(raw))
	dec.DisallowUnknownFields()
	if err := dec.Decode(&sets); err != nil {
		t.Fatal(err)
	}
	if sets.CacheSize != 64<<20 || sets.SettingsKind() != StorageYAML || len(sets.TorznabUrls) != 1 {
		t.Fatalf("unexpected values: %+v", sets)
	}
}
