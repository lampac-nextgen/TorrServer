package settings

import (
	"encoding/json"
	"io"
	"io/fs"
	"path/filepath"
	"strings"

	"server/log"
)

type CategoryType string

const (
	CategoryDefault CategoryType = "default"
	CategoryManual  CategoryType = "manual"
	CategoryAll     CategoryType = "all"
)

type TorznabConfig struct {
	Host       string
	Key        string
	Name       string
	Categories string
	CatType    CategoryType
}

type TMDBConfig struct {
	APIKey     string // TMDB API Key
	APIURL     string // Base API URL (default: https://api.themoviedb.org)
	ImageURL   string // Image URL (default: https://image.tmdb.org)
	ImageURLRu string // Image URL for Russian users (default: https://imagetmdb.com)
}

type BTSets struct {
	// Cache
	CacheSize       int64 // in byte, def 64 MB
	ReaderReadAHead int   // in percent, 5%-100%, [...S__X__E...] [S-E] not clean
	PreloadCache    int   // in percent

	// Disk
	UseDisk           bool
	TorrentsSavePath  string
	RemoveCacheOnDrop bool

	// Torrent
	ForceEncrypt             bool
	RetrackersMode           int    // 0 - don`t add, 1 - add retrackers (def), 2 - remove retrackers 3 - replace retrackers
	TrackersListURL          string // optional custom remote trackers list URL; empty = use built-in mirrors; tried first, then mirrors
	DefaultTrackers          string // newline-separated announce URLs used as local/fallback list
	TorrentDisconnectTimeout int    // in seconds
	EnableDebug              bool   // debug logs

	// DLNA
	EnableDLNA bool
	// Bonjour/mDNS LAN discovery (_torrserver, _http, _https)
	EnableBonjour bool
	// Shared name for DLNA and Bonjour
	FriendlyName string

	// Rutor
	EnableRutorSearch bool

	// Torznab
	EnableTorznabSearch bool
	TorznabUrls         []TorznabConfig

	// TMDB
	TMDBSettings TMDBConfig

	// BT Config
	EnableIPv6        bool
	DisableTCP        bool
	DisableUTP        bool
	DisableUPNP       bool
	DisableDHT        bool
	DisablePEX        bool
	DisableUpload     bool
	DownloadRateLimit int // in kb, 0 - inf
	UploadRateLimit   int // in kb, 0 - inf
	ConnectionsLimit  int
	PeersListenPort   int

	// LPD
	EnableLPD bool
	LPDIPv6   bool

	// HTTPS
	SslPort int
	SslCert string
	SslKey  string

	// Reader
	ResponsiveMode bool // enable Responsive reader (don't wait pieceComplete)

	// FS
	ShowFSActiveTorr bool

	// Storage preferences
	StoreSettingsInJson bool
	StoreViewedInJson   bool
	// SettingsStorage and ViewedStorage ("yaml", "json" or "bbolt") say what the two
	// bools above cannot. When empty, the bools decide.
	SettingsStorage string `json:",omitempty"`
	ViewedStorage   string `json:",omitempty"`

	// Viewed timecodes
	TrackTimecode bool // store playback position (timecode) in viewed data

	// M3U
	MergeAllM3U bool // merge all torrents files into a single all.m3u playlist
}

// String is the log form. API keys are masked: the client config is logged on
// every BT client start and log files end up in screenshots and bug reports.
func (v *BTSets) String() string {
	c := *v
	if c.TMDBSettings.APIKey != "" {
		c.TMDBSettings.APIKey = "***"
	}
	if c.TrackersListURL != "" {
		c.TrackersListURL = "***"
	}
	if c.DefaultTrackers != "" {
		c.DefaultTrackers = "***"
	}
	c.TorznabUrls = append([]TorznabConfig(nil), v.TorznabUrls...)
	for i := range c.TorznabUrls {
		if c.TorznabUrls[i].Key != "" {
			c.TorznabUrls[i].Key = "***"
		}
	}
	buf, _ := json.Marshal(&c)
	return string(buf)
}

// DefaultTrackersListURLs is the built-in remote trackers list mirrors, tried in order.
var DefaultTrackersListURLs = []string{
	"https://raw.githubusercontent.com/ngosang/trackerslist/master/trackers_best_ip.txt",
	"https://ngosang.github.io/trackerslist/trackers_best_ip.txt",
	"https://cdn.jsdelivr.net/gh/ngosang/trackerslist@master/trackers_best_ip.txt",
	"https://raw.githack.com/ngosang/trackerslist/master/trackers_best_ip.txt",
}

const DefaultTrackersText = `http://retracker.local/announce
http://bt4.t-ru.org/ann?magnet
http://retracker.mgts.by:80/announce
http://tracker.city9x.com:2710/announce
http://tracker.electro-torrent.pl:80/announce
http://tracker.internetwarriors.net:1337/announce
http://tracker2.itzmx.com:6961/announce
udp://opentor.org:2710
udp://public.popcorn-tracker.org:6969/announce
udp://tracker.opentrackr.org:1337/announce
http://bt.svao-ix.ru/announce
udp://explodie.org:6969/announce
wss://tracker.btorrent.xyz
wss://tracker.openwebtorrent.com`

var BTsets *BTSets

// keepOneTransport re-enables TCP when both TCP and uTP are disabled: no peer
// connection is possible then, and every path that stores settings (API, bot,
// presets, an old database) ends up here.
func keepOneTransport(sets *BTSets) {
	if sets.DisableTCP && sets.DisableUTP {
		log.Info("TCP and uTP are both disabled: enabling TCP", log.AttrSub, "settings")
		sets.DisableTCP = false
	}
}

func SetBTSets(sets *BTSets) {
	if ReadOnly || sets == nil {
		return
	}
	// A client that never heard of the storage names sends them empty. It keeps ours,
	// unless its old flag asks for another backend (json, or not json).
	if BTsets != nil {
		if sets.SettingsStorage == "" {
			sets.SettingsStorage = BTsets.SettingsKind()
			if sets.StoreSettingsInJson != (sets.SettingsStorage == StorageJSON) {
				sets.SettingsStorage = storageKind("", sets.StoreSettingsInJson)
			}
		}
		if sets.ViewedStorage == "" {
			sets.ViewedStorage = BTsets.ViewedKind()
			if sets.StoreViewedInJson != (sets.ViewedStorage == StorageJSON) {
				sets.ViewedStorage = storageKind("", sets.StoreViewedInJson)
			}
		}
	}
	// failsafe checks (use defaults)
	if sets.CacheSize == 0 {
		sets.CacheSize = 64 * 1024 * 1024
	}
	if sets.ConnectionsLimit == 0 {
		sets.ConnectionsLimit = 25
	}
	if sets.TorrentDisconnectTimeout == 0 {
		sets.TorrentDisconnectTimeout = 30
	}

	if sets.ReaderReadAHead < 5 {
		sets.ReaderReadAHead = 5
	}
	if sets.ReaderReadAHead > 100 {
		sets.ReaderReadAHead = 100
	}

	keepOneTransport(sets)
	// Keep the old flags in step for older readers of the file
	if sets.SettingsStorage != "" {
		sets.StoreSettingsInJson = sets.SettingsStorage == StorageJSON
	}
	if sets.ViewedStorage != "" {
		sets.StoreViewedInJson = sets.ViewedStorage == StorageJSON
	}

	if sets.PreloadCache < 0 {
		sets.PreloadCache = 0
	}
	if sets.PreloadCache > 100 {
		sets.PreloadCache = 100
	}

	if sets.TorrentsSavePath == "" {
		sets.UseDisk = false
	} else if sets.UseDisk {
		BTsets = sets

		go func() {
			_ = filepath.WalkDir(sets.TorrentsSavePath, func(path string, d fs.DirEntry, err error) error {
				if err != nil {
					return err
				}
				if d.IsDir() && strings.ToLower(d.Name()) == ".tsc" {
					BTsets.TorrentsSavePath = path
					log.Info("Found .tsc directory, using it as cache dir", log.AttrSub, "settings", "path", BTsets.TorrentsSavePath)
					return io.EOF
				}
				if d.IsDir() && strings.HasPrefix(d.Name(), ".") {
					return filepath.SkipDir
				}
				return nil
			})
		}()
	}

	BTsets = sets
	log.SyncDebug(sets.EnableDebug)
	buf, err := json.Marshal(BTsets)
	if err != nil {
		log.Error("Settings encode failed", log.AttrSub, "settings", "err", err)
		return
	}
	tdb.Set("Settings", "BitTorr", buf)
}

func SetDefaultConfig() {
	sets := new(BTSets)
	sets.CacheSize = 64 * 1024 * 1024 // 64 MB
	sets.PreloadCache = 50
	sets.ConnectionsLimit = 25
	sets.RetrackersMode = 1
	sets.TrackersListURL = ""
	sets.DefaultTrackers = DefaultTrackersText
	sets.TorrentDisconnectTimeout = 30
	sets.ReaderReadAHead = 95 // 95%
	sets.ResponsiveMode = true
	sets.ShowFSActiveTorr = true
	sets.StoreSettingsInJson = true
	// A reset must not move the data: keep the backends in use
	if BTsets != nil {
		sets.SettingsStorage, sets.ViewedStorage = BTsets.SettingsKind(), BTsets.ViewedKind()
		sets.StoreSettingsInJson = sets.SettingsStorage == StorageJSON
		sets.StoreViewedInJson = sets.ViewedStorage == StorageJSON
	}
	sets.EnableLPD = true
	sets.LPDIPv6 = false
	sets.EnableBonjour = true
	sets.MergeAllM3U = false
	// Set default TMDB settings
	sets.TMDBSettings = TMDBConfig{
		APIKey:     "",
		APIURL:     "https://api.themoviedb.org",
		ImageURL:   "https://image.tmdb.org",
		ImageURLRu: "https://imagetmdb.com",
	}
	BTsets = sets
	log.SyncDebug(sets.EnableDebug)
	if !ReadOnly {
		buf, err := json.Marshal(BTsets)
		if err != nil {
			log.Error("Settings encode failed", log.AttrSub, "settings", "err", err)
			return
		}
		tdb.Set("Settings", "BitTorr", buf)
	}
}

func loadBTSets() {
	buf := tdb.Get("Settings", "BitTorr")
	if len(buf) > 0 {
		err := json.Unmarshal(buf, &BTsets)
		if err == nil {
			if BTsets.ReaderReadAHead < 5 {
				BTsets.ReaderReadAHead = 5
			}
			keepOneTransport(BTsets)
			// Set default TMDB settings if missing (for existing configs)
			if BTsets.TMDBSettings.APIURL == "" {
				BTsets.TMDBSettings = TMDBConfig{
					APIKey:     "",
					APIURL:     "https://api.themoviedb.org",
					ImageURL:   "https://image.tmdb.org",
					ImageURLRu: "https://imagetmdb.com",
				}
			}
			// Default Bonjour on for configs that predate the setting.
			var raw map[string]json.RawMessage
			if json.Unmarshal(buf, &raw) == nil {
				if _, ok := raw["EnableBonjour"]; !ok {
					BTsets.EnableBonjour = true
				}
			}
			// Upgrade older configs that never had tracker list fields.
			// Empty TrackersListURL now means "use built-in mirrors".
			if BTsets.TrackersListURL == "" && BTsets.DefaultTrackers == "" {
				BTsets.DefaultTrackers = DefaultTrackersText
			}
			return
		}
		log.Error("Settings decode failed", log.AttrSub, "settings", "err", err)
	}
	// initialize defaults on error
	SetDefaultConfig()
}
