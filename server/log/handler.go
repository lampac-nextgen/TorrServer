package log

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"log/slog"
	"math"
	"os"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"sync"
	"time"
	"unicode"
)

const (
	// AttrSub names the subsystem of a record ("stream", "dht", …).
	AttrSub = "sub"
	// AttrStack carries a goroutine stack. Text output prints it as its own block.
	AttrStack = "stack"
	// AttrSrc is the file:line of the call, added for debug and error records.
	AttrSrc = "src"
)

const timeLayout = "2006-01-02T15:04:05.000Z"

// sink is the shared state behind every handler derived by With: the output
// writer, the format, the level and the ring. Handlers only carry attributes.
type sink struct {
	level slog.LevelVar

	mu     sync.Mutex
	w      io.Writer
	format Format
	ring   *ring
}

var core = &sink{w: os.Stderr, ring: newRing(DefaultRingSize)}

func (s *sink) configure(w io.Writer, f Format) {
	s.mu.Lock()
	s.w, s.format = w, f
	s.mu.Unlock()
}

func (s *sink) setWriter(w io.Writer) {
	s.mu.Lock()
	s.w = w
	s.mu.Unlock()
}

type handler struct {
	s      *sink
	attrs  []slog.Attr
	prefix string // group path with a trailing dot
}

func (h *handler) Enabled(_ context.Context, l slog.Level) bool {
	return l >= h.s.level.Level()
}

func (h *handler) WithAttrs(as []slog.Attr) slog.Handler {
	if len(as) == 0 {
		return h
	}
	n := *h
	n.attrs = append(append([]slog.Attr(nil), h.attrs...), qualify(h.prefix, as)...)
	return &n
}

func (h *handler) WithGroup(name string) slog.Handler {
	if name == "" {
		return h
	}
	n := *h
	n.prefix = h.prefix + name + "."
	return &n
}

func qualify(prefix string, as []slog.Attr) []slog.Attr {
	if prefix == "" {
		return as
	}
	out := make([]slog.Attr, len(as))
	for i, a := range as {
		a.Key = prefix + a.Key
		out[i] = a
	}
	return out
}

type kv struct {
	k string
	v slog.Value
}

func flatten(dst []kv, prefix string, a slog.Attr) []kv {
	a.Value = a.Value.Resolve()
	if a.Value.Kind() == slog.KindGroup {
		p := prefix
		if a.Key != "" {
			p += a.Key + "."
		}
		for _, g := range a.Value.Group() {
			dst = flatten(dst, p, g)
		}
		return dst
	}
	if a.Equal(slog.Attr{}) {
		return dst
	}
	return append(dst, kv{prefix + a.Key, a.Value})
}

func (h *handler) Handle(_ context.Context, r slog.Record) error {
	var (
		sub, stack string
		fields     []kv
	)
	add := func(k kv) {
		// An error often repeats the URL it failed on (bot token, proxy password, a
		// tracker key), so its text goes through the same redaction as library output.
		if k.v.Kind() == slog.KindAny {
			if err, ok := k.v.Any().(error); ok && err != nil {
				k.v = slog.StringValue(Redact(err.Error()))
			}
		}
		switch k.k {
		case AttrSub:
			sub = k.v.String()
		case AttrStack:
			stack = k.v.String()
		default:
			fields = append(fields, k)
		}
	}
	for _, a := range h.attrs {
		for _, k := range flatten(nil, "", a) {
			add(k)
		}
	}
	r.Attrs(func(a slog.Attr) bool {
		for _, k := range flatten(nil, h.prefix, a) {
			add(k)
		}
		return true
	})
	if r.PC != 0 && (r.Level == slog.LevelDebug || r.Level >= slog.LevelError) {
		if f, _ := runtime.CallersFrames([]uintptr{r.PC}).Next(); f.File != "" {
			fields = append(fields, kv{AttrSrc, slog.StringValue(filepath.Base(f.File) + ":" + strconv.Itoa(f.Line))})
		}
	}

	text := appendText(nil, r, sub, fields, stack)

	h.s.mu.Lock()
	defer h.s.mu.Unlock()
	out := text
	line := string(bytes.TrimRight(text, "\n"))
	raw := line
	if h.s.format == FormatJSON {
		out = appendJSON(nil, r, sub, fields, stack)
		raw = string(bytes.TrimRight(out, "\n"))
	}
	h.s.ring.add(Entry{Time: r.Time, Level: r.Level, Sub: sub, Msg: sanitizeLine(r.Message), Line: line, Raw: raw})
	_, err := h.s.w.Write(out)
	return err
}

func appendText(b []byte, r slog.Record, sub string, fields []kv, stack string) []byte {
	b = r.Time.UTC().AppendFormat(b, timeLayout)
	b = append(b, ' ')
	b = append(b, LevelName(r.Level)...)
	b = append(b, ' ')
	if sub != "" {
		b = append(b, '[')
		b = append(b, sanitizeLine(sub)...)
		b = append(b, "] "...)
	}
	b = append(b, sanitizeLine(r.Message)...)
	for _, f := range fields {
		b = append(b, ' ')
		b = append(b, textKey(f.k)...)
		b = append(b, '=')
		b = appendTextValue(b, f.v)
	}
	b = append(b, '\n')
	if stack != "" {
		b = append(b, strings.TrimRight(stack, "\n")...)
		b = append(b, '\n')
	}
	return b
}

func textKey(k string) string {
	if k == "" {
		return "!BADKEY"
	}
	if strings.ContainsFunc(k, func(r rune) bool { return r <= ' ' || r == '=' || r == '"' }) {
		return strings.Map(func(r rune) rune {
			if r <= ' ' || r == '=' || r == '"' {
				return '_'
			}
			return r
		}, k)
	}
	return k
}

func appendTextValue(b []byte, v slog.Value) []byte {
	s := v.String()
	if needsQuote(s) {
		return strconv.AppendQuote(b, s)
	}
	return append(b, s...)
}

func needsQuote(s string) bool {
	if s == "" {
		return true
	}
	for _, r := range s {
		if r <= ' ' || r == '"' || r == '=' || r == '\\' || !unicode.IsPrint(r) {
			return true
		}
	}
	return false
}

func appendJSON(b []byte, r slog.Record, sub string, fields []kv, stack string) []byte {
	b = append(b, `{"ts":`...)
	b = appendJSONString(b, r.Time.UTC().Format(timeLayout))
	b = append(b, `,"lvl":`...)
	b = appendJSONString(b, jsonLevel(r.Level))
	if sub != "" {
		b = append(b, `,"sub":`...)
		b = appendJSONString(b, sub)
	}
	b = append(b, `,"msg":`...)
	b = appendJSONString(b, r.Message)
	for _, f := range fields {
		b = append(b, ',')
		b = appendJSONString(b, f.k)
		b = append(b, ':')
		b = appendJSONValue(b, f.v)
	}
	if stack != "" {
		b = append(b, `,"stack":`...)
		b = appendJSONString(b, stack)
	}
	return append(b, '}', '\n')
}

func appendJSONString(b []byte, s string) []byte {
	var buf bytes.Buffer
	enc := json.NewEncoder(&buf)
	enc.SetEscapeHTML(false)
	_ = enc.Encode(s)
	return append(b, bytes.TrimRight(buf.Bytes(), "\n")...)
}

func appendJSONValue(b []byte, v slog.Value) []byte {
	switch v.Kind() {
	case slog.KindInt64:
		return strconv.AppendInt(b, v.Int64(), 10)
	case slog.KindUint64:
		return strconv.AppendUint(b, v.Uint64(), 10)
	case slog.KindFloat64:
		if f := v.Float64(); !math.IsNaN(f) && !math.IsInf(f, 0) {
			return strconv.AppendFloat(b, f, 'g', -1, 64)
		}
	case slog.KindBool:
		return strconv.AppendBool(b, v.Bool())
	case slog.KindTime:
		return appendJSONString(b, v.Time().UTC().Format(time.RFC3339Nano))
	case slog.KindAny:
		switch x := v.Any().(type) {
		case error:
			return appendJSONString(b, x.Error())
		case fmt.Stringer:
			return appendJSONString(b, x.String())
		}
	}
	return appendJSONString(b, v.String())
}

// sanitizeLine keeps a record on one line: a torrent name or a login with a
// newline in it must not be able to forge another record.
func sanitizeLine(s string) string {
	if !strings.ContainsAny(s, "\r\n") {
		return s
	}
	return strings.NewReplacer("\r\n", " ", "\n", " ", "\r", " ").Replace(s)
}
