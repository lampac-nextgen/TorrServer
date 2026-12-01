package main

import (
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
