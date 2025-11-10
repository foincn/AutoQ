# Architecture Overview

This document summarises the layered architecture for the "Default Compliance" framework.

## Layers

1. **Frontend (Next.js)** – Implements login, MFA, policy-aware route guards, `<Can />` component, secure upload, and audit tracking.
2. **Serverless (Node.js)** – Provides OpenAPI-driven HTTP handlers for auth, policy, upload, and audit. Performs parameter whitelisting, rate limiting, and delegates crypto-sensitive operations to the Go security core.
3. **Security Core (Go)** – Issues and verifies tokens, evaluates policies, signs audit events, and exposes a pluggable cryptographic engine supporting AES today with stubs for PQC algorithms.
4. **Data Layer** – PostgreSQL schemas for users, roles, policies, sessions, audit_events, and file_uploads. Object storage retains WORM evidence packages.

## Trust Boundaries

- Public clients only interact with the serverless layer over HTTPS.
- Serverless ↔ Security Core communication uses mutual TLS and optional payload signing.
- Security Core enforces least privilege via RBAC/ABAC evaluation before issuing positive responses.

## Observability

- Audit events are captured on both frontend (user actions) and serverless (backend enforcement).
- Exported evidence bundles include signed CSVs and configuration snapshots.
