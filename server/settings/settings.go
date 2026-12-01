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
	tdb      TorrServerDB
	Path     string
	IPs      []string
	Port     string
	Ssl      bool
	SslPort  string
	ReadOnly bool
	HttpAuth bool
	SearchWA bool
	PubIPv4  string
	PubIPv6  string
	TorAddr  string
	MaxSize  int64
	// Embedded is true when TorrServer runs in-process (iOS XCFramework).
	// Failures must return errors instead of os.Exit so the host app stays alive.
	Embedded bool
	// EmbeddedStop is set by server.Start to stop the engine without os.Exit.
	EmbeddedStop func()
)

func InitSets(readOnly, searchWA bool) error {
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

	// Optional forced migration (for manual control)
	if migrationMode := os.Getenv("TS_MIGRATION_MODE"); migrationMode != "" {
		log.Info("Executing forced migration", log.AttrSub, "settings", "mode", migrationMode)
		if err := SmartMigrate(bboltDB, jsonDB, migrationMode); err != nil {
			log.Warn("Migration warning", log.AttrSub, "settings", "err", err)
		}
	}

	// Determine storage preferences
	settingsStoragePref, viewedStoragePref := determineStoragePreferences(bboltDB, jsonDB)

	// Apply migrations (clean, one-way)
	applyCleanMigrations(bboltDB, jsonDB, settingsStoragePref, viewedStoragePref)

	// Setup routing
	setupDatabaseRouting(bboltDB, jsonDB, settingsStoragePref, viewedStoragePref)

	// Load settings
	loadBTSets()
	if BTsets != nil {
		log.SyncDebug(BTsets.EnableDebug)
	}

	// Update preferences if they changed
	if BTsets != nil && (BTsets.StoreSettingsInJson != settingsStoragePref || BTsets.StoreViewedInJson != viewedStoragePref) {
		BTsets.StoreSettingsInJson = settingsStoragePref
		BTsets.StoreViewedInJson = viewedStoragePref
		SetBTSets(BTsets)
	}

	// Migrate old torrents
	MigrateTorrents()
	// Migrate legacy wip.txt / bip.txt into settings.json waf (one-shot)
	MigrateWAFLists()

	logConfiguration(settingsStoragePref, viewedStoragePref)
	return nil
}

func determineStoragePreferences(bboltDB, jsonDB TorrServerDB) (settingsInJson, viewedInJson bool) {
	// Try to load existing settings first
	if existing := loadExistingSettings(bboltDB, jsonDB); existing != nil {
		if IsDebug() {
			log.Debug("Found settings", log.AttrSub, "settings", "settings_in_json", existing.StoreSettingsInJson, "viewed_in_json", existing.StoreViewedInJson)
		}
		// Check if these are actually set or just default zero values
		// For now, trust the stored values
		return existing.StoreSettingsInJson, existing.StoreViewedInJson
	}

	// Defaults (if not set by user)
	settingsInJson = true // JSON for settings (easy editable)
	viewedInJson = false  // BBolt for viewed (performance)

	// Environment overrides
	if env := os.Getenv("TS_SETTINGS_STORAGE"); env != "" {
		settingsInJson = (env == "json")
	}
	if env := os.Getenv("TS_VIEWED_STORAGE"); env != "" {
		viewedInJson = (env == "json")
	}

	if IsDebug() {
		log.Debug("Using flags", log.AttrSub, "settings", "settings_in_json", settingsInJson, "viewed_in_json", viewedInJson)
	}
	return settingsInJson, viewedInJson
}

func loadExistingSettings(bboltDB, jsonDB TorrServerDB) *BTSets {
	// Try JSON first
	if buf := jsonDB.Get("Settings", "BitTorr"); buf != nil {
		var sets BTSets
		if err := json.Unmarshal(buf, &sets); err == nil {
			return &sets
		}
	}
	// Try BBolt
	if buf := bboltDB.Get("Settings", "BitTorr"); buf != nil {
		var sets BTSets
		if err := json.Unmarshal(buf, &sets); err == nil {
			return &sets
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

func applyCleanMigrations(bboltDB, jsonDB TorrServerDB, settingsInJson, viewedInJson bool) {
	// Settings migration
	if settingsInJson {
		safeMigrate(bboltDB, jsonDB, "Settings", "BitTorr", "JSON", true)
	} else {
		safeMigrate(jsonDB, bboltDB, "Settings", "BitTorr", "BBolt", true)
	}

	// Viewed migration
	if viewedInJson {
		safeMigrateAll(bboltDB, jsonDB, "Viewed", "JSON", true)
	} else {
		safeMigrateAll(jsonDB, bboltDB, "Viewed", "BBolt", true)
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

func setupDatabaseRouting(bboltDB, jsonDB TorrServerDB, settingsInJson, viewedInJson bool) {
	dbRouter := NewXPathDBRouter()

	if settingsInJson {
		if err := dbRouter.RegisterRoute(jsonDB, "Settings"); err != nil {
			log.Error("Settings route register failed", log.AttrSub, "settings", "err", err)
		}
	} else {
		if err := dbRouter.RegisterRoute(bboltDB, "Settings"); err != nil {
			log.Error("Settings route register failed", log.AttrSub, "settings", "err", err)
		}
	}

	if viewedInJson {
		if err := dbRouter.RegisterRoute(jsonDB, "Viewed"); err != nil {
			log.Error("Viewed route register failed", log.AttrSub, "settings", "err", err)
		}
	} else {
		if err := dbRouter.RegisterRoute(bboltDB, "Viewed"); err != nil {
			log.Error("Viewed route register failed", log.AttrSub, "settings", "err", err)
		}
	}

	if err := dbRouter.RegisterRoute(bboltDB, "Torrents"); err != nil {
		log.Error("Torrents route register failed", log.AttrSub, "settings", "err", err)
	}
	tdb = NewDBReadCache(dbRouter)
}

func logConfiguration(settingsInJson, viewedInJson bool) {
	settingsLoc, viewedLoc := storageName(settingsInJson), storageName(viewedInJson)

	log.Info("Storage", log.AttrSub, "settings", "settings", settingsLoc, "viewed", viewedLoc, "torrents", "BBolt")
}

// SwitchSettingsStorage - simplified version
func SwitchSettingsStorage(useJson bool) error {
	if ReadOnly {
		return errors.New("read-only mode")
	}
	// Acquire exclusive lock for migration
	dbMigrationLock.Lock()
	defer dbMigrationLock.Unlock()

	bboltDB := NewTDB()
	if bboltDB == nil {
		return errors.New("failed to open BBolt DB")
	}
	// DON'T CLOSE! They're still in use by tdb
	// defer bboltDB.CloseDB()

	jsonDB := NewJsonDB()
	if jsonDB == nil {
		return errors.New("failed to open JSON DB")
	}
	// DON'T CLOSE! They're still in use by tdb
	// defer jsonDB.CloseDB()

	log.Info("Switching storage", log.AttrSub, "settings", "what", "settings", "from", storageFrom(func() bool { return BTsets.StoreSettingsInJson }), "to", storageName(useJson))

	// Update storage preference (must be called before migrate as this setting migrate too)
	if BTsets != nil {
		BTsets.StoreSettingsInJson = useJson
		SetBTSets(BTsets)
	}

	var err error
	if useJson {
		err = MigrateSettingsToJson(bboltDB, jsonDB)
	} else {
		err = MigrateSettingsFromJson(jsonDB, bboltDB)
	}

	if err != nil {
		return err
	}

	log.Info("Settings storage switched. Restart required for routing changes.", log.AttrSub, "settings")
	return nil
}

// SwitchViewedStorage - simplified version
func SwitchViewedStorage(useJson bool) error {
	if ReadOnly {
		return errors.New("read-only mode")
	}
	// Acquire exclusive lock for migration
	dbMigrationLock.Lock()
	defer dbMigrationLock.Unlock()

	bboltDB := NewTDB()
	if bboltDB == nil {
		return errors.New("failed to open BBolt DB")
	}
	// DON'T CLOSE! They're still in use by tdb
	// defer bboltDB.CloseDB()

	jsonDB := NewJsonDB()
	if jsonDB == nil {
		return errors.New("failed to open JSON DB")
	}
	// DON'T CLOSE! They're still in use by tdb
	// defer jsonDB.CloseDB()

	log.Info("Switching storage", log.AttrSub, "settings", "what", "viewed", "from", storageFrom(func() bool { return BTsets.StoreViewedInJson }), "to", storageName(useJson))

	var err error
	if useJson {
		err = MigrateViewedToJson(bboltDB, jsonDB)
		if err == nil {
			bboltDB.Clear("Viewed")
		}
	} else {
		err = MigrateViewedFromJson(jsonDB, bboltDB)
		if err == nil {
			jsonDB.Clear("Viewed")
		}
	}

	if err != nil {
		return err
	}

	// Update preference
	if BTsets != nil {
		BTsets.StoreViewedInJson = useJson
		SetBTSets(BTsets)
	}

	log.Info("Viewed storage switched. Restart required for routing changes.", log.AttrSub, "settings")
	return nil
}

// Used in /storage/settings web API
func GetStoragePreferences() map[string]interface{} {
	prefs := map[string]interface{}{
		"settings": "json",  // Default fallback
		"viewed":   "bbolt", // Default fallback
	}

	if BTsets != nil {
		// Convert boolean preferences to string values
		if BTsets.StoreSettingsInJson {
			prefs["settings"] = "json"
		} else {
			prefs["settings"] = "bbolt"
		}

		if BTsets.StoreViewedInJson {
			prefs["viewed"] = "json"
		} else {
			prefs["viewed"] = "bbolt"
		}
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

	// Apply changes
	if settingsPref, ok := prefs["settings"].(string); ok && settingsPref != "" {
		useJson := (settingsPref == "json")
		if BTsets.StoreSettingsInJson != useJson {
			if err := SwitchSettingsStorage(useJson); err != nil {
				return fmt.Errorf("failed to switch settings storage: %w", err)
			}
		}
	}

	if viewedPref, ok := prefs["viewed"].(string); ok && viewedPref != "" {
		useJson := (viewedPref == "json")
		if BTsets.StoreViewedInJson != useJson {
			if err := SwitchViewedStorage(useJson); err != nil {
				return fmt.Errorf("failed to switch viewed storage: %w", err)
			}
		}
	}

	return nil
}

// OnTorrentsChanged runs after CloseDB, with no settings lock held. Package torr
// sets it in init to drop its decoded-row cache.
var OnTorrentsChanged = func() {}

func CloseDB() {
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

// storageFrom names the backend currently in use, or "unknown" before BTsets exists.
func storageFrom(inJSON func() bool) string {
	if BTsets == nil {
		return "unknown"
	}
	return storageName(inJSON())
}

// storageName names the backend a "stored in JSON" flag selects.
func storageName(inJSON bool) string {
	if inJSON {
		return "JSON"
	}
	return "BBolt"
}
