# Runbook

## Evidence Export

1. Execute `scripts/pack-evidence.sh --days 30` to export the last 30 days of audit events.
2. Verify the generated ZIP contains `audit.csv`, `policy-snapshot.json`, and `config.json`.
3. Upload the ZIP to the designated WORM storage bucket.

## Key Rotation

1. Generate new signing keys via the security core CLI.
2. Update `SECURITY_CORE_URL` secrets and deploy the new certificates.
3. Trigger a rolling restart; verify `POST /auth/login` returns tokens signed with the new key.
4. Archive old keys securely for forensic reference.

## Incident Response

1. Disable affected refresh tokens via `/auth/logout` endpoint.
2. Retrieve impacted audit events using `/audit/search` with the relevant user ID.
3. Escalate to compliance officer and attach the evidence bundle.
