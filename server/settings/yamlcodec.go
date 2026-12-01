package settings

import (
	"bytes"
	"encoding/json"
	"fmt"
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
// is quoted, so values survive a round trip. A key like that is an error: the library
// takes keys as plain strings only, and it panics on anything else.
func encodeYAML(o map[string]interface{}) (out []byte, err error) {
	defer func() {
		if r := recover(); r != nil {
			out, err = nil, fmt.Errorf("yaml encode: %v", r)
		}
	}()
	tree, err := yamlTree(o)
	if err != nil {
		return nil, err
	}
	return yaml.Marshal(tree)
}

func yamlTree(v any) (any, error) {
	switch t := v.(type) {
	case map[string]interface{}:
		keys := make([]string, 0, len(t))
		for k := range t {
			keys = append(keys, k)
		}
		sort.Strings(keys)
		out := make(yaml.MapSlice, 0, len(keys))
		for _, k := range keys {
			if !keyRoundTrips(k) {
				return nil, fmt.Errorf("key %q cannot be written as a YAML key", k)
			}
			val, err := yamlTree(t[k])
			if err != nil {
				return nil, err
			}
			out = append(out, yaml.MapItem{Key: k, Value: val})
		}
		return out, nil
	case []interface{}:
		out := make([]interface{}, len(t))
		for i, e := range t {
			val, err := yamlTree(e)
			if err != nil {
				return nil, err
			}
			out[i] = val
		}
		return out, nil
	case string:
		return safeString(t), nil
	}
	return v, nil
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

// keyRoundTrips tests a key as a key: a string that reads back fine as a value (a
// newline, for one) can still come back wrong, or as a different node, in key position.
func keyRoundTrips(k string) (ok bool) {
	defer func() {
		if recover() != nil {
			ok = false
		}
	}()
	b, err := yaml.Marshal(yaml.MapSlice{{Key: k, Value: 1}})
	if err != nil {
		return false
	}
	var back map[string]any
	if err := yaml.Unmarshal(b, &back); err != nil || len(back) != 1 {
		return false
	}
	_, ok = back[k]
	return ok
}
