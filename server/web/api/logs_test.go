package api

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"

	"server/log"
	sets "server/settings"
)

func logsEngine(t *testing.T) *gin.Engine {
	t.Helper()
	gin.SetMode(gin.TestMode)
	prevLevel := log.GetLevel()
	log.SetOutput(io.Discard, log.FormatText)
	log.SetLevel(log.LevelDebug)
	t.Cleanup(func() {
		log.SetOutput(os.Stderr, log.FormatText)
		log.SetLevel(prevLevel)
	})
	r := gin.New()
	r.GET("/logs", getLogs)
	r.POST("/logs/level", setLogLevel)
	r.GET("/logs/download", downloadLogs)
	return r
}

func doLogs(r *gin.Engine, method, url, body string) *httptest.ResponseRecorder {
	req := httptest.NewRequest(method, url, strings.NewReader(body))
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)
	return w
}

func TestGetLogsFilters(t *testing.T) {
	r := logsEngine(t)
	log.With(log.AttrSub, "logsapi").Debug("marker-debug")
	log.With(log.AttrSub, "logsapi").Warn("marker-warn")
	log.With(log.AttrSub, "other").Info("marker-other")

	var resp LogsResponse
	w := doLogs(r, http.MethodGet, "/logs?sub=logsapi&limit=50", "")
	if w.Code != http.StatusOK {
		t.Fatalf("status %d: %s", w.Code, w.Body)
	}
	if err := json.Unmarshal(w.Body.Bytes(), &resp); err != nil {
		t.Fatal(err)
	}
	if resp.Level != "debug" || resp.Format != "text" || resp.Capacity != log.DefaultRingSize {
		t.Errorf("state: %+v", resp)
	}
	if len(resp.Entries) != 2 {
		t.Fatalf("sub filter: %+v", resp.Entries)
	}
	found := false
	for _, s := range resp.Subsystems {
		found = found || s == "logsapi"
	}
	if !found {
		t.Errorf("subsystems: %v", resp.Subsystems)
	}

	w = doLogs(r, http.MethodGet, "/logs?sub=logsapi&level=warn", "")
	resp = LogsResponse{}
	_ = json.Unmarshal(w.Body.Bytes(), &resp)
	if len(resp.Entries) != 1 || resp.Entries[0].Msg != "marker-warn" {
		t.Errorf("level filter: %+v", resp.Entries)
	}

	w = doLogs(r, http.MethodGet, "/logs?q=MARKER-OTHER", "")
	resp = LogsResponse{}
	_ = json.Unmarshal(w.Body.Bytes(), &resp)
	if len(resp.Entries) != 1 || resp.Entries[0].Sub != "other" {
		t.Errorf("text filter: %+v", resp.Entries)
	}

	w = doLogs(r, http.MethodGet, "/logs?sub=nothing-here", "")
	if !strings.Contains(w.Body.String(), `"entries":[]`) {
		t.Errorf("no match must be an empty array, got %s", w.Body)
	}
}

func TestGetLogsRejectsBadQuery(t *testing.T) {
	r := logsEngine(t)
	for _, u := range []string{"/logs?level=loud", "/logs?limit=0", "/logs?limit=abc"} {
		if w := doLogs(r, http.MethodGet, u, ""); w.Code != http.StatusBadRequest {
			t.Errorf("%s: status %d", u, w.Code)
		}
	}
}

func TestGetLogsCapsLimit(t *testing.T) {
	r := logsEngine(t)
	if w := doLogs(r, http.MethodGet, "/logs?limit=999999", ""); w.Code != http.StatusOK {
		t.Fatalf("status %d", w.Code)
	}
}

func TestSetLogLevel(t *testing.T) {
	r := logsEngine(t)
	t.Cleanup(func() { sets.ReadOnly = false })
	sets.ReadOnly = false

	w := doLogs(r, http.MethodPost, "/logs/level", `{"level":"warn"}`)
	if w.Code != http.StatusOK || log.GetLevel() != log.LevelWarn {
		t.Fatalf("status %d level %v: %s", w.Code, log.GetLevel(), w.Body)
	}
	if !strings.Contains(w.Body.String(), `"level":"warn"`) {
		t.Errorf("body %s", w.Body)
	}
	// An explicit choice is not undone by the debug setting.
	log.SyncDebug(true)
	if log.GetLevel() != log.LevelWarn {
		t.Error("EnableDebug overrode the level set through the API")
	}

	for _, body := range []string{`{"level":"loud"}`, `{"level":""}`, `{}`, `not json`} {
		if w := doLogs(r, http.MethodPost, "/logs/level", body); w.Code != http.StatusBadRequest {
			t.Errorf("%q: status %d", body, w.Code)
		}
	}
	if log.GetLevel() != log.LevelWarn {
		t.Error("a rejected request changed the level")
	}

	sets.ReadOnly = true
	if w := doLogs(r, http.MethodPost, "/logs/level", `{"level":"debug"}`); w.Code != http.StatusForbidden {
		t.Errorf("read-only: status %d", w.Code)
	}
	if log.GetLevel() != log.LevelWarn {
		t.Error("read-only request changed the level")
	}
}

func TestDownloadLogs(t *testing.T) {
	r := logsEngine(t)
	prev := sets.Args
	t.Cleanup(func() { sets.Args = prev })

	path := filepath.Join(t.TempDir(), "ts.log")
	if err := os.WriteFile(path, []byte("from the file\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	sets.Args = &sets.ExecArgs{LogPath: path}
	w := doLogs(r, http.MethodGet, "/logs/download", "")
	if w.Code != http.StatusOK || w.Body.String() != "from the file\n" ||
		!strings.Contains(w.Header().Get("Content-Disposition"), "attachment") {
		t.Errorf("file: %d %q %v", w.Code, w.Body, w.Header())
	}

	// No log file configured: the buffer is served instead.
	sets.Args = &sets.ExecArgs{}
	log.Info("marker-download")
	w = doLogs(r, http.MethodGet, "/logs/download", "")
	if w.Code != http.StatusOK || !bytes.Contains(w.Body.Bytes(), []byte("marker-download")) {
		t.Errorf("buffer: %d %q", w.Code, w.Body)
	}

	// A configured but missing file falls back to the buffer too.
	sets.Args = &sets.ExecArgs{LogPath: filepath.Join(t.TempDir(), "missing.log")}
	if w = doLogs(r, http.MethodGet, "/logs/download", ""); w.Code != http.StatusOK || w.Body.Len() == 0 {
		t.Errorf("missing file: %d", w.Code)
	}
}

func TestSetLogLevelRecordsTheChange(t *testing.T) {
	r := logsEngine(t)
	t.Cleanup(func() { sets.ReadOnly = false })
	sets.ReadOnly = false
	log.SetLevel(log.LevelInfo)

	doLogs(r, http.MethodPost, "/logs/level", `{"level":"debug"}`)
	es := log.Search(log.Query{MinLevel: log.LevelDebug, Contains: "Log level changed"})
	if len(es) == 0 {
		t.Fatal("no record for the level change")
	}
	last := es[len(es)-1]
	if last.Level != log.LevelWarn || !strings.Contains(last.Line, "from=info") || !strings.Contains(last.Line, "to=debug") {
		t.Errorf("debug switch should warn with from/to: %+v", last)
	}

	doLogs(r, http.MethodPost, "/logs/level", `{"level":"info"}`)
	es = log.Search(log.Query{MinLevel: log.LevelDebug, Contains: "Log level changed"})
	last = es[len(es)-1]
	if last.Level != log.LevelInfo || !strings.Contains(last.Line, "from=debug") {
		t.Errorf("back to info: %+v", last)
	}
}

// A magnet carries tracker passkeys in its tr= parameters; the log must keep only the hash and name.
func TestAddTorrentDoesNotLogPasskeys(t *testing.T) {
	r := logsEngine(t)
	r.POST("/add", func(c *gin.Context) {
		addTorrent(torrReqJS{Link: c.Query("link")}, c)
	})
	link := "magnet:?xt=urn:btih:zz&dn=Show&tr=http%3A%2F%2Ft.example%2Fann%3Fpk%3Dtopsecretpasskey"
	w := doLogs(r, http.MethodPost, "/add?link="+url.QueryEscape(link), "")
	if w.Code != http.StatusBadRequest {
		t.Fatalf("status %d: %s", w.Code, w.Body)
	}
	es := log.Search(log.Query{MinLevel: log.LevelDebug, Contains: "Add torrent"})
	if len(es) == 0 {
		t.Fatal("no Add torrent record")
	}
	named := false
	for _, e := range es {
		if strings.Contains(e.Line, "topsecretpasskey") {
			t.Errorf("passkey in the log: %s", e.Line)
		}
		named = named || strings.Contains(e.Line, "dn=Show")
	}
	if !named {
		t.Error("the magnet name is missing from the Add torrent record")
	}
}
