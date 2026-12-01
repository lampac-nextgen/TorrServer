package settings

import "reflect"

// ChangedFields names the BTSets fields whose value differs between old and next, in
// declaration order. Only names are returned: values include keys and credentials and
// must not reach a log.
func ChangedFields(old, next *BTSets) []string {
	if old == nil || next == nil {
		return nil
	}
	ov, nv := reflect.ValueOf(old).Elem(), reflect.ValueOf(next).Elem()
	t := ov.Type()
	var out []string
	for i := 0; i < t.NumField(); i++ {
		if !t.Field(i).IsExported() {
			continue
		}
		if !reflect.DeepEqual(ov.Field(i).Interface(), nv.Field(i).Interface()) {
			out = append(out, t.Field(i).Name)
		}
	}
	return out
}

// Snapshot returns a copy of the current settings that later writes do not change.
func Snapshot() *BTSets { return Clone(BTsets) }

// Clone copies s with its own TorznabUrls slice. SetBTSets can start a goroutine that
// keeps writing to the settings it was given, so a diff for the log is taken from a copy.
func Clone(s *BTSets) *BTSets {
	if s == nil {
		return nil
	}
	c := *s
	c.TorznabUrls = append([]TorznabConfig(nil), s.TorznabUrls...)
	return &c
}
