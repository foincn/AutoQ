# Security Model

## Identity Assurance

- Passwords hashed with Argon2id in the security core.
- MFA via TOTP with backup codes stored salted and hashed.
- JWT tokens signed with RS256 by default; SM2 and Dilithium planned via pluggable engines.

## Access Control

- Roles assigned at provisioning; default `viewer` with read-only policies.
- ABAC conditions evaluate contextual attributes such as owner, business hours, and data domain tags.
- Policy changes emit audit events containing before/after snapshots.

## Audit & Evidence

- Backend middleware ensures every mutating request creates an audit trail record with trace ID.
- Frontend emits audit tracking events for sensitive UI operations.
- Evidence packages combine signed CSV exports, configuration manifests, and policy snapshots.

## Data Protection

- Sensitive fields masked in `/me` responses.
- Upload service validates MIME, size, and SHA-256 to prevent malicious content.
- Secrets injected via mTLS channels between serverless and security core.
