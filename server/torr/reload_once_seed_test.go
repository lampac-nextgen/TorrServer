package torr

import (
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/anacrolix/torrent"

	"server/log"
	"server/torr/offlinetest"
)

// countLoads counts the reload records for hash written since the given time: the ring
// overwrites its oldest records, so a before/after difference of totals is not reliable.
func countLoads(hash string, since time.Time) int {
	n := 0
	for _, e := range log.Search(log.Query{MinLevel: log.LevelDebug, Contains: "Loading torrent from DB"}) {
		if strings.Contains(e.Line, hash) && !e.Time.Before(since) {
			n++
		}
	}
	return n
}

// Many requests for a stored torrent that is not in the client start one load, and
// the torrent that load registers is the one every later request gets.
func TestGetTorrentManyClientsLoadOnce(t *testing.T) {
	offlinetest.Prepare(t)
	bt := NewBTS()
	InitApiHelper(bt)
	if err := bt.Connect(); err != nil {
		t.Fatalf("Connect: %v", err)
	}
	t.Cleanup(bt.Disconnect)
	t.Cleanup(WaitReloads)

	show := offlinetest.WriteShow(t)
	seed := offlinetest.Seed(t, show)
	hash := show.Spec.InfoHash
	hex := hash.HexString()
	AddTorrentDB(&Torrent{TorrentSpec: show.Spec, Title: "stored", Data: "{}"})
	began := time.Now()

	var wg sync.WaitGroup
	start := make(chan struct{})
	for i := 0; i < 50; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			<-start
			if tor := GetTorrent(hex); tor == nil {
				t.Error("GetTorrent returned nil for a stored torrent")
			}
		}()
	}
	close(start)
	wg.Wait()

	deadline := time.Now().Add(5 * time.Second)
	var live *Torrent
	for live = bt.GetTorrent(hash); live == nil; live = bt.GetTorrent(hash) {
		if time.Now().After(deadline) {
			t.Fatal("background load never registered the torrent")
		}
		time.Sleep(10 * time.Millisecond)
	}
	live.AddPeers([]torrent.Peer{seed.Peer()})
	WaitReloads()

	if got := countLoads(hex, began); got != 1 {
		t.Fatalf("%d loads for one torrent, want 1 (Stat=%v)", got, live.Status().Stat)
	}
	if again := GetTorrent(hex); again != live {
		t.Fatalf("GetTorrent after the load = %p, want the registered torrent %p", again, live)
	}
}
