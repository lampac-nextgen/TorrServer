//go:build android
// +build android

package main

// #cgo LDFLAGS: -static-libstdc++
import "C"

import (
	"os"
	"os/signal"
	"syscall"
	"time"

	"server"
	"server/log"
	"server/settings"
)

func Preconfig(dkill bool) {
	sigc := make(chan os.Signal, 1)
	signal.Notify(sigc,
		syscall.SIGHUP,
		syscall.SIGINT,
		syscall.SIGTERM,
		syscall.SIGQUIT)
	go func() {
		for s := range sigc {
			if dkill {
				if settings.BTsets.EnableDebug || s != syscall.SIGPIPE {
					log.Info("Signal caught", log.AttrSub, "main", "signal", s)
					log.Info("To stop server, close it from web / api", log.AttrSub, "main")
				}
				continue
			}

			log.Info("Signal caught, stopping server", log.AttrSub, "main", "signal", s)

			done := make(chan struct{})

			go func() {
				server.Stop()
				close(done)
			}()

			select {
			case <-done:
				log.Info("Server stopped gracefully", log.AttrSub, "main")
			case <-time.After(5 * time.Second):
				log.Warn("Server stop timeout, exiting forcefully", log.AttrSub, "main")
				os.Exit(1)
			}
		}
	}()
}
