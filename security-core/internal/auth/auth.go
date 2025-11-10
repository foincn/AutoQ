package auth

import (
	"time"
)

type IssueRequest struct {
	Type     string                 `json:"type"`
	Email    string                 `json:"email"`
	Password string                 `json:"password"`
	MFAToken string                 `json:"mfaToken"`
	Refresh  string                 `json:"refreshToken"`
	Phone    string                 `json:"phone"`
	Extras   map[string]interface{} `json:"-"`
}

type IssueResponse struct {
	AccessToken  string `json:"accessToken"`
	RefreshToken string `json:"refreshToken"`
	ExpiresIn    int    `json:"expiresIn"`
	MFARequired  bool   `json:"mfaRequired"`
}

type VerifyRequest struct {
	Token string `json:"token"`
}

type VerifyResponse struct {
	Valid  bool                   `json:"valid"`
	UserID string                 `json:"userId"`
	Claims map[string]interface{} `json:"claims"`
}

func Issue(req IssueRequest) IssueResponse {
	return IssueResponse{
		AccessToken:  "mock-access-token",
		RefreshToken: "mock-refresh-token",
		ExpiresIn:    int((15 * time.Minute).Seconds()),
		MFARequired:  false,
	}
}

func Verify(req VerifyRequest) VerifyResponse {
	return VerifyResponse{
		Valid:  true,
		UserID: "user-123",
		Claims: map[string]interface{}{
			"email":       "user@example.com",
			"phoneMasked": "138****0000",
			"roles":       []string{"admin"},
			"policies": []map[string]interface{}{
				{
					"id":       "policy-1",
					"subject":  "admin",
					"resource": "policy/*",
					"action":   "write",
					"effect":   "allow",
				},
			},
		},
	}
}
