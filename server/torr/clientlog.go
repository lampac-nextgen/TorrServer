package torr

import (
	"server/settings"
	utils2 "server/utils"
)

// clientSummary is the BitTorrent client setup as log fields: the switches and limits
// that decide how the swarm sees this server. No addresses, keys or paths.
func clientSummary(s *settings.BTSets) []any {
	return []any{
		"dht", !s.DisableDHT, "pex", !s.DisablePEX, "lpd", s.EnableLPD, "upnp", !s.DisableUPNP,
		"tcp", !s.DisableTCP, "utp", !s.DisableUTP, "ipv6", s.EnableIPv6,
		"upload", !s.DisableUpload, "encryption", s.ForceEncrypt,
		"connections", s.ConnectionsLimit,
		"download_limit_kb", s.DownloadRateLimit, "upload_limit_kb", s.UploadRateLimit,
		"cache", utils2.Format(float64(s.CacheSize)), "disk", s.UseDisk,
		"readahead", s.ReaderReadAHead, "preload", s.PreloadCache,
	}
}
