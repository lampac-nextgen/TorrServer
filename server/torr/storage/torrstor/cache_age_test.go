package torrstor

import (
	"testing"
	"time"
)

func TestCacheAge(t *testing.T) {
	c := &Cache{}
	if got := c.age(); got != 0 {
		t.Fatalf("age before Init = %v", got)
	}
	c.createdAt = time.Now().Add(-93*time.Second - 400*time.Millisecond)
	if got := c.age(); got != 93*time.Second {
		t.Fatalf("age = %v, want 1m33s", got)
	}
}
