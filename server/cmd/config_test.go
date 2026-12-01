package main

import (
	"os"
	"path/filepath"
	"reflect"
	"strings"
	"testing"

	"github.com/alexflint/go-arg"
)

func parseWithFile(t *testing.T, yamlText string, argv ...string) (args, error) {
	t.Helper()
	dir := t.TempDir()
	if yamlText != "" {
		if err := os.WriteFile(filepath.Join(dir, "torrserver.yaml"), []byte(yamlText), 0o600); err != nil {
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
	if err := os.WriteFile(filepath.Join(dir, "torrserver.yaml"), []byte("https-only: true\n"), 0o600); err != nil {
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

func TestDumpConfigRoundTrips(t *testing.T) {
	in := "port: \"7777\"\nssl: true\nip: [127.0.0.1]\nlogmaxsize: 10\nsearchwa: true\n"
	a, err := parseWithFile(t, in, "--loglevel", "debug")
	if err != nil {
		t.Fatal(err)
	}
	out, err := dumpConfig(a)
	if err != nil {
		t.Fatal(err)
	}
	for _, want := range []string{"port: \"7777\"", "ssl: true", "loglevel: debug", "logmaxsize: 10", "searchwa: true", "127.0.0.1"} {
		if !strings.Contains(out, want) {
			t.Errorf("%q missing in:\n%s", want, out)
		}
	}
	for _, not := range []string{"rdb", "path", "dump-config", "config:"} {
		if strings.Contains(out, not) {
			t.Errorf("%q must not be dumped:\n%s", not, out)
		}
	}
	// the dump is itself a valid config
	dir := t.TempDir()
	if err := os.WriteFile(filepath.Join(dir, "torrserver.yaml"), []byte(out), 0o600); err != nil {
		t.Fatal(err)
	}
	var first args
	argv := []string{"-d", dir}
	p, _ := arg.NewParser(arg.Config{}, &first)
	_ = p.Parse(argv)
	b, err := withConfigFile(argv, first)
	if err != nil || b.Port != "7777" || b.LogLevel != "debug" || b.LogMaxSize != 10 {
		t.Fatalf("reparse: %+v err=%v", b, err)
	}
}

func TestConfigFileRelativePathsFollowDataDir(t *testing.T) {
	a, err := parseWithFile(t, "logpath: ts.log\ntorrentsdir: torrents\nsslcert: /abs/c.pem\n")
	if err != nil {
		t.Fatal(err)
	}
	if a.LogPath != filepath.Join(a.Path, "ts.log") || a.TorrentsDir != filepath.Join(a.Path, "torrents") || a.SslCert != "/abs/c.pem" {
		t.Fatalf("paths: %q %q %q", a.LogPath, a.TorrentsDir, a.SslCert)
	}
}

func TestDumpConfigLeavesOutSecrets(t *testing.T) {
	a, err := parseWithFile(t, "", "--tgtoken", "123:SECRET", "--proxyurl", "socks5://u:pw@h:1", "-p", "1")
	if err != nil {
		t.Fatal(err)
	}
	out, err := dumpConfig(a)
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(out, "SECRET") || strings.Contains(out, "pw@") {
		t.Fatalf("secret in dump:\n%s", out)
	}
	if !strings.Contains(out, "# tgtoken is set but not dumped") || !strings.Contains(out, "port") {
		t.Fatalf("dump:\n%s", out)
	}
}

// Another program's config.yaml next to the data is not ours to read.
func TestForeignConfigYamlIsIgnored(t *testing.T) {
	dir := t.TempDir()
	if err := os.WriteFile(filepath.Join(dir, "config.yaml"), []byte("server:\n  host: x\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	if code := run([]string{"-k", "-d", dir, "--https-only"}); code != 1 { // 1: refused by the flag check, not a config error (2)
		t.Fatalf("code = %d", code)
	}
}
