package main

import (
	"os"
	"path/filepath"
	"testing"

	"github.com/alexflint/go-arg"
)

// The shipped example must stay a valid config (unknown keys are errors).
func TestConfigExampleIsValid(t *testing.T) {
	data, err := os.ReadFile("../../docs/examples/torrserver.example.yaml")
	if err != nil {
		t.Fatal(err)
	}
	dir := t.TempDir()
	if err := os.WriteFile(filepath.Join(dir, "torrserver.yaml"), data, 0o600); err != nil {
		t.Fatal(err)
	}
	argv := []string{"-d", dir}
	var first args
	p, _ := arg.NewParser(arg.Config{}, &first)
	if err := p.Parse(argv); err != nil {
		t.Fatal(err)
	}
	got, err := withConfigFile(argv, first)
	if err != nil {
		t.Fatal(err)
	}
	if got.Port != "8090" || got.Ssl || len(got.IPs) != 0 {
		t.Fatalf("example is not neutral: %+v", got)
	}
}
