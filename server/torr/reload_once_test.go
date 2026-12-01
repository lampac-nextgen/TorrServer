package torr

import (
	"sync"
	"sync/atomic"
	"testing"

	"github.com/anacrolix/torrent/metainfo"
)

// Concurrent requests for a stored torrent that is not in the client start one load.
func TestClaimLoadIsExclusive(t *testing.T) {
	hash := metainfo.Hash{1, 2, 3}
	other := metainfo.Hash{9}

	var won atomic.Int32
	var release func()
	var mu sync.Mutex
	var wg sync.WaitGroup
	start := make(chan struct{})
	for i := 0; i < 50; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			<-start
			if r, ok := claimLoad(hash); ok {
				won.Add(1)
				mu.Lock()
				release = r
				mu.Unlock()
			}
		}()
	}
	close(start)
	wg.Wait()
	if got := won.Load(); got != 1 {
		t.Fatalf("%d callers claimed the load, want 1", got)
	}

	// Another hash is independent.
	r2, ok := claimLoad(other)
	if !ok {
		t.Fatal("a different hash was blocked")
	}
	r2()

	// After release the hash can be loaded again (a failed load is retried).
	release()
	r3, ok := claimLoad(hash)
	if !ok {
		t.Fatal("hash still claimed after release")
	}
	r3()
}
