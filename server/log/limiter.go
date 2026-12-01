package log

import (
	"sync"
	"time"
)

// Limiter lets one record per key through each interval and counts the ones it held
// back, so a scanner or a broken poller cannot fill the log (and the ring behind the
// Logs page) with one line per request.
type Limiter struct {
	mu       sync.Mutex
	interval time.Duration
	now      func() time.Time
	seen     map[string]*limitState
}

type limitState struct {
	last       time.Time
	suppressed int
}

// limiterMaxKeys bounds the memory a flood of distinct keys (spoofed addresses) can take.
const limiterMaxKeys = 4096

// overflowKey is the shared bucket for keys that arrive while the table is full.
const overflowKey = "\x00overflow"

// NewLimiter returns a Limiter that passes each key once per interval.
func NewLimiter(interval time.Duration) *Limiter {
	return &Limiter{interval: interval, now: time.Now, seen: map[string]*limitState{}}
}

// Allow reports whether the record for key should be written now. When it is, suppressed
// is how many records for the key were held back since the last one written.
func (l *Limiter) Allow(key string) (ok bool, suppressed int) {
	l.mu.Lock()
	defer l.mu.Unlock()
	now := l.now()
	st := l.seen[key]
	if st == nil {
		if len(l.seen) >= limiterMaxKeys {
			l.pruneLocked(now)
		}
		if len(l.seen) >= limiterMaxKeys {
			// Still full: new keys share one bucket, so the flood is counted and
			// reported once per interval instead of hiding the next new client.
			key = overflowKey
			st = l.seen[key]
		}
		if st == nil {
			l.seen[key] = &limitState{last: now}
			return true, 0
		}
	}
	if now.Sub(st.last) < l.interval {
		st.suppressed++
		return false, 0
	}
	suppressed = st.suppressed
	st.last, st.suppressed = now, 0
	return true, suppressed
}

func (l *Limiter) pruneLocked(now time.Time) {
	for k, st := range l.seen {
		if now.Sub(st.last) >= l.interval {
			delete(l.seen, k)
		}
	}
}
