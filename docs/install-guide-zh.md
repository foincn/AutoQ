# 安装与环境准备手册

本文档为 AutoQ “等保三级·应用合规缺省”框架的安装与环境准备指南，涵盖前端、Serverless 应用层与 Go 安全核心服务的依赖安装、开发运行、常见问题及验收要点。请在执行前阅读 `docs/architecture.md` 与 `docs/security-model.md` 以了解系统职责边界。

## 1. 环境要求

| 模块 | 语言/运行时 | 最低版本 | 备注 |
| ---- | ----------- | -------- | ---- |
| 前端 (`frontend/`) | Node.js + npm | Node.js 18.x，npm 9.x | 推荐使用 pnpm/yarn 时请自行调整命令 |
| Serverless (`serverless/`) | Node.js + npm | Node.js 18.x，npm 9.x | 需支持 ES2022 与 TypeScript 5.x |
| 安全核心 (`security-core/`) | Go | Go 1.21 | 启用 CGO 时需本地编译工具链 |
| 数据库 | PostgreSQL | 14+ | 用于策略、用户、审计数据 |
| 对象存储 | 任意 S3 兼容服务 | - | 用于审计证据、上传文件（支持 WORM） |

> **提示**：若需启用 mTLS，请准备受信任的根证书、服务端证书与客户端证书。

## 2. 基础依赖安装

### 2.1 克隆仓库

```bash
git clone <your-fork-url>
cd AutoQ
```

### 2.2 前端依赖

```bash
cd frontend
npm install
npm run build   # 可选，用于验证编译
```

### 2.3 Serverless 应用层依赖

```bash
cd serverless
npm install
npm run lint    # 可选，确保参数白名单与类型约束
```

### 2.4 Go 安全核心依赖

```bash
cd security-core
go mod tidy
go test ./...   # 验证策略评估等核心逻辑
```

## 3. 本地开发与运行

### 3.1 启动安全核心服务

```bash
cd security-core
go run ./cmd/security-core --config ./configs/dev.yaml
```

- 默认监听 `:8443`（可在配置文件中修改）。
- 支持通过 Viper 读取环境变量，如 `SECURITY_CORE_ENGINE=aes`。
- 若启用 mTLS，请在配置中指定 `tls.ca`, `tls.cert`, `tls.key`。

### 3.2 运行 Serverless 函数（示例）

使用任意 Serverless 框架或本地模拟器（如 Vercel CLI、Netlify CLI、Serverless Framework）运行。以 Vercel CLI 为例：

```bash
cd serverless
npx vercel dev
```

确保以下环境变量已设置：

- `SECURITY_CORE_BASE_URL`：Go 安全核心地址（HTTPS）。
- `SECURITY_CORE_CLIENT_CERT` / `SECURITY_CORE_CLIENT_KEY`：客户端证书与私钥路径（启用 mTLS 时）。
- `DATABASE_URL`：PostgreSQL 连接串。
- `AUDIT_EXPORT_BUCKET`：对象存储桶名称。

### 3.3 启动前端

```bash
cd frontend
npm run dev
```

在 `.env.local` 中配置：

- `NEXT_PUBLIC_API_BASE_URL`：指向 Serverless API 网关。
- `NEXT_PUBLIC_AUDIT_TRACK_ENDPOINT`：审计埋点地址（默认 `/audit/track`）。

## 4. SDK 生成

项目提供脚本 `scripts/gen-sdk.ts`，从 `serverless/openapi.yaml` 生成多端 SDK：

```bash
cd scripts
node gen-sdk.ts --target ts --output ../frontend/src/sdk
node gen-sdk.ts --target miniapp --output ../packages/miniprogram-sdk
node gen-sdk.ts --target rn --output ../packages/react-native-sdk
```

根据实际需求调整输出路径。生成后请检查版本控制状态，避免将大体积临时产物提交至主干。

## 5. 数据库与种子数据

1. 创建数据库与基本表结构，可参考 `docs/security-model.md` 中的数据模型；
2. 初始化最小权限策略：
   ```sql
   INSERT INTO roles (name, desc) VALUES ('viewer', '默认查看角色');
   INSERT INTO policies (subject, resource, action, effect) VALUES
   ('role:viewer', 'resource:*', 'read', 'allow');
   ```
3. 为测试账号设置临时密码，首次登录需强制绑定 TOTP。

## 6. 常见问题排查

| 场景 | 可能原因 | 解决方案 |
| ---- | -------- | -------- |
| Serverless 无法连接安全核心 | mTLS 证书缺失或地址错误 | 检查证书路径、更新 `SECURITY_CORE_BASE_URL` |
| 登录返回 `AUTH_INVALID_CREDENTIALS` | 密码或 TOTP 错误 | 确认 TOTP 时间同步，必要时重置密码 |
| 上传失败返回 `UPLOAD_MIME_FORBIDDEN` | 文件类型不在白名单 | 更新策略或调整前端 MIME 校验 |
| 审计导出为空 | PostgreSQL 查询范围无数据 | 调整 `days` 参数或确认审计写入是否成功 |

## 7. 验收清单

- [ ] 前端、Serverless、Go 安全核心依赖安装完成，能在本地运行。
- [ ] `go test ./...`、Serverless Lint 与前端构建均通过。
- [ ] mTLS 配置验证完成，证书链受信任。
- [ ] 初始策略与角色创建完毕，新用户默认最小权限。
- [ ] 审计埋点与导出脚本验证通过，证据包包含签名与策略快照。

## 8. 后续步骤

- 参考 `docs/runbook.md` 完成密钥轮换、证据打包演练；
- 按照 `docs/pqc-roadmap.md` 制定国密/抗量子算法替换计划；
- 将验收清单纳入 CI/CD 审核流程，确保持续合规。

