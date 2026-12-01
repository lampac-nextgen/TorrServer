package log

import (
	"os"
	"path/filepath"
	"testing"
)

func TestRotatorRecoversFromFailedReopen(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "a.log")
	r, err := openRotator(path, 20, 2, nil)
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = r.Close() }()
	if _, err := r.Write([]byte("0123456789\n")); err != nil {
		t.Fatal(err)
	}
	// Make the next rotation's reopen fail: a directory sits where the file goes.
	_ = r.f.Close()
	r.f = nil
	if err := os.Remove(path); err != nil {
		t.Fatal(err)
	}
	if err := os.Mkdir(path, 0o755); err != nil {
		t.Fatal(err)
	}
	if _, err := r.Write([]byte("x\n")); err == nil {
		t.Fatal("write into an unopenable path should fail")
	}
	if err := os.Remove(path); err != nil {
		t.Fatal(err)
	}
	if _, err := r.Write([]byte("back\n")); err != nil {
		t.Fatalf("write after the path is usable again: %v", err)
	}
}

func TestRotatorBacksOffAfterFailedRotation(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "a.log")
	r, err := openRotator(path, 20, 2, nil)
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = r.Close() }()
	// A directory where the archive must go makes the rename fail.
	if err := os.Mkdir(path+".1", 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(path+".1", "x"), nil, 0o644); err != nil {
		t.Fatal(err)
	}
	for i := 0; i < 5; i++ {
		if _, err := r.Write([]byte("0123456789abcdef\n")); err != nil {
			t.Fatal(err)
		}
	}
	if r.retryAt.IsZero() {
		t.Fatal("failed rotation must set a retry delay")
	}
}
