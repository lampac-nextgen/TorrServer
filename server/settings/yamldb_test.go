package settings

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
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

// Strings YAML would read as something else, and keys that look like numbers.
func TestYamlDBValuesAndKeysSurvive(t *testing.T) {
	old := Path
	Path = t.TempDir()
	t.Cleanup(func() { Path = old })
	db := NewYamlDB()
	in := map[string]any{"A": "123", "B": "true", "C": "null", "D": "1e3", "E": "0x10", "F": "~", "G": "yes", "H": strings.Repeat("x", 5000), "I": "a: b", "J": "- x", "K": "#c", "L": " lead", "M": "é z", "N": "9e1ddc59", "O": "12345e6789", "P": "1_000", "Q": "0o17", "R": ".inf", "S": "=", "T": "<<", "U": "1.0", "V": "tab\there", "W": "line\nbreak", "X": "q\"uote", "Y": "back\\slash", "Z": "ctrl\u0001x", "N1": int64(67108864), "N2": 1.5, "NEG": -3}
	for k, v := range in {
		b, _ := json.Marshal(map[string]any{k: v})
		db.Set("Settings", k, b)
		var out map[string]any
		if err := json.Unmarshal(db.Get("Settings", k), &out); err != nil {
			t.Errorf("%s=%q: get failed: %v", k, v, err)
			continue
		}
		want, _ := json.Marshal(v)
		got, _ := json.Marshal(out[k])
		if string(want) != string(got) {
			t.Errorf("%s: %s -> %s", k, want, got)
		}
	}
	// keys that look like numbers (viewed hashes)
	for _, key := range []string{"1234567890123456789012345678901234567890", "12345e6789", "true", "null", "a: b"} {
		db.Set("Viewed", key, []byte(`{"1":{}}`))
		if db.Get("Viewed", key) == nil {
			t.Errorf("key %q lost", key)
		}
	}
	if l := db.List("Viewed"); len(l) != 5 {
		t.Errorf("keys %v", l)
	}
}

// A key the YAML writer cannot take is an error and leaves the file as it was.
func TestYamlDBKeyNeedingQuotesIsRefused(t *testing.T) {
	old := Path
	Path = t.TempDir()
	t.Cleanup(func() { Path = old })
	db := NewYamlDB()
	db.Set("Settings", "ok", []byte(`{"a":1}`))
	for _, bad := range []string{"tab\there", ".inf", "line\nbreak"} {
		db.Set("Settings", "bad", []byte(`{"`+strings.ReplaceAll(strings.ReplaceAll(bad, "\t", `\t`), "\n", `\n`)+`":1}`))
		if db.Get("Settings", "bad") != nil {
			t.Errorf("key %q was written", bad)
		}
	}
	if db.Get("Settings", "ok") == nil {
		t.Fatal("earlier entry lost")
	}
}
