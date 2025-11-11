package policy

import "testing"

func TestEnforce(t *testing.T) {
	resp := Enforce(EnforceRequest{Subject: "admin"})
	if !resp.Allow {
		t.Fatal("expected admin to be allowed")
	}
}
