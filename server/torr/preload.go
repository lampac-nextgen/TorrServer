package torr

import (
	"fmt"
	"io"
	"strconv"
	"sync"
	"sync/atomic"
	"time"

	"server/ffprobe"

	"server/log"
	"server/settings"
	"server/torr/state"
	utils2 "server/utils"

	"github.com/anacrolix/torrent"
)

func (t *Torrent) Preload(index int, size int64) {
	if size <= 0 {
		return
	}
	// Status reads PreloadSize under muTorrent; write it under the same lock.
	t.muTorrent.Lock()
	t.PreloadSize = size
	gettingInfo := t.Stat == state.TorrentGettingInfo
	t.muTorrent.Unlock()

	if gettingInfo {
		if !t.WaitInfo() {
			return
		}
		// wait change status
		time.Sleep(100 * time.Millisecond)
	}

	t.muTorrent.Lock()
	if t.Stat != state.TorrentWorking || t.Torrent == nil {
		t.muTorrent.Unlock()
		return
	}
	// drop() (Close, "drop all torrents" in SetSettings) sets t.Torrent to nil at any moment,
	// and "drop all torrents" leaves Stat as is. Use only this pointer below: it stays valid after Drop.
	torrent := t.Torrent
	t.Stat = state.TorrentPreload
	t.PreloadedBytes = 0
	t.muTorrent.Unlock()

	// Bytes read by the head and tail preload readers: the progress reported as
	// PreloadedBytes. The cache fill is not it: a warm cache starts above the
	// target and playback keeps growing it.
	var startRead, endRead atomic.Int64
	publishProgress := func() {
		t.muTorrent.Lock()
		t.PreloadedBytes = startRead.Load() + endRead.Load()
		t.muTorrent.Unlock()
	}

	defer func() {
		t.muTorrent.Lock()
		if t.Stat == state.TorrentPreload {
			t.Stat = state.TorrentWorking
		}
		t.muTorrent.Unlock()
		// Очистка по окончании прелоада
		t.BitRate = ""
		t.DurationSeconds = 0
	}()

	file := t.findFileIndex(torrent, index)
	if file == nil {
		file = torrent.Files()[0]
	}

	if size > file.Length() {
		size = file.Length()
	}

	if torrent.Info() == nil {
		return
	}

	timeout := time.Second * time.Duration(settings.BTsets.TorrentDisconnectTimeout)
	if timeout > time.Minute {
		timeout = time.Minute
	}

	hash := file.Torrent().InfoHash().HexString()
	started := time.Now()
	log.Info("Preload started", log.AttrSub, "preload", "hash", hash, "file", file.DisplayPath(),
		"target", utils2.Format(float64(size)), "file_size", utils2.Format(float64(file.Length())))

	// Create a stop channel for the logging goroutine
	logStopChan := make(chan struct{})
	defer close(logStopChan) // Ensure logging stops when function returns

	// Запуск лога в отдельном потоке
	go func(stopChan <-chan struct{}) {
		ticker := time.NewTicker(time.Second)
		defer ticker.Stop()
		ticks := 0

		for {
			select {
			case <-ticker.C:
				publishProgress()
				t.muTorrent.Lock()
				stat := t.Stat
				preloaded, speed, target := t.PreloadedBytes, t.DownloadSpeed, t.PreloadSize
				t.muTorrent.Unlock()

				if stat != state.TorrentPreload {
					return
				}
				ticks++
				// The tick is one second; info every fifth keeps a long preload visible
				// without a line per second, debug keeps every tick.
				lvl := log.LevelDebug
				if ticks%preloadInfoEvery == 0 {
					lvl = log.LevelInfo
				}
				if log.Enabled(lvl) {
					attrs := preloadAttrs(hash, preloaded, target, speed, torrent.Stats(), t.cacheReaders())
					if lvl == log.LevelInfo {
						log.Info("Preload progress", attrs...)
					} else {
						log.Debug("Preload progress", attrs...)
					}
				}
				t.AddExpiredTime(timeout)
			case <-stopChan:
				return
			}
		}
	}(logStopChan)

	if ffprobe.Exists() {
		link := settings.LoopbackBaseURL() + "/play/" + torrent.InfoHash().HexString() + "/" + strconv.Itoa(index)
		if data, err := ffprobe.ProbeUrl(link); err == nil {
			t.BitRate = data.Format.BitRate
			t.DurationSeconds = data.Format.DurationSeconds
		}
	}

	// Check if torrent was closed
	t.muTorrent.Lock()
	isClosed := t.Stat == state.TorrentClosed
	t.muTorrent.Unlock()

	if isClosed {
		log.Info("Preload ended: torrent closed", log.AttrSub, "preload")
		return
	}

	// startend -> 8/16 MB
	startend := torrent.Info().PieceLength
	if startend < 8<<20 {
		startend = 8 << 20
	}

	readerStart := file.NewReader()
	if readerStart == nil {
		log.Info("Preload ended: no reader", log.AttrSub, "preload")
		return
	}
	defer func() { _ = readerStart.Close() }()

	readerStartEnd, readerEndStart := preloadSpans(size, file.Length(), startend)
	readerStart.SetResponsive()
	readerStart.SetNext(0)
	readerStart.SetReadahead(0)
	readerStart.SetZone(readerStartEnd)
	readerEndEnd := file.Length()

	var wg sync.WaitGroup
	var preloadErr error

	// Tail covers bytes the head does not. Overlap used to skip the end
	// (or, when the budget equalled the window, swap which end was read).
	if readerEndStart < readerEndEnd {
		wg.Add(1)
		go func(from int64) {
			defer wg.Done()

			// Check if we should still preload
			t.muTorrent.Lock()
			shouldPreload := t.Stat == state.TorrentPreload
			t.muTorrent.Unlock()

			if !shouldPreload {
				return
			}

			readerEnd := file.NewReader()
			if readerEnd == nil {
				log.Warn("Preload of the end range has no reader", log.AttrSub, "preload")
				preloadErr = fmt.Errorf("null reader for end range")
				return
			}
			defer func() { _ = readerEnd.Close() }() // Ensure reader is always closed

			readerEnd.SetResponsive()
			readerEnd.SetNext(0)
			readerEnd.SetReadahead(0)

			_, err := readerEnd.Seek(from, io.SeekStart)
			if err != nil {
				log.Warn("Preload seek failed", log.AttrSub, "preload", "err", err)
				preloadErr = err
				return
			}
			// Zone is bytes ahead of the read position, so it has to be set after the seek.
			zone := readerEndEnd - from
			if zone < 0 {
				zone = 0
			}
			readerEnd.SetZone(zone)

			offset := from
			buf := make([]byte, 32<<10)
			for offset < readerEndEnd {
				tmp := buf
				if remain := readerEndEnd - offset; remain < int64(len(buf)) {
					tmp = buf[:remain]
				}
				n, err := readerEnd.Read(tmp)
				offset += int64(n)
				endRead.Store(offset - from)
				if n == 0 || err != nil {
					if err != nil && err != io.EOF {
						log.Warn("Preload read failed", log.AttrSub, "preload", "err", err)
						preloadErr = err
					}
					break
				}

				// Check if we should continue
				t.muTorrent.Lock()
				shouldContinue := t.Stat == state.TorrentPreload
				t.muTorrent.Unlock()

				if !shouldContinue {
					break
				}
			}
		}(readerEndStart)
	}

	// Main preload section
	pieceLength := torrent.Info().PieceLength
	readahead := pieceLength * 4
	if readerStartEnd < readahead {
		readahead = 0
	}
	readerStart.SetNext(readahead)
	readerStart.SetReadahead(readahead)
	readerStart.SetZone(readerStartEnd)

	offset := int64(0)
	buf := make([]byte, 32<<10)
	for offset < readerStartEnd {
		// Check if we should continue
		t.muTorrent.Lock()
		shouldContinue := t.Stat == state.TorrentPreload
		t.muTorrent.Unlock()

		if !shouldContinue {
			log.Info("Preload cancelled", log.AttrSub, "preload")
			break
		}

		tmp := buf
		if remain := readerStartEnd - offset; remain < int64(len(buf)) {
			tmp = buf[:remain]
		}
		n, err := readerStart.Read(tmp)
		offset += int64(n)
		startRead.Store(offset)

		if readahead > 0 && readerStartEnd-offset < readahead {
			readahead = 0
			remain := readerStartEnd - offset
			if remain < 0 {
				remain = 0
			}
			readerStart.SetNext(0)
			readerStart.SetReadahead(0)
			readerStart.SetZone(remain)
		}
		if n == 0 || err != nil {
			if err != nil && err != io.EOF {
				log.Warn("Preload read failed", log.AttrSub, "preload", "err", err)
			}
			break
		}
	}

	// A head read that stopped early (error, EOF, cancel) is not a finished preload.
	headDone := offset >= readerStartEnd

	// Wait for end range preload to complete
	wg.Wait()

	// Check if end range preload failed
	if preloadErr != nil {
		log.Warn("Preload of the end range failed", log.AttrSub, "preload", "err", preloadErr)
	}

	// Final log
	publishProgress()
	t.muTorrent.Lock()
	finalStat := t.Stat
	if finalStat == state.TorrentPreload && preloadErr == nil && headDone {
		t.PreloadedBytes = t.PreloadSize
	}
	t.muTorrent.Unlock()

	if finalStat == state.TorrentPreload {
		t.muTorrent.Lock()
		preloaded, speed := t.PreloadedBytes, t.DownloadSpeed
		t.muTorrent.Unlock()
		// size is the target clamped to the file; PreloadSize is what was asked for.
		target := size
		preloaded = min(preloaded, target)
		elapsed := time.Since(started)
		attrs := preloadAttrs(hash, preloaded, target, speed, torrent.Stats(), t.cacheReaders())
		attrs = append(attrs, "elapsed", elapsed.Truncate(10*time.Millisecond))
		if secs := elapsed.Seconds(); secs > 0 {
			attrs = append(attrs, "avg_speed", utils2.Format(float64(preloaded)/secs)+"/s")
		}
		log.Info("Preload finished", attrs...)
	}
}

// preloadInfoEvery is how many one-second ticks pass between info progress records.
const preloadInfoEvery = 5

// preloadAttrs are the fields every preload record carries: how much of the target is
// read, the download speed and the swarm.
func preloadAttrs(hash string, preloaded, target int64, speed float64, st torrent.TorrentStats, readers int) []any {
	attrs := []any{log.AttrSub, "preload", "hash", hash,
		"preloaded", utils2.Format(float64(preloaded)), "target", utils2.Format(float64(target))}
	if target > 0 {
		attrs = append(attrs, "percent", int(preloaded*100/target))
	}
	return append(attrs, "speed", utils2.Format(speed)+"/s",
		"peers", st.ActivePeers, "total_peers", st.TotalPeers, "seeds", st.ConnectedSeeders,
		"readers", readers)
}

// preloadSpans splits a preload into [0, head) and [tail, fileLen).
// tail == fileLen means the head already reaches the end.
// When the windows overlap, tail starts where the head stopped, so both
// edges are read and the shared bytes are read once.
func preloadSpans(size, fileLen, edge int64) (head, tail int64) {
	if fileLen < 0 {
		fileLen = 0
	}
	if size > fileLen {
		size = fileLen
	}
	if size < 0 {
		size = 0
	}
	head = size - edge
	if head <= 0 {
		head = size
	}
	if head > fileLen {
		head = fileLen
	}
	tail = fileLen - edge
	if tail < head {
		tail = head
	}
	return head, tail
}

func (t *Torrent) findFileIndex(torrent *torrent.Torrent, index int) *torrent.File {
	st := t.Status()
	var stFile *state.TorrentFileStat
	for _, f := range st.FileStats {
		if index == f.Id {
			stFile = f
			break
		}
	}
	if stFile == nil {
		return nil
	}
	for _, file := range torrent.Files() {
		if file.Path() == stFile.Path {
			return file
		}
	}
	return nil
}
