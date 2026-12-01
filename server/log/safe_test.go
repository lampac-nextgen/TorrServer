package log

import (
	"bytes"
	"errors"
	"net/url"
	"os"
	"strings"
	"testing"
	"unicode/utf8"
)

func TestSafeLink(t *testing.T) {
	magnet := "magnet:?xt=urn:btih:9070c1e6dfe784ff5d7ca3990706dc61e98217cb&dn=Show.S03&tr=http%3A%2F%2Fbt2.t-ru.org%2Fann%3Fpk%3Dsecretpasskey&tr=udp%3A%2F%2Fx"
	tests := []struct{ in, want string }{
		{magnet, "magnet:?xt=urn:btih:9070c1e6dfe784ff5d7ca3990706dc61e98217cb&dn=Show.S03"},
		{"MAGNET:?xt=urn:btih:ab", "magnet:?xt=urn:btih:ab"}, // scheme is case-insensitive
		{"https://user:pw@example.org/dl/a.torrent?passkey=secret#f", "https://example.org"},
		{"https://t.example/dl/PASSKEY123/a.torrent", "https://t.example"},
		{"abcdef", "abcdef"},
	}
	for _, tc := range tests {
		got := SafeLink(tc.in)
		if got != tc.want {
			t.Errorf("SafeLink(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
	for _, leak := range []string{"secret", "pw@", "t-ru.org", "PASSKEY"} {
		for _, in := range []string{magnet, "https://user:pw@example.org/a?passkey=secret", "https://t.example/dl/PASSKEY123/a"} {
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

func TestRedact(t *testing.T) {
	in := "announce error Get \"http://t.example/announce?passkey=XYZ\": dial failed; magnet:?xt=urn:btih:ab&tr=http://x/a?k=1 end"
	got := Redact(in)
	for _, leak := range []string{"XYZ", "passkey", "k=1", "/announce"} {
		if strings.Contains(got, leak) {
			t.Errorf("Redact leaks %q: %s", leak, got)
		}
	}
	if !strings.Contains(got, "http://t.example") || !strings.Contains(got, "urn:btih:ab") {
		t.Errorf("Redact dropped host or hash: %s", got)
	}
	if Redact("plain text") != "plain text" {
		t.Error("plain text changed")
	}
}

func TestCutKeepsRunesWhole(t *testing.T) {
	s := "[" + strings.Repeat("Ф", 40) // 1 + 80 bytes: byte 64 is inside a letter
	got := Cut(s, 64)
	if !utf8.ValidString(got) || !strings.HasSuffix(got, "...") {
		t.Fatalf("Cut = %q", got)
	}
	if Cut("short", 64) != "short" {
		t.Fatal("short string changed")
	}
}

func TestErrorValuesAreRedacted(t *testing.T) {
	var buf bytes.Buffer
	oldF := CurrentFormat()
	SetOutput(&buf, FormatText)
	t.Cleanup(func() { SetOutput(os.Stderr, oldF) })
	err := &url.Error{Op: "Post", URL: "https://api.telegram.org/bot123:SECRETTOKEN/getMe", Err: errors.New("dial tcp: timeout")}
	Error("Bot start failed", "err", err)
	out := buf.String()
	if strings.Contains(out, "SECRETTOKEN") || !strings.Contains(out, "api.telegram.org") || !strings.Contains(out, "timeout") {
		t.Fatalf("error text not redacted: %s", out)
	}
}
