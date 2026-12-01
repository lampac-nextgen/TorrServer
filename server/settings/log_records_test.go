package settings

import (
	"strings"
	"testing"

	"server/log"
)

// dropDB accepts writes and forgets them, so a migration into it fails verification.
type dropDB struct{ *memDB }

func (dropDB) Set(string, string, []byte) {}

func lastRecord(msg string) (log.Entry, bool) {
	es := log.Search(log.Query{MinLevel: log.LevelDebug, Contains: msg})
	if len(es) == 0 {
		return log.Entry{}, false
	}
	return es[len(es)-1], true
}

func TestSwitchingStorageIsLoggedAtInfo(t *testing.T) {
	initStorageTest(t)
	if err := SetStoragePreferences(map[string]interface{}{"viewed": "json"}); err != nil {
		t.Fatal(err)
	}
	e, ok := lastRecord("Switching storage")
	if !ok {
		t.Fatal("no record for the storage switch")
	}
	if e.Level != log.LevelInfo || !strings.Contains(e.Line, "what=viewed") ||
		!strings.Contains(e.Line, "from=BBolt") || !strings.Contains(e.Line, "to=JSON") {
		t.Fatalf("record = %+v", e)
	}
}

func TestMigrationErrorsAreWarned(t *testing.T) {
	src := newMemDB()
	src.Set("Viewed", "a", []byte(`{"x":1}`))
	if _, _, err := MigrateAll(src, dropDB{newMemDB()}, "Viewed"); err == nil {
		t.Fatal("migration into a DB that drops writes did not fail")
	}
	e, ok := lastRecord("Migration finished with errors")
	if !ok || e.Level != log.LevelWarn || !strings.Contains(e.Line, "bucket=Viewed") {
		t.Fatalf("record = %+v, found %v", e, ok)
	}
}
