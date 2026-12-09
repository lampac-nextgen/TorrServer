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
		file = filepath.Join(first.Path, "torrserver.yaml")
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
	// Relative paths in the file are relative to the data dir, not to wherever the
	// process was started (a service often starts in / or a read-only directory).
	for _, f := range []*string{&merged.LogPath, &merged.WebLogPath, &merged.TorrentsDir, &merged.SslCert, &merged.SslKey, &merged.FusePath} {
		if *f != "" && !filepath.IsAbs(*f) {
			*f = filepath.Join(first.Path, *f)
		}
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

// dumpConfig renders the options that are set (not the zero values) as a torrserver.yaml.
func dumpConfig(a args) (string, error) {
	all, err := yaml.Marshal(a)
	if err != nil {
		return "", err
	}
	var items yaml.MapSlice
	if err := yaml.Unmarshal(all, &items); err != nil {
		return "", err
	}
	set := items[:0]
	var secret []string
	for _, it := range items {
		// Not dumped: the file is shared and pasted around
		if k, _ := it.Key.(string); (k == "tgtoken" || k == "proxyurl") && it.Value != "" {
			secret = append(secret, k)
			continue
		}
		switch v := it.Value.(type) {
		case string:
			if v == "" {
				continue
			}
		case bool:
			if !v {
				continue
			}
		case uint64:
			if v == 0 {
				continue
			}
		case int64:
			if v == 0 {
				continue
			}
		case []any:
			if len(v) == 0 {
				continue
			}
		case nil:
			continue
		}
		set = append(set, it)
	}
	out, err := yaml.Marshal(set)
	for _, k := range secret {
		out = append(out, "# "+k+" is set but not dumped: add it by hand\n"...)
	}
	return string(out), err
}
