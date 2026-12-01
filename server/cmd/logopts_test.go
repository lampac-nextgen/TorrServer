package main

import (
	"strings"
	"testing"

	"github.com/alexflint/go-arg"

	"server/log"
)

func parseLogArgs(t *testing.T, argv ...string) args {
	t.Helper()
	var a args
	p, err := arg.NewParser(arg.Config{}, &a)
	if err != nil {
		t.Fatal(err)
	}
	if err := p.Parse(argv); err != nil {
		t.Fatal(err)
	}
	return a
}

func TestLogOptionsDefaults(t *testing.T) {
	o, err := logOptions(parseLogArgs(t))
	if err != nil {
		t.Fatal(err)
	}
	if o.Level != log.LevelInfo || o.Pinned || o.Format != log.FormatText || o.MaxSize != 0 || o.Keep != 0 {
		t.Fatalf("defaults: %+v", o)
	}
}

func TestLogOptionsFlags(t *testing.T) {
	o, err := logOptions(parseLogArgs(t, "--loglevel", "debug", "--logformat", "json",
		"--logmaxsize", "10", "--logkeep", "5", "-l", "/tmp/a.log", "-w", "/tmp/w.log"))
	if err != nil {
		t.Fatal(err)
	}
	if o.Level != log.LevelDebug || !o.Pinned || o.Format != log.FormatJSON ||
		o.MaxSize != 10<<20 || o.Keep != 5 || o.Path != "/tmp/a.log" || o.WebPath != "/tmp/w.log" {
		t.Fatalf("flags: %+v", o)
	}
}

func TestLogOptionsRejectsBadValues(t *testing.T) {
	for _, argv := range [][]string{
		{"--loglevel", "loud"},
		{"--logformat", "xml"},
		{"--logmaxsize", "-1"},
		{"--logkeep", "-2"},
	} {
		if _, err := logOptions(parseLogArgs(t, argv...)); err == nil {
			t.Errorf("%v accepted", argv)
		}
	}
}

func TestStartupConfigHasNoSecrets(t *testing.T) {
	p := args{
		Path: "/data", Port: "8090", Ssl: true, SslPort: "8091", HttpAuth: true,
		TGToken: "123456:SECRETTOKEN", ProxyURL: "socks5://user:hunter2@proxy.example:1080", ProxyMode: "full",
		SslKey: "/etc/key.pem", IPs: []string{"10.0.0.1", "10.0.0.2"},
	}
	attrs := startupConfig(p)
	got := map[string]any{}
	for i := 0; i+1 < len(attrs); i += 2 {
		got[attrs[i].(string)] = attrs[i+1]
	}
	if got["data_dir"] != "/data" || got["http_auth"] != true || got["telegram"] != true ||
		got["proxy"] != "socks5://proxy.example:1080" || got["bind"] != "10.0.0.1,10.0.0.2" || got["ssl_port"] != "8091" {
		t.Fatalf("config = %v", got)
	}
	for _, v := range got {
		if s, ok := v.(string); ok && (strings.Contains(s, "SECRETTOKEN") || strings.Contains(s, "hunter2") || strings.Contains(s, "key.pem")) {
			t.Fatalf("secret in the configuration record: %v", got)
		}
	}
	if got["log_level"] != strings.TrimSpace(got["log_level"].(string)) || got["log_level"] != strings.ToLower(got["log_level"].(string)) {
		t.Fatalf("log_level = %q, want the bare lower-case name", got["log_level"])
	}
	if _, ok := got["ssl_port"]; !ok {
		t.Fatal("ssl_port missing with --ssl")
	}
}
