// Package log is the process logger: levelled, structured (key=value or JSON),
// with a ring of recent records and size-based rotation.
//
// Log with Debug/Info/Warn/Error and key/value attributes, and name the
// subsystem with log.AttrSub ("stream", "dht", ...).
package log

import (
	"bytes"
	"context"
	"fmt"
	"io"
	"log"
	"log/slog"
	"net/url"
	"os"
	"path/filepath"
	"runtime"
	"runtime/debug"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/gin-gonic/gin"
)

var (
	webLog *log.Logger
)

var (
	logFile    *rotator
	webLogFile *rotator
	// filesMu guards webLog, logFile and webLogFile: Close and InitWith replace them
	// while request goroutines read webLog.
	filesMu sync.RWMutex
)

func getWebLog() *log.Logger {
	filesMu.RLock()
	defer filesMu.RUnlock()
	return webLog
}

// Options configures Init.
type Options struct {
	// Path is the server log file. Empty logs to stderr.
	Path string
	// WebPath is the web access log file. Empty disables it. The same path as
	// Path shares one file.
	WebPath string
	Level   slog.Level
	// Pinned means the level was chosen on the command line, so the
	// EnableDebug setting must not change it (see SyncDebug).
	Pinned bool
	Format Format
	// MaxSize is the rotation threshold in bytes (default 50MiB).
	MaxSize int64
	// Keep is how many rotated files stay next to the live one (default 3).
	Keep int
}

// Init is the legacy entry point: info level, text format, default rotation.
func Init(path, webpath string) {
	InitWith(Options{Path: path, WebPath: webpath})
}

// InitWith opens the log files and applies level and format. It never returns
// an error: a log file that cannot be opened is reported on stderr and the
// server keeps logging there.
func InitWith(o Options) {
	// A second Init (the embedded host stops and starts the server) must not leave the
	// previous files open. They are closed only after the sink points at the new ones,
	// so a record written meanwhile goes to the old file and is not lost.
	filesMu.Lock()
	oldLog, oldWeb := logFile, webLogFile
	logFile, webLogFile, webLog = nil, nil, nil
	initLocked(o)
	filesMu.Unlock()
	closeRotators(oldLog, oldWeb)
}

func closeRotators(l, w *rotator) {
	if l != nil {
		_ = l.Close()
	}
	if w != nil && w != l {
		_ = w.Close()
	}
}

// initLocked opens the files and applies the options; filesMu is held.
func initLocked(o Options) {
	path, webpath := o.Path, o.WebPath
	shared := path != "" && webpath != "" && filepath.Clean(path) == filepath.Clean(webpath)
	if path != "" {
		path = filepath.Clean(path)
	}
	if webpath != "" {
		webpath = filepath.Clean(webpath)
	}

	core.level.Set(o.Level)
	levelPinned.Store(o.Pinned)

	if shared {
		r, err := openRotator(path, o.MaxSize, o.Keep, redirectOnOpen)
		if err != nil {
			fmt.Fprintf(os.Stderr, "Error create log file: %v\n", err)
			applySink(os.Stderr, o.Format)
			return
		}
		logFile, webLogFile = r, r
		webLog = log.New(r, " ", log.LstdFlags)
		applySink(r, o.Format)
		return
	}

	if webpath != "" {
		r, err := openRotator(webpath, o.MaxSize, o.Keep, nil)
		if err != nil {
			fmt.Fprintf(os.Stderr, "Error create web log file: %v\n", err)
		} else {
			webLogFile = r
			webLog = log.New(r, " ", log.LstdFlags)
		}
	}

	if path != "" {
		r, err := openRotator(path, o.MaxSize, o.Keep, redirectOnOpen)
		if err != nil {
			fmt.Fprintf(os.Stderr, "Error create log file: %v\n", err)
			applySink(os.Stderr, o.Format)
			return
		}
		logFile = r
		applySink(r, o.Format)
		return
	}
	applySink(os.Stderr, o.Format)
}

func redirectOnOpen(f *os.File) {
	if err := redirectStdFDs(f); err != nil {
		fmt.Fprintf(os.Stderr, "Error redirect stdout/stderr: %v\n", err)
	}
}

// applySink points the logger at w and routes the stdlib logger through it, so
// the log.Printf calls that have not been migrated yet share the format.
func applySink(w io.Writer, f Format) {
	core.configure(w, f)
	BridgeLibrary()
	log.SetFlags(0)
	log.SetPrefix("")
	log.SetOutput(stdBridge{})
}

// stdBridge forwards stdlib log lines as info records.
type stdBridge struct{}

func (stdBridge) Write(p []byte) (int, error) {
	std.log(slog.LevelInfo, strings.TrimRight(string(p), "\r\n"), nil)
	return len(p), nil
}

// Close closes the log files and goes back to stderr.
func Close() {
	core.setWriter(os.Stderr)
	closeFiles()
	log.SetOutput(os.Stderr)
	log.SetFlags(log.LstdFlags)
}

func closeFiles() {
	filesMu.Lock()
	l, w := logFile, webLogFile
	logFile, webLogFile, webLog = nil, nil, nil
	filesMu.Unlock()
	closeRotators(l, w)
}

var levelPinned atomic.Bool

// SyncDebug applies the EnableDebug setting: debug level when on, info when
// off. It does nothing when the level came from --loglevel / TS_LOG_LEVEL.
func SyncDebug(on bool) {
	if levelPinned.Load() {
		return
	}
	if on {
		core.level.Set(LevelDebug)
	} else {
		core.level.Set(LevelInfo)
	}
}

// SetOutput sends records to w in format f. Init does this with the log file;
// tests and embedded hosts use it to capture or redirect output.
func SetOutput(w io.Writer, f Format) { core.configure(w, f) }

// PinLevel stops the EnableDebug setting from changing the level, as when the
// level was set on the command line. The logs API uses it after an explicit change.
func PinLevel() { levelPinned.Store(true) }

// CurrentFormat returns the output format.
func CurrentFormat() Format {
	core.mu.Lock()
	defer core.mu.Unlock()
	return core.format
}

// SetLevel changes the level at run time.
func SetLevel(l slog.Level) { core.level.Set(l) }

// GetLevel returns the current level.
func GetLevel() slog.Level { return core.level.Level() }

// Enabled reports whether a record at level l would be written. Check it before
// building expensive arguments on a hot path.
func Enabled(l slog.Level) bool { return l >= core.level.Level() }

// Logger carries attributes added with With.
type Logger struct{ h *handler }

var std = &Logger{h: &handler{s: core}}

// With returns a logger that adds the key/value pairs to every record. Use
// log.With(log.AttrSub, "stream") for the subsystem.
func With(args ...any) *Logger { return std.With(args...) }

func (l *Logger) With(args ...any) *Logger {
	if len(args) == 0 {
		return l
	}
	var as []slog.Attr
	r := slog.NewRecord(time.Time{}, 0, "", 0)
	r.Add(args...)
	r.Attrs(func(a slog.Attr) bool { as = append(as, a); return true })
	return &Logger{h: l.h.WithAttrs(as).(*handler)}
}

// log is called from the exported methods, three frames above the caller.
func (l *Logger) log(level slog.Level, msg string, args []any) {
	var pcs [1]uintptr
	runtime.Callers(3, pcs[:])
	r := slog.NewRecord(time.Now(), level, msg, pcs[0])
	r.Add(args...)
	_ = l.h.Handle(context.Background(), r)
}

func (l *Logger) enabled(level slog.Level) bool { return level >= l.h.s.level.Level() }

func (l *Logger) Debug(msg string, args ...any) {
	if l.enabled(LevelDebug) {
		l.log(LevelDebug, msg, args)
	}
}

func (l *Logger) Info(msg string, args ...any) {
	if l.enabled(LevelInfo) {
		l.log(LevelInfo, msg, args)
	}
}

func (l *Logger) Warn(msg string, args ...any) {
	if l.enabled(LevelWarn) {
		l.log(LevelWarn, msg, args)
	}
}

func (l *Logger) Error(msg string, args ...any) {
	if l.enabled(LevelError) {
		l.log(LevelError, msg, args)
	}
}

func (l *Logger) Debugf(format string, a ...any) {
	if l.enabled(LevelDebug) {
		l.log(LevelDebug, fmt.Sprintf(format, a...), nil)
	}
}

func (l *Logger) Infof(format string, a ...any) {
	if l.enabled(LevelInfo) {
		l.log(LevelInfo, fmt.Sprintf(format, a...), nil)
	}
}

func (l *Logger) Warnf(format string, a ...any) {
	if l.enabled(LevelWarn) {
		l.log(LevelWarn, fmt.Sprintf(format, a...), nil)
	}
}

func (l *Logger) Errorf(format string, a ...any) {
	if l.enabled(LevelError) {
		l.log(LevelError, fmt.Sprintf(format, a...), nil)
	}
}

// Panic logs a recovered panic with the stack of the goroutine that panicked.
// Call it from the deferred function that recovered: the stack still holds the
// frames that panicked, which the error text alone never shows.
func (l *Logger) Panic(msg string, r any) {
	if !l.enabled(LevelError) {
		return
	}
	l.log(LevelError, fmt.Sprintf("%s: %v", msg, r), []any{AttrStack, string(debug.Stack())})
}

func Debug(msg string, args ...any) {
	if std.enabled(LevelDebug) {
		std.log(LevelDebug, msg, args)
	}
}

func Info(msg string, args ...any) {
	if std.enabled(LevelInfo) {
		std.log(LevelInfo, msg, args)
	}
}

func Warn(msg string, args ...any) {
	if std.enabled(LevelWarn) {
		std.log(LevelWarn, msg, args)
	}
}

func Error(msg string, args ...any) {
	if std.enabled(LevelError) {
		std.log(LevelError, msg, args)
	}
}

func Debugf(format string, a ...any) {
	if std.enabled(LevelDebug) {
		std.log(LevelDebug, fmt.Sprintf(format, a...), nil)
	}
}

func Infof(format string, a ...any) {
	if std.enabled(LevelInfo) {
		std.log(LevelInfo, fmt.Sprintf(format, a...), nil)
	}
}

func Warnf(format string, a ...any) {
	if std.enabled(LevelWarn) {
		std.log(LevelWarn, fmt.Sprintf(format, a...), nil)
	}
}

func Errorf(format string, a ...any) {
	if std.enabled(LevelError) {
		std.log(LevelError, fmt.Sprintf(format, a...), nil)
	}
}

// Panic logs a recovered panic with its stack. See Logger.Panic.
func Panic(msg string, r any) {
	if !std.enabled(LevelError) {
		return
	}
	std.log(LevelError, fmt.Sprintf("%s: %v", msg, r), []any{AttrStack, string(debug.Stack())})
}

// WebLogln writes one access-log line. In json format the line is a JSON record
// (sub "access"), so a file shared with the server log stays valid JSON lines.
func WebLogln(v ...interface{}) {
	wl := getWebLog()
	if wl == nil {
		return
	}
	if CurrentFormat() == FormatJSON {
		msg := strings.TrimRight(fmt.Sprintln(v...), "\r\n")
		_, _ = wl.Writer().Write(appendJSON(nil, slog.NewRecord(time.Now(), LevelInfo, msg, 0), "access", nil, ""))
		return
	}
	wl.Println(v...)
}

// bodyMaxLogged caps the request body copied into one access-log line.
const bodyMaxLogged = 1024

// bodyHiddenPaths carry keys, credentials or proxy URLs in the request body.
var bodyHiddenPaths = []string{"/settings", "/storage/settings", "/ssl"}

func logBody(path string, b []byte) string {
	for _, p := range bodyHiddenPaths {
		if path == p || strings.HasPrefix(path, p+"/") {
			return "body hidden"
		}
	}
	return Redact(Cut(string(b), bodyMaxLogged))
}

func WebLogger() gin.HandlerFunc {
	return func(c *gin.Context) {
		if getWebLog() == nil {
			c.Next()
			return
		}
		body := ""
		// save body if not form or file
		if !strings.HasPrefix(c.Request.Header.Get("Content-Type"), "multipart/form-data") {
			bodyBytes, _ := io.ReadAll(c.Request.Body)
			c.Request.Body = io.NopCloser(bytes.NewBuffer(bodyBytes))
			body = logBody(c.Request.URL.Path, bodyBytes)
		} else {
			body = "body hidden, too large"
		}
		c.Next()

		statusCode := c.Writer.Status()
		clientIP := accessClient(c)
		method := c.Request.Method
		path := c.Request.URL.Path
		raw := c.Request.URL.RawQuery
		if raw != "" {
			// The link of /stream and /play is in the query, and a magnet there carries
			// tracker passkeys; it is percent-encoded, so decode before redacting.
			if dec, err := url.QueryUnescape(raw); err == nil {
				raw = dec
			}
			path = path + "?" + Redact(Cut(raw, bodyMaxLogged))
		}

		logStr := fmt.Sprintf("%3d | %12s | %-7s %#v %v",
			statusCode,
			clientIP,
			method,
			path,
			body,
		)
		WebLogln(logStr)
	}
}

// ErrText renders err on one line: the lines of a joined or multi-line error
// are trimmed and joined with " | ", so a record stays a single line.
func ErrText(err error) string {
	if err == nil {
		return ""
	}
	parts := strings.Split(err.Error(), "\n")
	out := parts[:0]
	for _, p := range parts {
		if p = strings.TrimSpace(p); p != "" {
			out = append(out, p)
		}
	}
	return strings.Join(out, " | ")
}
