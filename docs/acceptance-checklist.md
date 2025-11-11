# Acceptance Checklist

- [ ] Login, registration, MFA, refresh, and logout flows respond according to `serverless/openapi.yaml`.
- [ ] Default user role = viewer with least privilege policies.
- [ ] Unified error codes surfaced through frontend hooks (`AUTH_*`, `ACL_*`, `INPUT_*`, `UPLOAD_*`).
- [ ] Uploads enforce MIME/size/hash before generating ticket IDs.
- [ ] Audit events captured via `/audit/search`, `/audit/stats`, and `/audit/export`.
- [ ] Evidence bundle packaging script produces signed artefacts for compliance review.
- [ ] Serverless ↔ Go security core interactions wired via SDK client stub.
- [ ] Documentation updated: architecture, API reference, security model, MLPS3 mapping, runbook, PQC roadmap.
