package version

import (
	"runtime/debug"

	tlog "server/log"
)

// Version is set at build time via -ldflags "-X server/version.Version=..." (GoReleaser {{.Version}})
var Version = "NextGen.148"

func GetTorrentVersion() string {
	bi, ok := debug.ReadBuildInfo()
	if !ok {
		tlog.Warn("Failed to read build info", tlog.AttrSub, "version")
		return ""
	}
	for _, dep := range bi.Deps {
		if dep.Path == "github.com/anacrolix/torrent" {
			if dep.Replace != nil {
				return dep.Replace.Version
			}

			return dep.Version
		}
	}
	return ""
}
