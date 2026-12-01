package server

import (
	"encoding/hex"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync"

	"server/tgbot"

	"server/log"
	"server/netbind"
	"server/settings"
	"server/torr/utils"
	"server/web"
)

var stopOnce sync.Once

func Start() error {
	stopOnce = sync.Once{}
	settings.EmbeddedStop = Stop

	if err := settings.InitSets(settings.Args.RDB, settings.Args.SearchWA); err != nil {
		return err
	}
	// https checks
	if settings.Args.Ssl {
		// set settings ssl enabled
		settings.Ssl = settings.Args.Ssl
		if settings.Args.SslPort == "" {
			dbSSlPort := strconv.Itoa(settings.BTsets.SslPort)
			if dbSSlPort != "0" {
				settings.Args.SslPort = dbSSlPort
				log.Info("HTTPS port from settings (override with --sslport)", log.AttrSub, "server", "port", dbSSlPort)
			} else {
				settings.Args.SslPort = settings.DefaultSslPort
				log.Info("HTTPS port is the default", log.AttrSub, "server", "port", settings.DefaultSslPort)
			}
		} else { // store ssl port from params to DB
			dbSSlPort, err := strconv.Atoi(settings.Args.SslPort)
			if err == nil {
				settings.BTsets.SslPort = dbSSlPort
			}
			log.Info("HTTPS port from --sslport, saved to settings", log.AttrSub, "server", "port", settings.Args.SslPort)
		}
		// check if ssl cert and key files exist
		if settings.Args.SslCert != "" && settings.Args.SslKey != "" {
			// set settings ssl cert and key files
			settings.BTsets.SslCert = settings.Args.SslCert
			settings.BTsets.SslKey = settings.Args.SslKey
		}
		log.Debug("Check web ssl port", log.AttrSub, "server", "port", settings.Args.SslPort)
		if err := netbind.CheckPort(settings.Args.IPs, settings.Args.SslPort); err != nil {
			msg := fmt.Sprintf("port %s already in use! Please set different ssl port for HTTPS", settings.Args.SslPort)
			log.Error(msg, log.AttrSub, "server")
			return errors.New(msg)
		}
	}
	// http checks
	if settings.Args.Port == "" {
		settings.Args.Port = settings.DefaultPort
	}

	// --https-only never opens the HTTP port, so it doesn't have to be free
	if settings.HTTPEnabled() {
		log.Debug("Check web port", log.AttrSub, "server", "port", settings.Args.Port, "ips", netbind.Normalize(settings.Args.IPs))
		if err := netbind.CheckPort(settings.Args.IPs, settings.Args.Port); err != nil {
			msg := fmt.Sprintf("cannot bind HTTP port %s: %v", settings.Args.Port, err)
			log.Error(msg, log.AttrSub, "server")
			return errors.New(msg)
		}
	}
	// remove old disk caches
	go cleanCache()
	// set settings http and https ports. Start web server.
	settings.Port = settings.Args.Port
	settings.SslPort = settings.Args.SslPort
	settings.IPs = settings.Args.IPs

	if settings.Args.TGToken != "" {
		if err := tgbot.Start(settings.Args.TGToken); err != nil {
			log.Error("tg bot start failed", log.AttrSub, "server", "err", err)
		}
	}
	return web.Start()
}

func cleanCache() {
	if !settings.BTsets.UseDisk || settings.BTsets.TorrentsSavePath == "/" || settings.BTsets.TorrentsSavePath == "" {
		return
	}

	dirs, err := os.ReadDir(settings.BTsets.TorrentsSavePath)
	if err != nil {
		log.Debug("Cannot read the cache directory", log.AttrSub, "server", "path", settings.BTsets.TorrentsSavePath, "err", err)
		return
	}

	torrs := settings.ListTorrent()

	log.Info("Remove unused cache in dir", log.AttrSub, "server", "path", settings.BTsets.TorrentsSavePath)
	keep := map[string]bool{}
	for _, d := range dirs {
		// Only cache folders: a directory named after an info hash. Checking the length
		// alone also matched the user's own folders with 40-character names, e.g. a movie
		// folder in the root of a USB drive used as the cache path, and emptied them.
		if !d.IsDir() || !isInfoHashName(d.Name()) {
			continue
		}

		if !settings.BTsets.RemoveCacheOnDrop {
			keep[d.Name()] = true
			for _, t := range torrs {
				if d.IsDir() && d.Name() == t.InfoHash.HexString() {
					keep[d.Name()] = false
					break
				}
			}
			for hash, del := range keep {
				if del && hash == d.Name() {
					log.Info("Remove unused cache", log.AttrSub, "server", "name", d.Name())
					removeAllFiles(filepath.Join(settings.BTsets.TorrentsSavePath, d.Name()))
				}
			}
		} else {
			if d.IsDir() {
				log.Info("Remove unused cache", log.AttrSub, "server", "name", d.Name())
				removeAllFiles(filepath.Join(settings.BTsets.TorrentsSavePath, d.Name()))
			}
		}
	}
}

func isInfoHashName(name string) bool {
	if len(name) != 40 {
		return false
	}
	_, err := hex.DecodeString(name)
	return err == nil
}

func removeAllFiles(path string) {
	files, err := os.ReadDir(path)
	if err != nil {
		return
	}
	for _, f := range files {
		name := filepath.Join(path, f.Name())
		_ = os.Remove(name)
	}
	_ = os.Remove(path)
}

func WaitServer() string {
	err := web.Wait()
	if err != nil {
		return err.Error()
	}
	return ""
}

func Stop() {
	stopOnce.Do(func() {
		web.Stop()
		settings.CloseDB()
	})
}

func AddTrackers(trackers string) {
	lines := strings.Split(trackers, "\n")
	var tracks []string
	for _, l := range lines {
		l = strings.Trim(l, " ,\r")
		if l != "" {
			tracks = append(tracks, l)
		}
	}
	utils.SetDefTrackers(tracks)
}
