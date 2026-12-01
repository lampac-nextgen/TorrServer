package auth

import (
	"encoding/base64"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"runtime"
	"server/leakcheck"
	"server/log"
	"server/settings"
	"strings"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
)

func TestSetupAuthMissingAndValidAccounts(t *testing.T) {
	gin.SetMode(gin.TestMode)
	oldAuth, oldPath := settings.HttpAuth, settings.Path
	settings.Path = t.TempDir()
	settings.HttpAuth = false
	t.Cleanup(func() {
		StopAccountsWatch()
		accsAuth.Store(nil)
		settings.HttpAuth = oldAuth
		settings.Path = oldPath
	})

	open := gin.New()
	SetupAuth(open)
	open.GET("/open", func(c *gin.Context) { c.Status(http.StatusOK) })
	w := httptest.NewRecorder()
	open.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/open", nil))
	if w.Code != http.StatusOK {
		t.Fatalf("auth off %d", w.Code)
	}

	settings.HttpAuth = true
	missing := gin.New()
	SetupAuth(missing)
	missing.GET("/open", func(c *gin.Context) { c.Status(http.StatusOK) })
	w = httptest.NewRecorder()
	missing.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/open", nil))
	if w.Code != http.StatusOK {
		t.Fatalf("missing accs.db %d", w.Code)
	}

	accs := filepath.Join(settings.Path, "accs.db")
	if err := os.WriteFile(accs, []byte("{"), 0o644); err != nil {
		t.Fatal(err)
	}
	bad := gin.New()
	SetupAuth(bad)

	if err := os.WriteFile(accs, []byte(`{"user":"secret"}`), 0o644); err != nil {
		t.Fatal(err)
	}
	locked := gin.New()
	SetupAuth(locked)
	locked.GET("/open", CheckAuth(), func(c *gin.Context) { c.Status(http.StatusOK) })
	w = httptest.NewRecorder()
	locked.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/open", nil))
	if w.Code != http.StatusUnauthorized {
		t.Fatalf("no credentials %d", w.Code)
	}
	req := httptest.NewRequest(http.MethodGet, "/open", nil)
	req.SetBasicAuth("user", "secret")
	w = httptest.NewRecorder()
	locked.ServeHTTP(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("basic auth %d", w.Code)
	}
}

func TestCheckAuthSkipsChallengeForSPAClients(t *testing.T) {
	gin.SetMode(gin.TestMode)
	settings.HttpAuth = true
	t.Cleanup(func() { settings.HttpAuth = false })

	r := gin.New()
	r.GET("/probe", CheckAuth(), func(c *gin.Context) { c.Status(http.StatusOK) })

	cases := []struct {
		name      string
		headers   map[string]string
		wantChall bool
	}{
		{
			name:      "json accept",
			headers:   map[string]string{"Accept": "application/json"},
			wantChall: false,
		},
		{
			name:      "x-requested-with",
			headers:   map[string]string{"X-Requested-With": "XMLHttpRequest"},
			wantChall: false,
		},
		{
			name:      "cors fetch",
			headers:   map[string]string{"Sec-Fetch-Mode": "cors"},
			wantChall: false,
		},
		{
			name:      "plain navigation",
			headers:   map[string]string{"Accept": "text/html"},
			wantChall: true,
		},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			req := httptest.NewRequest(http.MethodGet, "/probe", nil)
			for k, v := range tc.headers {
				req.Header.Set(k, v)
			}
			w := httptest.NewRecorder()
			r.ServeHTTP(w, req)
			if w.Code != http.StatusUnauthorized {
				t.Fatalf("status %d, want 401", w.Code)
			}
			chall := w.Header().Get("WWW-Authenticate")
			if tc.wantChall && chall == "" {
				t.Fatal("expected WWW-Authenticate challenge")
			}
			if !tc.wantChall && chall != "" {
				t.Fatalf("unexpected challenge %q", chall)
			}
		})
	}
}

func TestCheckAuthAllowsAuthenticatedUser(t *testing.T) {
	gin.SetMode(gin.TestMode)
	settings.HttpAuth = true
	t.Cleanup(func() { settings.HttpAuth = false })

	r := gin.New()
	r.Use(func(c *gin.Context) {
		c.Set(gin.AuthUserKey, "alice")
		c.Next()
	})
	r.GET("/probe", CheckAuth(), func(c *gin.Context) { c.String(http.StatusOK, "ok") })

	req := httptest.NewRequest(http.MethodGet, "/probe", nil)
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("status %d, want 200", w.Code)
	}
}

func TestAccountsReloadWhenAccsDBChanges(t *testing.T) {
	gin.SetMode(gin.TestMode)
	oldAuth, oldPath := settings.HttpAuth, settings.Path
	settings.Path = t.TempDir()
	settings.HttpAuth = true
	baseline := runtime.NumGoroutine()
	t.Cleanup(func() {
		StopAccountsWatch()
		accsAuth.Store(nil)
		settings.HttpAuth, settings.Path = oldAuth, oldPath
	})

	accs := filepath.Join(settings.Path, "accs.db")
	write := func(body string, mod time.Time) {
		t.Helper()
		if err := os.WriteFile(accs, []byte(body), 0o644); err != nil {
			t.Fatal(err)
		}
		// Same-size rewrites inside the filesystem's timestamp resolution.
		if err := os.Chtimes(accs, mod, mod); err != nil {
			t.Fatal(err)
		}
	}
	base := time.Now().Add(-time.Hour)
	write(`{"alice":"one"}`, base)

	r := gin.New()
	SetupAuth(r)
	r.GET("/x", CheckAuth(), func(c *gin.Context) { c.Status(http.StatusOK) })
	code := func(user, pass string) int {
		req := httptest.NewRequest(http.MethodGet, "/x", nil)
		if user != "" {
			req.SetBasicAuth(user, pass)
		}
		w := httptest.NewRecorder()
		r.ServeHTTP(w, req)
		return w.Code
	}
	waitCode := func(user, pass string, want int) {
		t.Helper()
		deadline := time.Now().Add(2 * time.Second)
		for code(user, pass) != want {
			if time.Now().After(deadline) {
				t.Fatalf("%s:%s never answered %d", user, pass, want)
			}
			time.Sleep(10 * time.Millisecond)
		}
	}

	if code("alice", "one") != http.StatusOK || code("bob", "two") != http.StatusUnauthorized {
		t.Fatal("initial accounts")
	}

	write(`{"bob":"two"}`, base.Add(time.Minute))
	waitCode("bob", "two", http.StatusOK)
	if code("alice", "one") != http.StatusUnauthorized {
		t.Fatal("removed account still works")
	}

	// A half-written file keeps the accounts, and is not retried until it changes.
	write(`{"bob":`, base.Add(2*time.Minute))
	time.Sleep(100 * time.Millisecond)
	if code("bob", "two") != http.StatusOK {
		t.Fatal("unparsable accs.db dropped the accounts")
	}

	// Deleting it must not turn authentication off.
	if err := os.Remove(accs); err != nil {
		t.Fatal(err)
	}
	time.Sleep(100 * time.Millisecond)
	if code("bob", "two") != http.StatusOK || code("", "") != http.StatusUnauthorized {
		t.Fatal("deleted accs.db changed the accounts")
	}

	// A file that appears after the start is picked up.
	write(`{"carol":"three"}`, base.Add(3*time.Minute))
	waitCode("carol", "three", http.StatusOK)

	// Replacing the file by rename, as editors do, is followed too.
	tmp := filepath.Join(settings.Path, "accs.db.tmp")
	if err := os.WriteFile(tmp, []byte(`{"dave":"four"}`), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.Rename(tmp, accs); err != nil {
		t.Fatal(err)
	}
	waitCode("dave", "four", http.StatusOK)

	StopAccountsWatch()
	leakcheck.AssertNoGoroutineLeak(t, baseline)
}

// The server is stopped and started again (settings change, restart): the watcher
// is replaced, the accounts of the previous run stay until the new load, and no
// goroutine is left behind.
func TestAccountsWatchSurvivesRestart(t *testing.T) {
	gin.SetMode(gin.TestMode)
	oldAuth, oldPath := settings.HttpAuth, settings.Path
	settings.Path = t.TempDir()
	settings.HttpAuth = true
	baseline := runtime.NumGoroutine()
	t.Cleanup(func() {
		StopAccountsWatch()
		accsAuth.Store(nil)
		settings.HttpAuth, settings.Path = oldAuth, oldPath
	})
	accs := filepath.Join(settings.Path, "accs.db")
	if err := os.WriteFile(accs, []byte(`{"alice":"one"}`), 0o644); err != nil {
		t.Fatal(err)
	}

	status := func(r *gin.Engine, user, pass string) int {
		req := httptest.NewRequest(http.MethodGet, "/x", nil)
		req.SetBasicAuth(user, pass)
		w := httptest.NewRecorder()
		r.ServeHTTP(w, req)
		return w.Code
	}
	newEngine := func() *gin.Engine {
		r := gin.New()
		SetupAuth(r)
		r.GET("/x", CheckAuth(), func(c *gin.Context) { c.Status(http.StatusOK) })
		return r
	}

	first := newEngine()
	if status(first, "alice", "one") != http.StatusOK {
		t.Fatal("first run")
	}
	StopAccountsWatch()
	StopAccountsWatch() // a second stop is a no-op

	if err := os.WriteFile(accs, []byte(`{"bob":"two"}`), 0o644); err != nil {
		t.Fatal(err)
	}
	second := newEngine() // loads the new file and starts a fresh watcher
	if status(second, "bob", "two") != http.StatusOK || status(second, "alice", "one") != http.StatusUnauthorized {
		t.Fatal("restart did not load the current accs.db")
	}
	// Starting again without a Stop replaces the watcher instead of leaking one.
	third := newEngine()
	if status(third, "bob", "two") != http.StatusOK {
		t.Fatal("second start")
	}

	StopAccountsWatch()
	leakcheck.AssertNoGoroutineLeak(t, baseline)
}

func authFailures(since time.Time) []string {
	var out []string
	for _, e := range log.Search(log.Query{MinLevel: log.LevelDebug, Sub: "auth", Contains: "Authentication failed"}) {
		if !e.Time.Before(since) {
			out = append(out, e.Line)
		}
	}
	return out
}

// A refused login is a warning with the user name and no password; a request that sent no
// credentials (the browser's first step) is not a failure.
func TestFailedLoginIsLogged(t *testing.T) {
	gin.SetMode(gin.TestMode)
	settings.HttpAuth = true
	t.Cleanup(func() { settings.HttpAuth = false })
	authFailLimiter = log.NewLimiter(time.Hour)

	r := gin.New()
	r.GET("/p", CheckAuth(), func(c *gin.Context) { c.Status(http.StatusOK) })
	do := func(header string) int {
		req := httptest.NewRequest(http.MethodGet, "/p", nil)
		req.RemoteAddr = "10.1.2.3:5555"
		if header != "" {
			req.Header.Set("Authorization", header)
		}
		w := httptest.NewRecorder()
		r.ServeHTTP(w, req)
		return w.Code
	}

	start := time.Now()
	if code := do(""); code != http.StatusUnauthorized {
		t.Fatalf("no credentials: %d", code)
	}
	if got := authFailures(start); len(got) != 0 {
		t.Fatalf("a request without credentials was logged: %v", got)
	}
	bad := "Basic " + base64.StdEncoding.EncodeToString([]byte("alice:hunter2"))
	for i := 0; i < 3; i++ {
		do(bad)
	}
	got := authFailures(start)
	if len(got) != 1 {
		t.Fatalf("%d records for 3 failed logins, want 1: %v", len(got), got)
	}
	for _, want := range []string{"client=10.1.2.3", "user=alice", "method=basic"} {
		if !strings.Contains(got[0], want) {
			t.Errorf("record lacks %q: %s", want, got[0])
		}
	}
	if strings.Contains(got[0], "hunter2") {
		t.Errorf("the password is in the record: %s", got[0])
	}
}

func TestBasicUserWithoutColonIsHidden(t *testing.T) {
	h := "Basic " + base64.StdEncoding.EncodeToString([]byte("s3cretToken"))
	if got := basicUser(h); got != "-" {
		t.Fatalf("basicUser = %q", got)
	}
	h = "Basic " + base64.StdEncoding.EncodeToString([]byte("admin:pw"))
	if got := basicUser(h); got != "admin" {
		t.Fatalf("basicUser = %q", got)
	}
}
