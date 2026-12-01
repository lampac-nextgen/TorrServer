package log

import (
	"encoding/json"
	"log/slog"
	"slices"
	"strings"
	"sync"
	"time"
)

// DefaultRingSize is how many records the in-memory buffer keeps.
const DefaultRingSize = 500

// Entry is one buffered record. Line is the text rendering (it can span
// several lines when the record carries a stack).
type Entry struct {
	Time  time.Time  `json:"time"`
	Level slog.Level `json:"-"`
	Sub   string     `json:"sub,omitempty"`
	Msg   string     `json:"msg"`
	Line  string     `json:"line"`
	// Raw is the record as written to the sink: Line in text format, one JSON object in json.
	Raw string `json:"-"`
}

// MarshalJSON writes the level as its name ("info"), the way the API shows it.
func (e Entry) MarshalJSON() ([]byte, error) {
	return json.Marshal(struct {
		Time  time.Time `json:"time"`
		Level string    `json:"level"`
		Sub   string    `json:"sub,omitempty"`
		Msg   string    `json:"msg"`
		Line  string    `json:"line"`
	}{e.Time, jsonLevel(e.Level), e.Sub, e.Msg, e.Line})
}

// ring is a fixed-size overwrite-oldest buffer of recent records.
type ring struct {
	mu   sync.Mutex
	buf  []Entry
	pos  int
	full bool
}

func newRing(size int) *ring {
	if size <= 0 {
		size = DefaultRingSize
	}
	return &ring{buf: make([]Entry, size)}
}

func (r *ring) add(e Entry) {
	r.mu.Lock()
	r.buf[r.pos] = e
	r.pos++
	if r.pos == len(r.buf) {
		r.pos = 0
		r.full = true
	}
	r.mu.Unlock()
}

// snapshot returns the entries oldest first.
func (r *ring) snapshot() []Entry {
	r.mu.Lock()
	defer r.mu.Unlock()
	if !r.full {
		return append([]Entry(nil), r.buf[:r.pos]...)
	}
	out := make([]Entry, 0, len(r.buf))
	out = append(out, r.buf[r.pos:]...)
	out = append(out, r.buf[:r.pos]...)
	return out
}

func (r *ring) reset() {
	r.mu.Lock()
	clear(r.buf)
	r.pos, r.full = 0, false
	r.mu.Unlock()
}

// Recent returns the buffered records, oldest first.
func Recent() []Entry { return core.ring.snapshot() }

// RecentLines returns the text rendering of the buffered records, oldest first.
func RecentLines() []string {
	es := core.ring.snapshot()
	out := make([]string, len(es))
	for i, e := range es {
		out[i] = e.Line
	}
	return out
}

// RecentRaw returns the buffered records as they were written (text or JSON), oldest first.
func RecentRaw() []string {
	es := core.ring.snapshot()
	out := make([]string, len(es))
	for i, e := range es {
		out[i] = e.Raw
		if out[i] == "" {
			out[i] = e.Line
		}
	}
	return out
}

// Query selects buffered records.
type Query struct {
	// MinLevel keeps records at this level or above. The zero value is info:
	// pass LevelDebug to keep everything.
	MinLevel slog.Level
	// Sub keeps one subsystem; empty keeps all.
	Sub string
	// Contains keeps records whose text has this substring (case-insensitive).
	Contains string
	// Limit keeps only the newest N records; 0 keeps all.
	Limit int
}

// Search returns the buffered records that match q, oldest first.
func Search(q Query) []Entry {
	all := core.ring.snapshot()
	needle := strings.ToLower(q.Contains)
	out := all[:0:0]
	for _, e := range all {
		if e.Level < q.MinLevel || (q.Sub != "" && e.Sub != q.Sub) {
			continue
		}
		if needle != "" && !strings.Contains(strings.ToLower(e.Line), needle) {
			continue
		}
		out = append(out, e)
	}
	if q.Limit > 0 && len(out) > q.Limit {
		out = out[len(out)-q.Limit:]
	}
	return out
}

// Subsystems lists the subsystems present in the buffer, sorted.
func Subsystems() []string {
	seen := map[string]struct{}{}
	for _, e := range core.ring.snapshot() {
		if e.Sub != "" {
			seen[e.Sub] = struct{}{}
		}
	}
	out := make([]string, 0, len(seen))
	for s := range seen {
		out = append(out, s)
	}
	slices.Sort(out)
	return out
}
