package torr

import (
	"strings"
	"testing"

	"server/settings"
)

func TestClientSummaryHasNoSecrets(t *testing.T) {
	s := &settings.BTSets{
		CacheSize: 64 << 20, ConnectionsLimit: 25, DisableDHT: true,
		TorrentsSavePath: "/secret/path", SslKey: "/k.pem",
		TMDBSettings: settings.TMDBConfig{APIKey: "tmdbsecret"},
	}
	got := map[string]any{}
	attrs := clientSummary(s)
	for i := 0; i+1 < len(attrs); i += 2 {
		got[attrs[i].(string)] = attrs[i+1]
	}
	if got["dht"] != false || got["connections"] != 25 || got["cache"] != "64.00MB" {
		t.Fatalf("summary = %v", got)
	}
	for _, v := range got {
		if str, ok := v.(string); ok && (strings.Contains(str, "secret") || strings.Contains(str, ".pem")) {
			t.Fatalf("secret in the summary: %v", got)
		}
	}
}
