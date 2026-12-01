package log

import (
	"log/slog"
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
