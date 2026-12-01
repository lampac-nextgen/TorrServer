package auth

import (
	"encoding/base64"
	"testing"
)

func TestBasicUserWithoutColonIsHidden(t *testing.T) {
	h := "Basic " + base64.StdEncoding.EncodeToString([]byte("s3cretToken"))
	if got := basicUser(h); got != "-" {
		t.Fatalf("basicUser = %q", got)
	}
	h = "Basic " + base64.StdEncoding.EncodeToString([]byte("admin:pw"))
	if got := basicUser(h); got != "admin" {
		t.Fatalf("basicUser = %q", got)
	}
}
