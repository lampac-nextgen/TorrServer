//go:build ios
// +build ios

package fuse

import (
	"server/log"
	"server/settings"
)

func FuseAutoMount() {
	if settings.Args != nil && settings.Args.FusePath != "" {
		log.Info("iOS does not support FUSE", log.AttrSub, "fuse")
	}
}

func FuseCleanup() {
}
