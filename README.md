# AutoQ 合规缺省框架

AutoQ 项目致力于打造一套“等保三级·应用合规缺省”框架，为前端、Serverless 应用层与 Go 安全核心提供统一的安全基线。开发者可以在此基础上快速构建业务功能，同时默认满足身份鉴别、访问控制、安全审计、输入/上传防护等关键要求，并为国密与抗量子算法演进预留扩展点。

## 关键特性

- **契约驱动开发**：以 `serverless/openapi.yaml` 为单一事实来源，定义认证、策略、上传、审计等 API 契约，并通过脚本生成多端 SDK。
- **分层安全架构**：前端侧提供登录、MFA、权限守卫与安全上传组件；Serverless 层实现参数白名单、速率限制及统一错误码；Go 安全核心负责认证签发、策略评估、加解密与审计签名。
- **算法可插拔**：安全核心通过 Engine 接口解耦加密实现，默认提供 AES/RS256，预留 SM 系列与 Kyber/Dilithium 等抗量子算法接入。
- **审计与取证**：内置操作埋点、审计导出与证据打包脚本，支持合规取证及验收清单输出。

## 仓库结构

```
.
├── frontend/                # Next.js/Vue 前端实现（权限守卫、上传控件、审计埋点等）
├── serverless/              # Node.js/TypeScript Serverless 函数与 OpenAPI 契约
├── security-core/           # Go 安全核心（认证、策略、加解密、审计）
├── docs/                    # 架构、安全模型、PQC 路线图等文档
├── scripts/                 # SDK 生成、证据打包等辅助脚本
└── README.md                # 中文项目概览（本文档）
```

## 快速开始

1. **安装依赖**
   - 前端：进入 `frontend/` 执行 `npm install`。
   - Serverless：进入 `serverless/` 执行 `npm install`。
   - Go 安全核心：进入 `security-core/` 执行 `go mod tidy`。

2. **生成 SDK（可选）**
   ```bash
   cd scripts
   node gen-sdk.ts
   ```

3. **运行核心服务（示例）**
   ```bash
   cd security-core
   go run ./cmd/security-core
   ```

4. **执行单元测试**
   ```bash
   cd security-core
   go test ./...
   ```

## 文档与指南

- 详细的安全模型与架构说明见 `docs/` 目录。
- 安装部署、环境要求及常见问题详见《安装与环境准备手册》（`docs/install-guide-zh.md`）。
- PQC 演进、审计取证等专项指南可参考 `docs/pqc-roadmap.md`、`docs/runbook.md` 等文件。

## 参与贡献

欢迎提交 Issue 与 Pull Request，以便完善“合规缺省”框架。提交前请确保：

1. 代码通过相关单元测试；
2. 更新必要的文档与验收清单；
3. 遵循统一错误码、字段脱敏与最小权限等核心原则。

