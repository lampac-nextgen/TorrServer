package log

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestInitSharedLogPath(t *testing.T) {
	withRestoredStdio(t)
	dir := t.TempDir()
	path := filepath.Join(dir, "combined.log")

	Init(path, path)
	defer Close()

	if logFile == nil {
		t.Fatal("expected logFile to be set")
	}
	if webLogFile != logFile {
		t.Fatal("expected webLogFile to share logFile when paths are equal")
	}
	if webLog == nil {
		t.Fatal("expected webLog to be set")
	}
}

func TestInitSeparateLogPaths(t *testing.T) {
	withRestoredStdio(t)
	dir := t.TempDir()
	serverPath := filepath.Join(dir, "server.log")
	webPath := filepath.Join(dir, "web.log")

	Init(serverPath, webPath)
	defer Close()

	if logFile == nil || webLogFile == nil {
		t.Fatal("expected both log files to be set")
	}
	if logFile == webLogFile {
		t.Fatal("expected separate file handles for different paths")
	}
}

func TestCloseSharedLogPathOnce(t *testing.T) {
	withRestoredStdio(t)
	dir := t.TempDir()
	path := filepath.Join(dir, "combined.log")

	Init(path, path)
	Close()

	if logFile != nil || webLogFile != nil || webLog != nil {
		t.Fatal("expected log handles to be cleared after Close")
	}
}

func TestInitWithKeepsLoggingAcrossReinit(t *testing.T) {
	withRestoredStdio(t)
	dir := t.TempDir()
	a, b := filepath.Join(dir, "a.log"), filepath.Join(dir, "b.log")
	t.Cleanup(Close)
	InitWith(Options{Path: a})
	Info("first")
	InitWith(Options{Path: b})
	Info("second")
	Close()
	if d, _ := os.ReadFile(a); !strings.Contains(string(d), "first") {
		t.Errorf("a.log: %q", d)
	}
	if d, _ := os.ReadFile(b); !strings.Contains(string(d), "second") {
		t.Errorf("b.log: %q", d)
	}
}
