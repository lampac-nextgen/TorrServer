package settings

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"sync"

	"server/log"
)

// Add a global lock for database operations during migration
var dbMigrationLock sync.RWMutex

// IsDebug reports whether debug records are written, so call sites can skip
// building their arguments. It follows the log level, which the EnableDebug
// setting raises unless --loglevel was given.
func IsDebug() bool {
	return log.Enabled(log.LevelDebug)
}

// HTTPEnabled reports whether the plain HTTP port (--port) is open: always, unless
// --https-only with --ssl.
func HTTPEnabled() bool {
	return !Ssl || Args == nil || !Args.HTTPSOnly
}

// PlainHTTPServesMedia reports whether media URLs (/stream, /play, playlists) are
// served on the plain HTTP port: always, unless --force-https without --http-media
// or --https-only.
func PlainHTTPServesMedia() bool {
	if !HTTPEnabled() {
		return false
	}
	if !Ssl || Args == nil || !Args.ForceHTTPS {
		return true
	}
	return Args.HTTPMedia
}

// InternalPort is the random loopback port of the internal listener, set by the web
// server. It serves TorrServer's requests to itself over plain HTTP and is never
// redirected, advertised or bound to other interfaces.
var InternalPort string

// LoopbackBaseURL is the base URL for TorrServer's requests to itself (ffprobe,
// GStreamer): the internal listener when running, otherwise the public ports.
func LoopbackBaseURL() string {
	if InternalPort != "" {
		return "http://127.0.0.1:" + InternalPort
	}
	if PlainHTTPServesMedia() {
		return "http://127.0.0.1:" + Port
	}
	return "https://127.0.0.1:" + SslPort
}

// Default web server ports.
const (
	DefaultPort    = "8090"
	DefaultSslPort = "8091"
)

var (
	tdb TorrServerDB
	// settingsClosed is true between CloseDB and the next InitSets.
	settingsClosed bool
	// routedSettings is the backend the "Settings" route points at. BTsets can name
	// another one after a switch, until the restart applies it.
	routedSettings string
	Path           string
	IPs            []string
	Port           string
	Ssl            bool
	SslPort        string
	ReadOnly       bool
	HttpAuth       bool
	SearchWA       bool
	PubIPv4        string
	PubIPv6        string
	TorAddr        string
	MaxSize        int64
	// Embedded is true when TorrServer runs in-process (iOS XCFramework).
	// Failures must return errors instead of os.Exit so the host app stays alive.
	Embedded bool
	// EmbeddedStop is set by server.Start to stop the engine without os.Exit.
	EmbeddedStop func()
)

func InitSets(readOnly, searchWA bool) error {
	settingsClosed = false
	ReadOnly = readOnly
	SearchWA = searchWA

	bboltDB := NewTDB()
	if bboltDB == nil {
		err := fmt.Errorf("error open bboltDB: %s", filepath.Join(Path, "config.db"))
		log.Error("Open settings DB failed", log.AttrSub, "settings", "err", err)
		return err
	}

	jsonDB := NewJsonDB()
	if jsonDB == nil {
		err := errors.New("error open jsonDB")
		log.Error("Open settings DB failed", log.AttrSub, "settings", "err", err)
		return err
	}
	yamlDB := NewYamlDB()
	dbs := dbSet{bbolt: bboltDB, json: jsonDB, yaml: yamlDB}

	// Optional forced migration (for manual control)
	if migrationMode := os.Getenv("TS_MIGRATION_MODE"); migrationMode != "" {
		log.Info("Executing forced migration", log.AttrSub, "settings", "mode", migrationMode)
		if err := SmartMigrate(bboltDB, jsonDB, migrationMode); err != nil {
			log.Warn("Migration warning", log.AttrSub, "settings", "err", err)
		}
	}

	// Determine storage preferences
	settingsStoragePref, viewedStoragePref := determineStoragePreferences(bboltDB, jsonDB, yamlDB)

	// Apply migrations (clean, one-way)
	applyCleanMigrations(dbs, settingsStoragePref, viewedStoragePref)

	// Setup routing
	setupDatabaseRouting(dbs, settingsStoragePref, viewedStoragePref)

	// Load settings
	loadBTSets()
	if BTsets != nil {
		log.SyncDebug(BTsets.EnableDebug)
	}

	// Update preferences if they changed
	if BTsets != nil && (BTsets.SettingsKind() != settingsStoragePref || BTsets.ViewedKind() != viewedStoragePref) {
		BTsets.SettingsStorage, BTsets.ViewedStorage = settingsStoragePref, viewedStoragePref
		SetBTSets(BTsets)
	}

	// Migrate old torrents
	MigrateTorrents()
	// Migrate legacy wip.txt / bip.txt into settings.json waf (one-shot)
	MigrateWAFLists()

	logConfiguration(settingsStoragePref, viewedStoragePref)
	return nil
}

// Storage backends for settings and viewed. Torrents always live in bbolt.
const (
	StorageYAML  = "yaml"
	StorageJSON  = "json"
	StorageBBolt = "bbolt"
)

func validStorage(s string) bool {
	return s == StorageYAML || s == StorageJSON || s == StorageBBolt
}

// storageKind prefers the explicit name and falls back to the old "in JSON" flag,
// which is all a settings row written before YAML support has.
func storageKind(name string, inJSON bool) string {
	switch {
	case validStorage(name):
		return name
	case inJSON:
		return StorageJSON
	}
	return StorageBBolt
}

// SettingsKind is the backend the settings are stored in.
func (s *BTSets) SettingsKind() string { return storageKind(s.SettingsStorage, s.StoreSettingsInJson) }

// ViewedKind is the backend the viewed history is stored in.
func (s *BTSets) ViewedKind() string { return storageKind(s.ViewedStorage, s.StoreViewedInJson) }

type dbSet struct{ bbolt, json, yaml TorrServerDB }

func (d dbSet) pick(kind string) TorrServerDB {
	switch kind {
	case StorageYAML:
		return d.yaml
	case StorageJSON:
		return d.json
	}
	return d.bbolt
}

func openDBs() (dbSet, error) {
	d := dbSet{bbolt: NewTDB(), json: NewJsonDB(), yaml: NewYamlDB()}
	if d.bbolt == nil {
		return d, errors.New("failed to open BBolt DB")
	}
	return d, nil
}

func envStorage(name, def string) string {
	switch env := os.Getenv(name); env {
	case "":
		return def
	case StorageYAML, StorageJSON, StorageBBolt:
		return env
	}
	log.Warn("unknown storage name, using bbolt", log.AttrSub, "settings", "env", name, "value", os.Getenv(name))
	return StorageBBolt
}

func determineStoragePreferences(bboltDB, jsonDB, yamlDB TorrServerDB) (settingsKind, viewedKind string) {
	// Try to load existing settings first
	if existing := loadExistingSettings(bboltDB, jsonDB, yamlDB); existing != nil {
		if IsDebug() {
			log.Debug("Found settings", log.AttrSub, "settings", "settings_storage", existing.SettingsKind(), "viewed_storage", existing.ViewedKind())
		}
		return existing.SettingsKind(), existing.ViewedKind()
	}

	// Defaults (if not set by user): YAML for settings (easy editable), BBolt for viewed (performance)
	settingsKind = envStorage("TS_SETTINGS_STORAGE", StorageYAML)
	viewedKind = envStorage("TS_VIEWED_STORAGE", StorageBBolt)

	if IsDebug() {
		log.Debug("Using flags", log.AttrSub, "settings", "settings_storage", settingsKind, "viewed_storage", viewedKind)
	}
	return settingsKind, viewedKind
}

func loadExistingSettings(bboltDB, jsonDB, yamlDB TorrServerDB) *BTSets {
	for _, db := range []TorrServerDB{jsonDB, yamlDB, bboltDB} {
		if buf := db.Get("Settings", "BitTorr"); buf != nil {
			var sets BTSets
			if err := json.Unmarshal(buf, &sets); err == nil {
				return &sets
			}
		}
	}
	return nil
}

// func loadExistingSettingsDebug(bboltDB, jsonDB TorrServerDB) *BTSets {
// 	// Try JSON first
// 	if buf := jsonDB.Get("Settings", "BitTorr"); buf != nil {
// 		log.TLogln(fmt.Sprintf("Found settings in JSON, size: %d bytes", len(buf)))
// 		var sets BTSets
// 		if err := json.Unmarshal(buf, &sets); err == nil {
// 			log.TLogln(fmt.Sprintf("Parsed from JSON: StoreSettingsInJson=%v, StoreViewedInJson=%v",
// 				sets.StoreSettingsInJson, sets.StoreViewedInJson))
// 			return &sets
// 		} else {
// 			log.TLogln(fmt.Sprintf("Failed to parse JSON settings: %v", err))
// 		}
// 	} else {
// 		log.TLogln("No settings found in JSON")
// 	}

// 	// Try BBolt
// 	if buf := bboltDB.Get("Settings", "BitTorr"); buf != nil {
// 		log.TLogln(fmt.Sprintf("Found settings in BBolt, size: %d bytes", len(buf)))
// 		var sets BTSets
// 		if err := json.Unmarshal(buf, &sets); err == nil {
// 			log.TLogln(fmt.Sprintf("Parsed from BBolt: StoreSettingsInJson=%v, StoreViewedInJson=%v",
// 				sets.StoreSettingsInJson, sets.StoreViewedInJson))
// 			return &sets
// 		} else {
// 			log.TLogln(fmt.Sprintf("Failed to parse BBolt settings: %v", err))
// 		}
// 	} else {
// 		log.TLogln("No settings found in BBolt")
// 	}

// 	log.TLogln("No existing storage settings found")
// 	return nil
// }

func applyCleanMigrations(dbs dbSet, settingsKind, viewedKind string) {
	for _, k := range []string{StorageYAML, StorageJSON, StorageBBolt} {
		if k != settingsKind {
			safeMigrate(dbs.pick(k), dbs.pick(settingsKind), "Settings", "BitTorr", storageName(settingsKind), true)
			// waf, gstreamer: the other keys of the bucket follow
			safeMigrateAll(dbs.pick(k), dbs.pick(settingsKind), "Settings", storageName(settingsKind), true)
		}
		if k != viewedKind {
			safeMigrateAll(dbs.pick(k), dbs.pick(viewedKind), "Viewed", storageName(viewedKind), true)
		}
	}
}

func safeMigrate(source, target TorrServerDB, xpath, name, targetName string, clearSource bool) {
	if IsDebug() {
		log.Debug("Checking migration", log.AttrSub, "settings", "bucket", xpath, "name", name, "to", targetName)
	}

	migrated, err := MigrateSingle(source, target, xpath, name)
	if err != nil {
		log.Error("Migration error", log.AttrSub, "settings", "bucket", xpath, "name", name, "err", err)
		return
	}

	if migrated {
		log.Info("Migrated", log.AttrSub, "settings", "bucket", xpath, "name", name, "to", targetName)
		// Clear source if requested
		if clearSource {
			source.Rem(xpath, name)
			if IsDebug() {
				log.Debug("Cleared from source", log.AttrSub, "settings", "bucket", xpath, "name", name)
			}
		}
	} else {
		log.Info("No migration needed (already exists or no data)", log.AttrSub, "settings", "bucket", xpath, "name", name)
	}
}

func safeMigrateAll(source, target TorrServerDB, xpath, targetName string, clearSource bool) {
	if IsDebug() {
		log.Debug("Starting migration of all entries", log.AttrSub, "settings", "bucket", xpath, "to", targetName)
	}

	migrated, skipped, err := MigrateAll(source, target, xpath)
	log.Info("Migration result", log.AttrSub, "settings", "bucket", xpath, "migrated", migrated, "skipped", skipped)
	if err != nil {
		log.Error("Migration had errors", log.AttrSub, "settings", "bucket", xpath, "err", err)
	}
	// Clear source if requested and we successfully migrated entries
	if clearSource && migrated > 0 {
		sourceCount := len(source.List(xpath))
		// Only clear if we migrated at least as many as were in source
		// (accounting for possible duplicates)
		if migrated >= sourceCount {
			source.Clear(xpath)
			if IsDebug() {
				log.Debug("Cleared all entries from source", log.AttrSub, "settings", "bucket", xpath)
			}
		} else {
			log.Info("Not clearing the source: not every entry migrated", log.AttrSub, "settings", "bucket", xpath, "migrated", migrated, "of", sourceCount)
		}
	}
}

func setupDatabaseRouting(dbs dbSet, settingsKind, viewedKind string) {
	routedSettings = settingsKind
	dbRouter := NewXPathDBRouter()

	// In this order: the first database becomes the router's default.
	for _, r := range []struct {
		xpath string
		db    TorrServerDB
	}{
		{"Settings", dbs.pick(settingsKind)},
		{"Viewed", dbs.pick(viewedKind)},
		{"Torrents", dbs.bbolt},
	} {
		if err := dbRouter.RegisterRoute(r.db, r.xpath); err != nil {
			log.Error("Route register failed", log.AttrSub, "settings", "bucket", r.xpath, "err", err)
		}
	}
	tdb = NewDBReadCache(dbRouter)
}

func logConfiguration(settingsKind, viewedKind string) {
	settingsLoc, viewedLoc := storageName(settingsKind), storageName(viewedKind)

	log.Info("Storage", log.AttrSub, "settings", "settings", settingsLoc, "viewed", viewedLoc, "torrents", "BBolt")
}

// SwitchSettingsStorage moves the settings to another backend. A restart applies the routing.
func SwitchSettingsStorage(kind string) error {
	if ReadOnly {
		return errors.New("read-only mode")
	}
	if !validStorage(kind) || BTsets == nil {
		return fmt.Errorf("cannot switch settings storage to %q", kind)
	}
	// Exclusive lock for migration
	dbMigrationLock.Lock()
	defer dbMigrationLock.Unlock()

	// The DBs are still in use by tdb: don't close them.
	dbs, err := openDBs()
	if err != nil {
		return err
	}
	from := BTsets.SettingsKind()
	log.Info("Switching storage", log.AttrSub, "settings", "what", "settings", "from", storageName(from), "to", storageName(kind))

	// Update storage preference first: the setting itself migrates too
	BTsets.SettingsStorage = kind
	SetBTSets(BTsets)

	migrated, err := MigrateSingle(dbs.pick(from), dbs.pick(kind), "Settings", "BitTorr")
	if migrated {
		log.Info("Settings migrated", log.AttrSub, "settings", "from", storageName(from), "to", storageName(kind))
	}
	if err != nil {
		return err
	}
	log.Info("Settings storage switched. Restart required for routing changes.", log.AttrSub, "settings")
	return nil
}

// SwitchViewedStorage moves the viewed history to another backend. A restart applies the routing.
func SwitchViewedStorage(kind string) error {
	if ReadOnly {
		return errors.New("read-only mode")
	}
	if !validStorage(kind) || BTsets == nil {
		return fmt.Errorf("cannot switch viewed storage to %q", kind)
	}
	dbMigrationLock.Lock()
	defer dbMigrationLock.Unlock()

	dbs, err := openDBs()
	if err != nil {
		return err
	}
	from := BTsets.ViewedKind()
	log.Info("Switching storage", log.AttrSub, "settings", "what", "viewed", "from", storageName(from), "to", storageName(kind))

	migrated, skipped, err := MigrateAll(dbs.pick(from), dbs.pick(kind), "Viewed")
	log.Info("Viewed migrated", log.AttrSub, "settings", "to", storageName(kind), "migrated", migrated, "skipped", skipped)
	if err != nil {
		return err
	}
	dbs.pick(from).Clear("Viewed")

	BTsets.ViewedStorage = kind
	SetBTSets(BTsets)

	log.Info("Viewed storage switched. Restart required for routing changes.", log.AttrSub, "settings")
	return nil
}

// Used in /storage/settings web API
func GetStoragePreferences() map[string]interface{} {
	prefs := map[string]interface{}{
		"settings": StorageYAML,  // Default fallback
		"viewed":   StorageBBolt, // Default fallback
	}

	if BTsets != nil {
		prefs["settings"] = BTsets.SettingsKind()
		prefs["viewed"] = BTsets.ViewedKind()
	}

	if IsDebug() {
		log.Debug("GetStoragePreferences", log.AttrSub, "settings", "settings", prefs["settings"], "viewed", prefs["viewed"])
	}
	if tdb != nil {
		prefs["viewedCount"] = len(tdb.List("Viewed"))
	}

	return prefs
}

// Used in /storage/settings web API
func SetStoragePreferences(prefs map[string]interface{}) error {
	if ReadOnly || BTsets == nil {
		return errors.New("cannot change storage preferences. Read-only mode")
	}

	if IsDebug() {
		log.Debug("SetStoragePreferences received", log.AttrSub, "settings", "prefs", prefs)
	}

	settingsPref, _ := prefs["settings"].(string)
	viewedPref, _ := prefs["viewed"].(string)
	for _, p := range []string{settingsPref, viewedPref} {
		if p != "" && !validStorage(p) {
			return fmt.Errorf("unknown storage %q", p)
		}
	}

	// Apply changes
	if settingsPref != "" && BTsets.SettingsKind() != settingsPref {
		if err := SwitchSettingsStorage(settingsPref); err != nil {
			return fmt.Errorf("failed to switch settings storage: %w", err)
		}
	}

	if viewedPref != "" && BTsets.ViewedKind() != viewedPref {
		if err := SwitchViewedStorage(viewedPref); err != nil {
			return fmt.Errorf("failed to switch viewed storage: %w", err)
		}
	}

	return nil
}

// OnTorrentsChanged runs after CloseDB, with no settings lock held. Package torr
// sets it in init to drop its decoded-row cache.
var OnTorrentsChanged = func() {}

func CloseDB() {
	settingsClosed = true
	if tdb != nil {
		tdb.CloseDB()
		tdb = nil
	}
	// Drop the process-wide handles so a later InitSets opens a new database.
	// Leaving them set reused a closed bbolt after Stop/Start.
	globalBboltDB = nil
	globalJsonDB = nil
	OnTorrentsChanged()
}

// storageName is the display name of a backend.
func storageName(kind string) string {
	switch kind {
	case StorageYAML:
		return "YAML"
	case StorageJSON:
		return "JSON"
	}
	return "BBolt"
}
