package settings

import (
	"bytes"
	"encoding/json"
	"sort"

	"github.com/goccy/go-yaml"
)

// parseJSONForYAML reads a JSON object keeping numbers as integers where they are
// (YAML would print a float64 like 6.7108864e+07).
func parseJSONForYAML(b []byte, o *map[string]interface{}) error {
	dec := json.NewDecoder(bytes.NewReader(b))
	dec.UseNumber()
	if err := dec.Decode(o); err != nil {
		return err
	}
	for k, v := range *o {
		(*o)[k] = plainNumbers(v)
	}
	return nil
}

func plainNumbers(v any) any {
	switch t := v.(type) {
	case json.Number:
		if i, err := t.Int64(); err == nil {
			return i
		}
		if u, err := parseUint(t.String()); err == nil {
			return u
		}
		f, _ := t.Float64()
		return f
	case map[string]interface{}:
		for k, e := range t {
			t[k] = plainNumbers(e)
		}
	case []interface{}:
		for i, e := range t {
			t[i] = plainNumbers(e)
		}
	}
	return v
}

func parseUint(s string) (uint64, error) {
	var u uint64
	err := json.Unmarshal([]byte(s), &u)
	return u, err
}

// quoted is a string written as a double-quoted scalar (JSON strings are valid ones).
type quoted string

func (q quoted) MarshalYAML() ([]byte, error) { return json.Marshal(string(q)) }

// encodeYAML writes the tree as YAML with sorted keys. A string that the YAML library
// would not read back as the same string (a tab, ".inf", a number or a bool as text)
// is quoted, so values and keys survive a round trip.
func encodeYAML(o map[string]interface{}) ([]byte, error) {
	return yaml.Marshal(yamlTree(o))
}

func yamlTree(v any) any {
	switch t := v.(type) {
	case map[string]interface{}:
		keys := make([]string, 0, len(t))
		for k := range t {
			keys = append(keys, k)
		}
		sort.Strings(keys)
		out := make(yaml.MapSlice, 0, len(keys))
		for _, k := range keys {
			out = append(out, yaml.MapItem{Key: safeString(k), Value: yamlTree(t[k])})
		}
		return out
	case []interface{}:
		out := make([]interface{}, len(t))
		for i, e := range t {
			out[i] = yamlTree(e)
		}
		return out
	case string:
		return safeString(t)
	}
	return v
}

func safeString(s string) any {
	if s == "" {
		return s
	}
	b, err := yaml.Marshal(s)
	if err != nil {
		return quoted(s)
	}
	var back any
	if err := yaml.Unmarshal(b, &back); err != nil {
		return quoted(s)
	}
	if got, ok := back.(string); !ok || got != s {
		return quoted(s)
	}
	return s
}
