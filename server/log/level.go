package log

import (
	"fmt"
	"log/slog"
	"strings"
)

// Levels are slog levels so callers do not import log/slog just to pick one.
const (
	LevelDebug = slog.LevelDebug
	LevelInfo  = slog.LevelInfo
	LevelWarn  = slog.LevelWarn
	LevelError = slog.LevelError
	// LevelNone drops every record (--loglevel none).
	LevelNone = slog.Level(1000)
)

// Format is the on-disk and on-stderr record layout.
type Format int

const (
	FormatText Format = iota
	FormatJSON
)

func (f Format) String() string {
	if f == FormatJSON {
		return "json"
	}
	return "text"
}

// ParseLevel maps a flag or env value to a level. An empty string is info.
func ParseLevel(s string) (slog.Level, error) {
	switch strings.ToLower(strings.TrimSpace(s)) {
	case "", "info":
		return LevelInfo, nil
	case "debug":
		return LevelDebug, nil
	case "warn", "warning":
		return LevelWarn, nil
	case "error":
		return LevelError, nil
	case "none", "off", "disabled", "mute":
		return LevelNone, nil
	}
	return LevelInfo, fmt.Errorf("unknown log level %q (want debug, info, warn, error or none)", s)
}

// ParseFormat maps a flag or env value to a format. An empty string is text.
func ParseFormat(s string) (Format, error) {
	switch strings.ToLower(strings.TrimSpace(s)) {
	case "", "text":
		return FormatText, nil
	case "json":
		return FormatJSON, nil
	}
	return FormatText, fmt.Errorf("unknown log format %q (want text or json)", s)
}

// LevelName is the fixed-width tag used in text records.
func LevelName(l slog.Level) string {
	switch {
	case l >= LevelNone:
		return "NONE "
	case l >= LevelError:
		return "ERROR"
	case l >= LevelWarn:
		return "WARN "
	case l >= LevelInfo:
		return "INFO "
	default:
		return "DEBUG"
	}
}

func jsonLevel(l slog.Level) string {
	return strings.ToLower(strings.TrimSpace(LevelName(l)))
}
