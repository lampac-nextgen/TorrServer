package settings

import (
	"encoding/json"
	"os"
	"path/filepath"
	"testing"
)

func TestYamlDBRoundTrip(t *testing.T) {
	old := Path
	Path = t.TempDir()
	t.Cleanup(func() { Path = old })

	db := NewYamlDB()
	in := `{"CacheSize":67108864,"Name":"a: b\nc","On":true,"Nested":{"X":[1,2]}}`
	db.Set("Settings", "BitTorr", []byte(in))

	if _, err := os.Stat(filepath.Join(Path, "settings.yaml")); err != nil {
		t.Fatal(err)
	}
	var want, got map[string]any
	_ = json.Unmarshal([]byte(in), &want)
	if err := json.Unmarshal(db.Get("Settings", "BitTorr"), &got); err != nil {
		t.Fatal(err)
	}
	if got["CacheSize"].(float64) != 67108864 || got["Name"] != want["Name"] || got["On"] != true {
		t.Fatalf("got %v", got)
	}
	if l := db.List("Settings"); len(l) != 1 {
		t.Fatalf("list %v", l)
	}
	db.Rem("Settings", "BitTorr")
	if db.Get("Settings", "BitTorr") != nil {
		t.Fatal("not removed")
	}
}
