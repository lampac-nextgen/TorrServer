package settings

import (
	"bytes"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
)

const (
	wafXPath     = "Settings"
	wafConfigKey = "waf"
)

const WAFConfigVersion = 1

type WAFConfig struct {
	Version   int      `json:"version"`
	Whitelist []string `json:"whitelist"`
	Blacklist []string `json:"blacklist"`
	Referers  []string `json:"referers"`
}

// SettingsDB is the store behind the "Settings" bucket, wherever the settings live
// (YAML, JSON or BBolt). Before InitSets it is the settings.json file.
func SettingsDB() TorrServerDB {
	if tdb != nil {
		return tdb
	}
	if settingsClosed {
		return nil
	}
	return NewJsonDB()
}

// settingsFileError reports a settings file that does not parse. The routed store
// answers "no entry" for it, which must not be taken as an empty WAF config.
func settingsFileError() error {
	if BTsets == nil {
		return nil
	}
	var db TorrServerDB
	switch BTsets.SettingsKind() {
	case StorageYAML:
		db = NewYamlDB()
	case StorageJSON:
		db = NewJsonDB()
	default:
		return nil
	}
	f, ok := db.(*JsonDB)
	if !ok {
		return nil
	}
	filename, err := f.xPathToFilename(wafXPath)
	if err != nil {
		return err
	}
	f.lock(filename)
	defer f.unlock(filename)
	_, err = f.readJsonFileAsMap(filename)
	return err
}

// GetWAFConfig reads the waf entry of the settings store.
func GetWAFConfig() (WAFConfig, bool, error) {
	if tdb != nil {
		if err := settingsFileError(); err != nil {
			return WAFConfig{}, false, err
		}
		raw := tdb.Get(wafXPath, wafConfigKey)
		if raw == nil {
			return normalizeWAFConfig(WAFConfig{}), false, nil
		}
		return decodeWAFConfig(raw)
	}
	db, ok := NewJsonDB().(*JsonDB)
	if !ok {
		return WAFConfig{}, false, errors.New("settings JSON database unavailable")
	}
	filename, err := db.xPathToFilename(wafXPath)
	if err != nil {
		return WAFConfig{}, false, err
	}

	db.lock(filename)
	defer db.unlock(filename)
	root, err := readWAFSettings(db, filename)
	if err != nil {
		return WAFConfig{}, false, err
	}
	raw, found := root[wafConfigKey]
	if !found {
		return normalizeWAFConfig(WAFConfig{}), false, nil
	}
	return decodeWAFConfig(raw)
}

func decodeWAFConfig(raw []byte) (WAFConfig, bool, error) {
	if bytes.Equal(bytes.TrimSpace(raw), []byte("null")) {
		return WAFConfig{}, false, errors.New("waf setting must be an object")
	}
	var cfg WAFConfig
	if err := json.Unmarshal(raw, &cfg); err != nil {
		return WAFConfig{}, false, err
	}
	if cfg.Version == 0 {
		cfg.Version = WAFConfigVersion
	}
	return normalizeWAFConfig(cfg), true, nil
}

// SetWAFConfig replaces the complete waf object while preserving every unrelated setting.
func SetWAFConfig(cfg WAFConfig) error {
	if ReadOnly {
		return errors.New("read-only mode")
	}
	if tdb != nil {
		if err := settingsFileError(); err != nil {
			return err
		}
		data, err := json.Marshal(normalizeWAFConfig(cfg))
		if err != nil {
			return err
		}
		tdb.Set(wafXPath, wafConfigKey, data)
		return nil
	}
	db, ok := NewJsonDB().(*JsonDB)
	if !ok {
		return errors.New("settings JSON database unavailable")
	}
	cfg = normalizeWAFConfig(cfg)
	data, err := json.Marshal(cfg)
	if err != nil {
		return err
	}
	filename, err := db.xPathToFilename(wafXPath)
	if err != nil {
		return err
	}
	db.lock(filename)
	defer db.unlock(filename)
	root, err := readWAFSettings(db, filename)
	if err != nil {
		return err
	}
	root[wafConfigKey] = data
	return writeWAFSettings(db, filename, root)
}

func readWAFSettings(db *JsonDB, filename string) (map[string]json.RawMessage, error) {
	data, err := os.ReadFile(filepath.Join(db.Path, filename))
	if errors.Is(err, os.ErrNotExist) {
		return map[string]json.RawMessage{}, nil
	}
	if err != nil {
		return nil, err
	}
	var root map[string]json.RawMessage
	if err := json.Unmarshal(data, &root); err != nil {
		return nil, err
	}
	if root == nil {
		root = map[string]json.RawMessage{}
	}
	return root, nil
}

func writeWAFSettings(db *JsonDB, filename string, root map[string]json.RawMessage) error {
	data, err := json.MarshalIndent(root, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(filepath.Join(db.Path, filename), data, db.fileMode)
}

func normalizeWAFConfig(cfg WAFConfig) WAFConfig {
	cfg.Version = WAFConfigVersion
	if cfg.Whitelist == nil {
		cfg.Whitelist = []string{}
	}
	if cfg.Blacklist == nil {
		cfg.Blacklist = []string{}
	}
	if cfg.Referers == nil {
		cfg.Referers = []string{}
	}
	return cfg
}
