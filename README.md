# 李想 · AI 应用工程与产品实践

个人面试作品集。以 AIPLM 产品生命周期管理为重点，围绕多模态内容、检索评估、系统集成与 Agent 工程，展示场景、输入输出、处理流程、技术判断和验证记录。12 个案例配有交互流程图、异常恢复说明与术语解释。

## 目录

- `lx/business/`：网站源码，React + TypeScript + Vite。
- `package.json` / `package-lock.json`：仓库根目录的 npm workspace 安装与构建入口。
- `edgeone.json`：EdgeOne Makers / Pages 的安装命令、构建命令、输出目录与 Node 版本。
- `dist/`：在仓库根目录构建后生成的静态站点，不提交到源码分支。
- `deploy/nginx.conf.example`：Nginx 配置参考。
- `docs/PROJECTS.md`：公开项目索引与内容范围。
- `docs/DEPLOYMENT.md`：腾讯云 / 宝塔静态部署步骤。
- `docs/TYPOGRAPHY.md`：与 AIPLM 一致的自托管 Inter / Noto Sans SC 字体及许可。

## 本地开发

使用 Node.js 22.18+；EdgeOne 配置固定为已验证的 Node.js 22.21.1。直接在仓库根目录操作：

```sh
npm ci
npm run dev
```

```sh
npm test
npm run lint
npm run build
npm run preview
```

构建输出为仓库根目录 `dist/`，同时保留前端项目原有 `lx/business/dist/`。使用相对资源路径与 hash 路由，可部署在域名根目录或子目录。生产站点通过 HTTP(S) 访问。

## 发布

`main` 保存源码；`site` 分支保存构建完成的 `index.html`、资源与下载材料。服务器可只更新 `site` 分支，无需安装前端依赖。详见 [部署说明](docs/DEPLOYMENT.md)。

EdgeOne 从 `main` 分支构建，根目录保留 `./`。仓库内的 `edgeone.json` 指定 `npm ci --include=dev` 安装、`npm run build` 构建以及 `dist` 输出；不要对 `site` 静态发布分支运行 npm 安装。

## 内容原则

- 不发布原始工作日报、内部代码、截图、账号、接口配置和业务数据。
- 把工作实践整理为个人理解和通用技术复盘；不冒充独立原创的完整产品。
- 区分实践与实现、原型与方案，单独说明验证范围和待验证部分。
- 基于 Pixelle-Video、WeKnora 的实践保留开源归属。
- 原站中的多源研究项目和业务 Agent 架构研究继续保留，按实际阶段展示。

内容更新日期：2026-12-10。
