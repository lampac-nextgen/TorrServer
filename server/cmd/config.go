package main

import (
	"errors"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"

	"github.com/alexflint/go-arg"
	"github.com/goccy/go-yaml"
)

// withConfigFile returns the options with the YAML config file applied under the flags:
// flags, then the file, then the defaults. The keys are the flag names without dashes
// ("port", "sslport", "force-https"; "ip" takes a list). --path and --config are flags only.
// first is the result of parsing argv without the file; it says where the file is.
// shortcut: a bool set in the file cannot be switched off by a flag (go-arg has no --no-x).
func withConfigFile(argv []string, first args) (args, error) {
	file := first.Config
	explicit := file != ""
	if !explicit {
		file = filepath.Join(first.Path, "config.yaml")
	}
	data, err := os.ReadFile(file)
	if errors.Is(err, fs.ErrNotExist) && !explicit {
		return first, nil
	}
	if err != nil {
		return first, fmt.Errorf("config file: %w", err)
	}

	var merged args
	if err := yaml.UnmarshalWithOptions(data, &merged, yaml.Strict()); err != nil {
		return first, fmt.Errorf("config file %s: %w", file, err)
	}
	// The flags parse over the values from the file, as their defaults.
	p, err := arg.NewParser(arg.Config{}, &merged)
	if err != nil {
		return first, err
	}
	if err := p.Parse(argv); err != nil {
		return first, err
	}
	merged.Path = first.Path // not a file option: the file was found through it
	merged.Config = first.Config
	if len(first.IPs) > 0 {
		merged.IPs = first.IPs // go-arg appends to a list that already has values
	}
	return merged, nil
}
