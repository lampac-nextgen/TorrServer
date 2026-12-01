package log

import (
	"context"
	"fmt"
	"log/slog"
	"reflect"
	"strings"
	"time"

	anlog "github.com/anacrolix/log"
)

// libHandler feeds records from github.com/anacrolix/log (the torrent client,
// DHT, uTP, DLNA) into this package, so they share the file, the format, the
// level and the ring with everything else.
type libHandler struct{}

// Handle maps one library record. The library has already built the record,
// but the text (and any Sprintf behind it) is only evaluated here, after the
// level check.
func (libHandler) Handle(r anlog.Record) {
	level, inferred := libSlogLevel(r.Level)
	if inferred {
		// A level-less message is debug chatter or a warning; which one is
		// only known once its text is read, so only skip it when neither shows.
		if !Enabled(LevelWarn) {
			return
		}
	} else if !Enabled(level) {
		return
	}

	text := Redact(safeString(r.Text))
	if inferred {
		level = inferLibLevel(text)
		if !Enabled(level) {
			return
		}
	}

	sub, src := libLocation(r.Names)
	attrs := make([]slog.Attr, 0, 3)
	if sub != "" {
		attrs = append(attrs, slog.String(AttrSub, sub))
	}
	var ctx []string
	r.Values(func(v interface{}) bool {
		if k, val, ok := libItem(v); ok {
			attrs = append(attrs, slog.String(k, Redact(val)))
		} else if s, ok := libContext(v); ok {
			ctx = append(ctx, s)
		}
		return true
	})
	if len(ctx) > 0 {
		attrs = append(attrs, slog.String("ctx", Redact(strings.Join(ctx, " "))))
	}
	if src != "" && (level == LevelDebug || level >= LevelError) {
		attrs = append(attrs, slog.String(AttrSrc, src))
	}

	rec := slog.NewRecord(time.Now(), level, text, 0)
	rec.AddAttrs(attrs...)
	_ = std.h.Handle(context.Background(), rec)
}

// libSlogLevel maps a library level. inferred is true for NotSet: the
// Printf/Println calls that carry no level.
func libSlogLevel(l anlog.Level) (level slog.Level, inferred bool) {
	switch l {
	case anlog.Debug:
		return LevelDebug, false
	case anlog.Info:
		return LevelInfo, false
	case anlog.Warning:
		return LevelWarn, false
	case anlog.Error, anlog.Critical:
		return LevelError, false
	}
	return LevelDebug, true
}

// inferLibLevel classifies the library's level-less messages. Most are chatter
// (a peer dropped, metadata arrived) and stay at debug; the ones that name a
// failure are warnings, so "unexpected error hashing piece" is not hidden.
func inferLibLevel(text string) slog.Level {
	t := strings.ToLower(text)
	for _, w := range []string{"error", "unable", "could not", "warning", "failed"} {
		if strings.Contains(t, w) {
			if strings.HasPrefix(t, "closing connection") {
				return LevelDebug // a peer going away, not a fault of ours
			}
			return LevelWarn
		}
	}
	return LevelDebug
}

// libLocation splits the names the library attaches. The last two are the
// calling package and file:line; anything before them was added with
// WithNames and is the subsystem.
func libLocation(names []string) (sub, src string) {
	if len(names) >= 2 {
		pkg, src := names[len(names)-2], names[len(names)-1]
		if user := names[:len(names)-2]; len(user) > 0 {
			return strings.Join(user, "."), src
		}
		return libPackageSub(pkg), src
	}
	return strings.Join(names, "."), ""
}

// libPackageSub names a subsystem after its package: the client itself is "bt",
// the others (dht, utp, upnp, …) keep their last path element.
func libPackageSub(pkg string) string {
	pkg = strings.TrimSuffix(pkg, "/")
	i := strings.LastIndexByte(pkg, '/')
	last := pkg[i+1:]
	// A major-version suffix (…/dht/v2) is not a name.
	if len(last) > 1 && last[0] == 'v' && strings.Trim(last[1:], "0123456789") == "" && i > 0 {
		pkg = pkg[:i]
		i = strings.LastIndexByte(pkg, '/')
		last = pkg[i+1:]
	}
	if last == "torrent" || last == "" {
		return "bt"
	}
	return last
}

// libItem reads the key/value pair behind Msg.Add. The library's item type is
// unexported, so it is read by shape.
func libItem(v interface{}) (key, val string, ok bool) {
	rv := reflect.ValueOf(v)
	if rv.Kind() != reflect.Struct || rv.NumField() != 2 || rv.Type().Name() != "item" {
		return "", "", false
	}
	return fmt.Sprint(rv.Field(0)), fmt.Sprint(rv.Field(1)), true
}

// libContext keeps the values that print as text (a torrent name, a URL). The
// client pointer the library attaches to every message has no String and is
// skipped; printing it would dump the whole struct.
func libContext(v interface{}) (string, bool) {
	switch x := v.(type) {
	case string:
		return x, x != ""
	case error:
		return safeString(x.Error), true
	case fmt.Stringer:
		s := safeString(x.String)
		return s, s != ""
	case int, int64, uint, uint64, bool:
		return fmt.Sprint(x), true
	}
	return "", false
}

// safeString calls f and returns "" if it panics (a String method on a torrent
// that was dropped must not take the logger down).
func safeString(f func() string) (s string) {
	defer func() {
		if recover() != nil {
			s = ""
		}
	}()
	return f()
}

// libFilter is the filter level given to a library logger for a log level.
func libFilter(l slog.Level) anlog.Level {
	switch {
	case l >= LevelNone:
		return anlog.Disabled
	case l >= LevelError:
		return anlog.Error
	case l >= LevelWarn:
		return anlog.Warning
	case l >= LevelInfo:
		return anlog.Info
	}
	return anlog.Debug
}

func libLogger(filter anlog.Level, names ...string) anlog.Logger {
	l := anlog.Default
	l.SetHandlers(libHandler{})
	return l.WithFilterLevel(filter).WithNames(names...)
}

// BridgeLibrary makes the library's default logger write through this package.
// Init calls it. The filter stays at debug: the level check is in the handler,
// so a level raised at run time still reaches loggers made earlier (DLNA).
func BridgeLibrary() {
	anlog.Default = libLogger(anlog.Debug)
}

// LibraryLogger returns a logger for the torrent client config. Its filter
// follows the current level, so the library skips building debug messages
// that would be dropped (the client is rebuilt when settings change, which
// picks up a new level).
func LibraryLogger(names ...string) anlog.Logger {
	return libLogger(libFilter(core.level.Level()), names...)
}
