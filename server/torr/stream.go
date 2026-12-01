package torr

import (
	"context"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"net/http"
	"path"
	"sync"
	"sync/atomic"
	"time"

	"github.com/anacrolix/dms/dlna"
	"github.com/anacrolix/missinggo/v2/httptoo"
	"github.com/anacrolix/torrent"

	tlog "server/log"
	mt "server/mimetype"
	sets "server/settings"
	"server/torr/state"
)

// Add atomic counter for concurrent streams
var activeStreams int32

// streamSeq numbers every request that reaches Stream. It only grows, so the sid in a
// Connect record matches exactly one Disconnect record; activeStreams goes back down.
var streamSeq atomic.Uint64

// type contextResponseWriter struct {
// 	http.ResponseWriter
// 	ctx context.Context
// }

// func (w *contextResponseWriter) Write(p []byte) (n int, err error) {
// 	// Check context before each write
// 	select {
// 	case <-w.ctx.Done():
// 		return 0, w.ctx.Err()
// 	default:
// 		return w.ResponseWriter.Write(p)
// 	}
// }

func (t *Torrent) Stream(fileID int, req *http.Request, resp http.ResponseWriter) error {
	// Increment active streams counter
	atomic.AddInt32(&activeStreams, 1)
	streamID := streamSeq.Add(1)
	defer atomic.AddInt32(&activeStreams, -1)
	// Stream disconnect timeout (same as torrent)
	streamTimeout := sets.BTsets.TorrentDisconnectTimeout

	if !t.GotInfo() {
		http.NotFound(resp, req)
		return errors.New("torrent doesn't have info yet")
	}
	// Get file information
	st := t.Status()
	var stFile *state.TorrentFileStat
	for _, fileStat := range st.FileStats {
		if fileStat.Id == fileID {
			stFile = fileStat
			break
		}
	}
	// The handler has already checked the request, so every failure from here on must
	// still answer it: returning without a write made gin send an empty 200 OK, which
	// players read as a zero-length file.
	if stFile == nil {
		err := fmt.Errorf("file with id %v not found", fileID)
		http.Error(resp, err.Error(), http.StatusNotFound)
		return err
	}
	// Find the actual torrent file
	files := t.Files()
	var file *torrent.File
	for _, tfile := range files {
		if tfile.Path() == stFile.Path {
			file = tfile
			break
		}
	}
	if file == nil {
		err := fmt.Errorf("file with id %v not found", fileID)
		http.Error(resp, err.Error(), http.StatusNotFound)
		return err
	}
	// Check file size limit
	if int64(sets.MaxSize) > 0 && file.Length() > int64(sets.MaxSize) {
		err := fmt.Errorf("file size exceeded max allowed %d bytes", sets.MaxSize)
		tlog.Warn("File exceeds the max stream size", tlog.AttrSub, "stream", "sid", streamID,
			"file", file.DisplayPath(), "size", file.Length(), "max", sets.MaxSize)
		http.Error(resp, err.Error(), http.StatusForbidden)
		return err
	}
	// Create reader with context for timeout
	reader := t.NewReader(file)
	if reader == nil {
		// NewReader returns nil only for a torrent closed after the GotInfo check above
		err := errors.New("cannot create torrent reader")
		http.Error(resp, err.Error(), http.StatusServiceUnavailable)
		return err
	}
	// Ensure reader is always closed
	defer t.CloseReader(reader)

	if sets.BTsets.ResponsiveMode {
		reader.SetResponsive()
	}
	// The debug records below cost nothing at info: the logger, the counting
	// writer and the arguments exist only when debug is on.
	var dl *tlog.Logger
	if tlog.Enabled(tlog.LevelDebug) {
		dl = tlog.With(tlog.AttrSub, "stream", "sid", streamID, "hash", t.Hash().HexString(), "file", fileID)
		remote := req.RemoteAddr
		dl.Debug("Connect client", "remote", remote, "name", path.Base(file.Path()), "range", req.Header.Get("Range"),
			"active", atomic.LoadInt32(&activeStreams), "readers", t.cacheReaders())
	}

	// Mark as viewed. An existing entry is left alone: rewriting it with its own
	// TimeCode changes nothing, but costs a DB write (fsync) on every range request,
	// i.e. on every seek.
	viewed := false
	for _, v := range sets.ListViewed(t.Hash().HexString()) {
		if v.FileIndex == fileID {
			viewed = true
			break
		}
	}
	if !viewed {
		sets.SetViewed(&sets.Viewed{
			Hash:      t.Hash().HexString(),
			FileIndex: fileID,
		})
	}

	// Set response headers
	resp.Header().Set("Connection", "close")
	// Set response header for Kodi
	resp.Header().Set("Server", "TorrServer (Portable SDK for UPnP devices)")
	// Add timeout header if configured
	if streamTimeout > 0 {
		resp.Header().Set("X-Stream-Timeout", fmt.Sprintf("%d", streamTimeout))
	}
	// Add ETag
	etag := hex.EncodeToString(fmt.Appendf(nil, "%s/%s", t.Hash().HexString(), file.Path()))
	resp.Header().Set("ETag", httptoo.EncodeQuotedString(etag))
	// DLNA headers
	resp.Header().Set("transferMode.dlna.org", "Streaming")
	// add MimeType
	mime, err := mt.MimeTypeByPath(file.Path())
	if err == nil && mime.IsMedia() {
		resp.Header().Set("content-type", mime.String())
	}
	// DLNA Seek
	if req.Header.Get("getContentFeatures.dlna.org") != "" {
		resp.Header().Set("contentFeatures.dlna.org", dlna.ContentFeatures{
			SupportRange:    true,
			SupportTimeSeek: true,
		}.String())
	}
	// Add support for range requests
	if req.Header.Get("Range") != "" {
		resp.Header().Set("Accept-Ranges", "bytes")
	}
	// // Create a context with timeout if configured
	// ctx := req.Context()
	// if streamTimeout > 0 {
	// 	var cancel context.CancelFunc
	// 	ctx, cancel = context.WithTimeout(ctx, time.Duration(streamTimeout)*time.Second)
	// 	defer cancel()
	// }
	// // Update request with new context
	// req = req.WithContext(ctx)
	// // Handle client disconnections better
	// wrappedResp := &contextResponseWriter{
	// 	ResponseWriter: resp,
	// 	ctx:            ctx,
	// }
	// http.ServeContent(wrappedResp, req, file.Path(), time.Unix(t.Timestamp, 0), reader)

	// bufio only calls Read. Bind the request context under the buffer so a
	// blocked piece wait ends when the client (ffprobe included) hangs up,
	// and the deferred CloseReader runs.
	body := newBufferedStreamReader(bindStreamReadContext(req.Context(), reader), streamBufSize)
	// The counting wrapper exists only with debug on: the normal path writes straight to resp.
	var dw *streamDebugWriter
	out := resp
	if dl != nil {
		dw = &streamDebugWriter{ResponseWriter: resp, start: time.Now()}
		out = dw
	}
	ServeStreamContent(out, req, file.Path(), time.Unix(t.Timestamp, 0), body)
	body.release()

	if dl != nil {
		args := []any{"status", dw.status, "sent", dw.sent, "first_byte", dw.firstByte(),
			"dur", time.Since(dw.start).Round(time.Millisecond)}
		// The context error is the reason a client left early; a clean finish has none.
		if err := req.Context().Err(); err != nil {
			args = append(args, "ctx_err", err)
		}
		dl.Debug("Disconnect client", append(args, "readers", t.cacheReaders())...)
	}
	return nil
}

// streamDebugWriter counts what one response sends. Used only at debug level.
type streamDebugWriter struct {
	http.ResponseWriter
	start  time.Time
	first  time.Duration
	status int
	sent   int64
}

// Unwrap lets http.ResponseController reach the real writer (flush, deadlines).
func (w *streamDebugWriter) Unwrap() http.ResponseWriter { return w.ResponseWriter }

func (w *streamDebugWriter) Flush() {
	if f, ok := w.ResponseWriter.(http.Flusher); ok {
		f.Flush()
	}
}

func (w *streamDebugWriter) WriteHeader(code int) {
	if w.status == 0 {
		w.status = code
	}
	w.ResponseWriter.WriteHeader(code)
}

func (w *streamDebugWriter) Write(b []byte) (int, error) {
	if w.status == 0 {
		w.status = http.StatusOK
	}
	n, err := w.ResponseWriter.Write(b)
	if n > 0 {
		if w.sent == 0 {
			w.first = time.Since(w.start)
		}
		w.sent += int64(n)
	}
	return n, err
}

// firstByte is the wait before the first body byte, or "none" when nothing was sent.
func (w *streamDebugWriter) firstByte() string {
	if w.sent == 0 {
		return "none"
	}
	return w.first.Round(time.Millisecond).String()
}

// cacheReaders is the number of readers on the torrent cache, 0 after a drop.
func (t *Torrent) cacheReaders() int {
	return t.GetCache().Readers()
}

// streamCopySize is the scratch buffer for one HTTP body copy. 64KiB keeps
// 4K/remux Write calls down without pinning a piece-sized array in the copy.
const streamCopySize = 64 << 10

// *[streamCopySize]byte in the pool: Get/Put store a pointer, so the steady
// state does not box a slice header.
var streamCopyPool = sync.Pool{New: func() any { return new([streamCopySize]byte) }}

// streamWriterPool recycles the ReaderFrom wrapper so ServeContent does not
// allocate one per response. The inner ResponseWriter is cleared before Put
// so a finished request is not pinned for the life of the pool.
var streamWriterPool = sync.Pool{New: func() any { return new(streamCopyWriter) }}

// streamCopyWriter implements io.ReaderFrom so io.CopyN inside ServeContent
// reuses a pooled buffer. gin's writer does not implement ReaderFrom, and
// CopyN's LimitedReader does not implement WriterTo, so without this each
// /stream and /play response allocates a fresh scratch slice.
type streamCopyWriter struct {
	http.ResponseWriter
}

func (w *streamCopyWriter) ReadFrom(src io.Reader) (int64, error) {
	bufp := streamCopyPool.Get().(*[streamCopySize]byte)
	defer streamCopyPool.Put(bufp)
	buf := bufp[:]
	var written int64
	for {
		nr, er := src.Read(buf)
		if nr > 0 {
			// buf[:nr] must not escape: io.Writer.Write copies or finishes
			// before it returns, then the next Read reuses the same array.
			nw, ew := w.Write(buf[:nr])
			if nw < 0 || nr < nw {
				nw = 0
				if ew == nil {
					ew = io.ErrShortWrite
				}
			}
			written += int64(nw)
			if ew != nil {
				return written, ew
			}
			if nr != nw {
				return written, io.ErrShortWrite
			}
		}
		if er != nil {
			if er == io.EOF {
				return written, nil
			}
			return written, er
		}
	}
}

// bindStreamReadContext makes Read honor ctx when the source can.
// ServeContent and bufio only call Read; anacrolix Read does not see the client.
func bindStreamReadContext(ctx context.Context, content io.ReadSeeker) io.ReadSeeker {
	if ctx == nil || content == nil {
		return content
	}
	if _, ok := content.(interface {
		ReadContext(context.Context, []byte) (int, error)
	}); !ok {
		return content
	}
	return streamCtxReader{ReadSeeker: content, ctx: ctx}
}

type streamCtxReader struct {
	io.ReadSeeker
	ctx context.Context
}

func (r streamCtxReader) Read(p []byte) (int, error) {
	rc := r.ReadSeeker.(interface {
		ReadContext(context.Context, []byte) (int, error)
	})
	return rc.ReadContext(r.ctx, p)
}

// ServeStreamContent is the /stream and /play body path (range-aware).
func ServeStreamContent(w http.ResponseWriter, req *http.Request, name string, modtime time.Time, content io.ReadSeeker) {
	cw := streamWriterPool.Get().(*streamCopyWriter)
	cw.ResponseWriter = w
	defer func() {
		cw.ResponseWriter = nil
		streamWriterPool.Put(cw)
	}()
	http.ServeContent(cw, req, name, modtime, content)
}

// GetActiveStreams returns number of currently active streams
func GetActiveStreams() int32 {
	return atomic.LoadInt32(&activeStreams)
}
