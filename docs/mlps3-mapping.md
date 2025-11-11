# MLPS Level 3 Mapping (Application Layer)

| Control Domain | Requirement | Implementation Evidence |
| --- | --- | --- |
| 身份鉴别 | 强认证、口令复杂度、动态口令 | Security core issues Argon2 hashed credentials and TOTP MFA (`serverless/openapi.yaml`, `security-core/internal/auth`). |
| 访问控制 | RBAC+ABAC、最小权限 | Policy handlers and `<Can />` component enforce default viewer role with ABAC conditions (`frontend/src/components/Can.tsx`, `serverless/functions/policy`). |
| 安全审计 | 审计记录、防篡改 | Audit APIs and evidence pack scripts ensure signed, queryable logs (`serverless/functions/audit`, `scripts/pack-evidence.sh`). |
| 入侵防范 | 输入校验、上传限制 | Zod schemas and upload SHA-256 validation (`serverless/functions/common/http.ts`, `serverless/functions/upload/handler.ts`). |
| 数据保护 | 脱敏、存储加密 | `/me` masks phone numbers; crypto engine provides encryption/signature interfaces (`frontend/src/types/auth.ts`, `security-core/pkg/engine`). |
