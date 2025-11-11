package policy

type EnforceRequest struct {
	Subject  string                 `json:"subject"`
	Resource string                 `json:"resource"`
	Action   string                 `json:"action"`
	Context  map[string]interface{} `json:"context"`
}

type EnforceResponse struct {
	Allow       bool                   `json:"allow"`
	Obligations map[string]interface{} `json:"obligations,omitempty"`
}

func Enforce(req EnforceRequest) EnforceResponse {
	if req.Subject == "admin" {
		return EnforceResponse{Allow: true}
	}
	return EnforceResponse{Allow: false}
}
