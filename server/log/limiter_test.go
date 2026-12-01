package log

import (
	"fmt"
	"testing"
	"time"
)

func TestLimiterPassesOncePerInterval(t *testing.T) {
	now := time.Unix(1000, 0)
	l := NewLimiter(time.Minute)
	l.now = func() time.Time { return now }

	if ok, n := l.Allow("a"); !ok || n != 0 {
		t.Fatalf("first: %v %d", ok, n)
	}
	for i := 0; i < 3; i++ {
		if ok, _ := l.Allow("a"); ok {
			t.Fatal("record passed inside the interval")
		}
	}
	if ok, _ := l.Allow("b"); !ok {
		t.Fatal("another key was held back")
	}
	now = now.Add(time.Minute)
	if ok, n := l.Allow("a"); !ok || n != 3 {
		t.Fatalf("after the interval: ok=%v suppressed=%d, want true 3", ok, n)
	}
	if ok, n := l.Allow("a"); ok || n != 0 {
		t.Fatalf("second record in the new interval: %v %d", ok, n)
	}
}

func TestLimiterBoundsItsKeys(t *testing.T) {
	now := time.Unix(1000, 0)
	l := NewLimiter(time.Minute)
	l.now = func() time.Time { return now }
	for i := 0; i < limiterMaxKeys+500; i++ {
		l.Allow(fmt.Sprint("k", i))
	}
	if len(l.seen) > limiterMaxKeys+1 { // the table plus the overflow bucket
		t.Fatalf("%d keys kept, cap %d", len(l.seen), limiterMaxKeys)
	}
	now = now.Add(2 * time.Minute)
	if ok, _ := l.Allow("fresh"); !ok {
		t.Fatal("expired keys were not pruned")
	}
}

func TestLimiterOverflowBucket(t *testing.T) {
	l := NewLimiter(time.Minute)
	now := time.Now()
	l.now = func() time.Time { return now }
	for i := 0; i < limiterMaxKeys; i++ {
		l.seen[string(rune('a'))+string(rune(i+256))] = &limitState{last: now}
	}
	if ok, _ := l.Allow("fresh"); !ok {
		t.Fatal("first overflow key must pass")
	}
	if ok, _ := l.Allow("fresh2"); ok {
		t.Fatal("second overflow key in the interval must be held")
	}
	now = now.Add(2 * time.Minute)
	if ok, held := l.Allow("fresh3"); !ok || held != 0 {
		t.Fatalf("after the interval: ok=%v held=%d", ok, held)
	}
}
