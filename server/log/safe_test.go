package log

import (
	"strings"
	"testing"
)

func TestSafeLink(t *testing.T) {
	magnet := "magnet:?xt=urn:btih:9070c1e6dfe784ff5d7ca3990706dc61e98217cb&dn=Show.S03&tr=http%3A%2F%2Fbt2.t-ru.org%2Fann%3Fpk%3Dsecretpasskey&tr=udp%3A%2F%2Fx"
	tests := []struct{ in, want string }{
		{magnet, "magnet:?xt=urn:btih:9070c1e6dfe784ff5d7ca3990706dc61e98217cb&dn=Show.S03"},
		{"MAGNET:?xt=urn:btih:ab", "magnet:?xt=urn:btih:ab"}, // scheme is case-insensitive
		{"https://user:pw@example.org/dl/a.torrent?passkey=secret#f", "https://example.org/dl/a.torrent"},
		{"abcdef", "abcdef"},
	}
	for _, tc := range tests {
		got := SafeLink(tc.in)
		if got != tc.want {
			t.Errorf("SafeLink(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
	for _, leak := range []string{"secret", "pw@", "t-ru.org"} {
		for _, in := range []string{magnet, "https://user:pw@example.org/a?passkey=secret"} {
			if strings.Contains(SafeLink(in), leak) {
				t.Errorf("SafeLink(%q) leaks %q", in, leak)
			}
		}
	}
	if got := SafeLink("torrs://" + strings.Repeat("a", 200)); len(got) > safeMax+3 {
		t.Errorf("long link not cut: %d", len(got))
	}
}

func TestSafeURL(t *testing.T) {
	if got := SafeURL("socks5h://user:password@proxy.example:2080/path?x=1"); got != "socks5h://proxy.example:2080" {
		t.Errorf("got %q", got)
	}
	for _, in := range []string{"", "not a url", "user:pw"} {
		if got := SafeURL(in); got != "(invalid)" {
			t.Errorf("SafeURL(%q) = %q", in, got)
		}
	}
}
