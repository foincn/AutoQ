package main

import (
log "log"
"net/http"

"secureframework/security-core/internal/api"
)

func main() {
router := api.NewRouter()
log.Fatal(http.ListenAndServeTLS(
":8443",
"server.crt",
"server.key",
router,
))
}
