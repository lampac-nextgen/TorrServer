//go:build windows
// +build windows

package fuse

import (
	"server/log"
	"server/settings"
)

func FuseAutoMount() {
	if settings.Args.FusePath != "" {
		log.Info("Windows not support FUSE", log.AttrSub, "fuse")
	}
}

func FuseCleanup() {
}
