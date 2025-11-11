# PQC Roadmap

## Current State

- TLS 1.2+ externally, JWT RS256 signatures, AES-GCM for encryption.
- Engine interface defined in `security-core/internal/crypto` with AES implementation and Kyber stub.

## Phase 1 – National Cryptography (SM Series)

1. Integrate SM2 signing and SM3 hashing by implementing new engine adapters.
2. Provide SM4-GCM encryption for data at rest and in transit.
3. Support hybrid signatures (RS256 + SM2) during migration; clients validate both.
4. Update frontend SDKs to consume SM-compliant token formats when mandated.

## Phase 2 – Post-Quantum (Kyber, Dilithium)

1. Replace key exchange with Kyber encapsulation within the engine module.
2. Adopt Dilithium for token signatures, initially in hybrid mode (RS256 + Dilithium).
3. Extend `/auth/verify` response to indicate algorithm suite for clients.
4. Conduct interoperability testing with PQC-capable browsers or native SDKs.

## Risk & Mitigation

- **Client Compatibility** – Provide dual-stack signatures until all clients upgraded.
- **Performance** – Benchmark PQC operations; scale security core horizontally if latency grows.
- **Key Management** – Update runbook with PQC key generation procedures.

## Rollout Plan

1. Staging deployment with feature flags for engine selection.
2. Canary release to 5% of traffic, monitor audit logs for verification failures.
3. Full rollout after two successful maintenance windows.
4. Rollback by switching engine to previous implementation (configuration only).
