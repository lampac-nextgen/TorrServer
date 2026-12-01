package log

import (
	"net/url"
	"strings"
	"unicode/utf8"
)

const safeMax = 64

// SafeLink renders a torrent link or list URL for a record without its secrets. A magnet
// keeps its info hash and display name (the tracker URLs carry passkeys), an http(s) URL
// loses its credentials and query, and anything else (torrs://, a bare hash) is cut.
func SafeLink(link string) string {
	l := strings.TrimSpace(link)
	low := strings.ToLower(l)
	switch {
	case strings.HasPrefix(low, "magnet:"):
		q, err := url.ParseQuery(strings.TrimPrefix(l[len("magnet:"):], "?"))
		if err != nil {
			return "magnet:?(unreadable)"
		}
		out := "magnet:?xt=" + q.Get("xt")
		if dn := q.Get("dn"); dn != "" {
			out += "&dn=" + cut(dn)
		}
		return out
	case strings.HasPrefix(low, "http://"), strings.HasPrefix(low, "https://"):
		u, err := url.Parse(l)
		if err != nil || u.Host == "" {
			return cut(l)
		}
		return u.Scheme + "://" + u.Host + cut(u.EscapedPath())
	}
	return cut(l)
}

// SafeURL renders a URL that may carry credentials (a proxy) as scheme://host only.
func SafeURL(raw string) string {
	u, err := url.Parse(strings.TrimSpace(raw))
	if err != nil || u.Host == "" {
		return "(invalid)"
	}
	return u.Scheme + "://" + u.Host
}

func cut(s string) string { return Cut(s, safeMax) }

// Cut shortens s to at most n bytes without splitting a multi-byte character.
func Cut(s string, n int) string {
	if len(s) <= n {
		return s
	}
	for n > 0 && !utf8.RuneStart(s[n]) {
		n--
	}
	return s[:n] + "..."
}
