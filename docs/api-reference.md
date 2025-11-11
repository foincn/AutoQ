# API Reference

The canonical contract is defined in `serverless/openapi.yaml`. SDKs SHOULD be regenerated whenever the file changes.

## Error Code Namespaces

- `AUTH_*` – Authentication and session lifecycle errors.
- `ACL_*` – Authorisation, RBAC/ABAC, and policy enforcement errors.
- `INPUT_*` – Request validation and rate limiting issues.
- `UPLOAD_*` – File upload validation failures.

## Pagination

All list endpoints use the `page`, `pageSize`, and `sort` parameters described in the shared OpenAPI components.

## Evidence Export

`GET /audit/export` streams CSV data and must be invoked with authenticated credentials possessing `audit:export` permissions.
