package utils

import (
	"context"
	"strings"
	"testing"
)

// The error of a failed list fetch must not repeat the URL query: it can hold a passkey.
func TestTrackersFetchErrorHasNoQuery(t *testing.T) {
	_, _, err := fetchTrackersFromURL(context.Background(), "http://127.0.0.1:1/list?passkey=SECRET", nil)
	if err == nil {
		t.Fatal("expected a connection error")
	}
	if strings.Contains(err.Error(), "SECRET") {
		t.Fatalf("error leaks the query: %v", err)
	}
}
