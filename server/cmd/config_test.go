package main

import (
	"os"
	"path/filepath"
	"reflect"
	"testing"

	"github.com/alexflint/go-arg"
)

func parseWithFile(t *testing.T, yamlText string, argv ...string) (args, error) {
	t.Helper()
	dir := t.TempDir()
	if yamlText != "" {
		if err := os.WriteFile(filepath.Join(dir, "config.yaml"), []byte(yamlText), 0o600); err != nil {
			t.Fatal(err)
		}
	}
	argv = append([]string{"-d", dir}, argv...)
	var a args
	p, err := arg.NewParser(arg.Config{}, &a)
	if err != nil {
		t.Fatal(err)
	}
	if err := p.Parse(argv); err != nil {
		t.Fatal(err)
	}
	return withConfigFile(argv, a)
}

func TestConfigFileUnderFlags(t *testing.T) {
	a, err := parseWithFile(t, "port: \"9000\"\nssl: true\nip: [127.0.0.1, ::1]\nforce-https: true\ndisable-shutdown: true\nweblogpath: /tmp/w.log\n", "-p", "9100")
	if err != nil {
		t.Fatal(err)
	}
	if a.Port != "9100" {
		t.Errorf("flag must win over the file, port = %q", a.Port)
	}
	if !a.Ssl || !a.ForceHTTPS || !a.NoShutdown || a.WebLogPath != "/tmp/w.log" {
		t.Errorf("file values lost: %+v", a)
	}
	if !reflect.DeepEqual(a.IPs, []string{"127.0.0.1", "::1"}) {
		t.Errorf("ips = %v", a.IPs)
	}
	if a.Path == "" {
		t.Error("path lost")
	}
}

func TestConfigFileFlagIPsReplaceFile(t *testing.T) {
	a, err := parseWithFile(t, "ip: [10.0.0.1]\n", "-i", "127.0.0.1")
	if err != nil || !reflect.DeepEqual(a.IPs, []string{"127.0.0.1"}) {
		t.Fatalf("ips = %v err = %v", a.IPs, err)
	}
}

func TestConfigFileMissingIsFine(t *testing.T) {
	if _, err := parseWithFile(t, "", "-p", "1"); err != nil {
		t.Fatal(err)
	}
}

func TestConfigFileRejectsUnknownKeyAndMissingExplicit(t *testing.T) {
	if _, err := parseWithFile(t, "prot: 1\n"); err == nil {
		t.Error("typo in key accepted")
	}
	dir := t.TempDir()
	argv := []string{"-d", dir, "--config", filepath.Join(dir, "nope.yaml")}
	var a args
	p, _ := arg.NewParser(arg.Config{}, &a)
	if err := p.Parse(argv); err != nil {
		t.Fatal(err)
	}
	if _, err := withConfigFile(argv, a); err == nil {
		t.Error("missing --config file accepted")
	}
}

func TestRunReadsConfigFile(t *testing.T) {
	dir := t.TempDir()
	if err := os.WriteFile(filepath.Join(dir, "config.yaml"), []byte("https-only: true\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	// https-only without ssl is refused: only the file asked for it
	if code := run([]string{"-k", "-d", dir}); code != 1 {
		t.Fatalf("code = %d, want 1", code)
	}
	if code := run([]string{"-d", dir, "--config", filepath.Join(dir, "nope.yaml")}); code != 2 {
		t.Fatalf("code = %d, want 2", code)
	}
}
