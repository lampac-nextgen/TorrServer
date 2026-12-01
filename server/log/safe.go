package log

import (
	"net/url"
	"regexp"
	"strings"
	"unicode/utf8"
)

const safeMax = 64

// SafeLink renders a torrent link or list URL for a record without its secrets. A magnet
// keeps its info hash and display name (the tracker URLs carry passkeys), an http(s) URL
// is cut to scheme://host (credentials, path and query can all carry a token), and anything else (torrs://, a bare hash) is cut.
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
			return "(invalid url)"
		}
		return u.Scheme + "://" + u.Host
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

var (
	urlInText    = regexp.MustCompile(`[A-Za-z][A-Za-z0-9+.-]*://[^\s"'<>]+`)
	magnetInText = regexp.MustCompile(`(?i)magnet:\?[^\s"'<>]+`)
)

// Redact removes the secrets from free text that was not written by this
// program (library messages, errors): every URL is cut to scheme://host and a
// magnet link to its info hash and name.
func Redact(s string) string {
	if !strings.Contains(s, "://") && !strings.Contains(strings.ToLower(s), "magnet:") {
		return s
	}
	s = magnetInText.ReplaceAllStringFunc(s, SafeLink)
	return urlInText.ReplaceAllStringFunc(s, func(m string) string {
		u, err := url.Parse(m)
		if err != nil || u.Host == "" {
			return Cut(m, 24)
		}
		return u.Scheme + "://" + u.Host
	})
}
