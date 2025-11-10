package audit

type Event struct {
	ID        string                 `json:"id"`
	UserID    string                 `json:"userId"`
	Resource  string                 `json:"resource"`
	Action    string                 `json:"action"`
	Result    string                 `json:"result"`
	Metadata  map[string]interface{} `json:"metadata"`
	Signature string                 `json:"signature"`
}

var events []Event

func Store(e Event) {
	events = append(events, e)
}

func Events() []Event {
	return events
}
