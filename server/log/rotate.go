package log

import (
	"errors"
	"fmt"
	"os"
	"strconv"
	"sync"
	"time"
)

const (
	defaultMaxSize = 50 << 20
	defaultKeep    = 3
	rotateRetry    = 10 * time.Second
)

// rotator is an append-only log file that moves itself to path.1, path.2, …
// path.<keep> when it would grow past max. The oldest archive is dropped.
//
// onOpen runs after every (re)open with the fresh file. The server log uses it
// to point fd 1 and 2 at the new file, so a panic trace or runtime fatal that
// bypasses the logger lands in the live file and not in the archive.
type rotator struct {
	mu     sync.Mutex
	path   string
	max    int64
	keep   int
	f      *os.File
	size   int64
	onOpen func(*os.File)
	closed bool
	// retryAt delays the next rotation after a failed one (a read-only directory),
	// so every record does not close, rename and reopen the file.
	retryAt time.Time
}

func openRotator(path string, max int64, keep int, onOpen func(*os.File)) (*rotator, error) {
	if max <= 0 {
		max = defaultMaxSize
	}
	if keep <= 0 {
		keep = defaultKeep
	}
	r := &rotator{path: path, max: max, keep: keep, onOpen: onOpen}
	r.mu.Lock()
	defer r.mu.Unlock()
	// A file left over from a previous run that is already full starts a new one.
	if fi, err := os.Lstat(path); err == nil && fi.Size() >= max {
		if err := r.shiftLocked(); err != nil {
			return nil, err
		}
	}
	if err := r.openLocked(); err != nil {
		return nil, err
	}
	return r, nil
}

func (r *rotator) openLocked() error {
	f, err := os.OpenFile(r.path, os.O_RDWR|os.O_CREATE|os.O_APPEND, 0o666)
	if err != nil {
		return err
	}
	fi, err := f.Stat()
	if err != nil {
		_ = f.Close()
		return err
	}
	r.f, r.size = f, fi.Size()
	if r.onOpen != nil {
		r.onOpen(f)
	}
	return nil
}

// shiftLocked renames path -> path.1 -> … -> path.<keep>. The file must be closed.
func (r *rotator) shiftLocked() error {
	oldest := r.path + "." + strconv.Itoa(r.keep)
	if err := os.Remove(oldest); err != nil && !errors.Is(err, os.ErrNotExist) {
		return err
	}
	for i := r.keep - 1; i >= 1; i-- {
		from := r.path + "." + strconv.Itoa(i)
		to := r.path + "." + strconv.Itoa(i+1)
		if err := os.Rename(from, to); err != nil && !errors.Is(err, os.ErrNotExist) {
			return err
		}
	}
	if err := os.Rename(r.path, r.path+".1"); err != nil && !errors.Is(err, os.ErrNotExist) {
		return err
	}
	return nil
}

func (r *rotator) rotateLocked() error {
	if r.f != nil {
		_ = r.f.Close()
		r.f = nil
	}
	shiftErr := r.shiftLocked()
	// Even when the shift failed, keep logging: reopen appends to the old file.
	if err := r.openLocked(); err != nil {
		return err
	}
	return shiftErr
}

func (r *rotator) Write(p []byte) (int, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.f == nil {
		if r.closed {
			return 0, os.ErrClosed
		}
		// A reopen after a rotation failed earlier: try again on every write, so a
		// transient error (no free descriptor) does not end logging for good.
		if err := r.openLocked(); err != nil {
			return 0, fmt.Errorf("log reopen: %w", err)
		}
	}
	if r.size > 0 && r.size+int64(len(p)) > r.max && time.Now().After(r.retryAt) {
		if err := r.rotateLocked(); err != nil {
			r.retryAt = time.Now().Add(rotateRetry)
			if r.f == nil {
				return 0, fmt.Errorf("log rotate: %w", err)
			}
		}
	}
	n, err := r.f.Write(p)
	r.size += int64(n)
	return n, err
}

func (r *rotator) Close() error {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.closed = true
	if r.f == nil {
		return nil
	}
	err := r.f.Close()
	r.f = nil
	return err
}
