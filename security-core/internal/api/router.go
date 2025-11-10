package api

import (
	"encoding/json"
	"net/http"

	"secureframework/security-core/internal/audit"
	"secureframework/security-core/internal/auth"
	"secureframework/security-core/internal/policy"
)

func NewRouter() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("/auth/issue", issueToken)
	mux.HandleFunc("/auth/verify", verifyToken)
	mux.HandleFunc("/policy/enforce", enforcePolicy)
	mux.HandleFunc("/audit/ingest", ingestAudit)
	return mux
}

func issueToken(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.WriteHeader(http.StatusMethodNotAllowed)
		return
	}
	var req auth.IssueRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}
	writeJSON(w, auth.Issue(req))
}

func verifyToken(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.WriteHeader(http.StatusMethodNotAllowed)
		return
	}
	var req auth.VerifyRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}
	writeJSON(w, auth.Verify(req))
}

func enforcePolicy(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.WriteHeader(http.StatusMethodNotAllowed)
		return
	}
	var req policy.EnforceRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}
	writeJSON(w, policy.Enforce(req))
}

func ingestAudit(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.WriteHeader(http.StatusMethodNotAllowed)
		return
	}
	var event audit.Event
	if err := json.NewDecoder(r.Body).Decode(&event); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}
	audit.Store(event)
	w.WriteHeader(http.StatusAccepted)
}

func writeJSON(w http.ResponseWriter, payload any) {
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(payload)
}
