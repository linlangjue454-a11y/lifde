# 李想 · AI 应用工程与产品实践

个人面试作品集。围绕多模态内容、检索评估、系统集成与 Agent 工程，展示项目问题、技术判断、实现路径、验证记录和复盘。

## 目录

- `lx/business/`：网站源码，React + TypeScript + Vite。
- `deploy/site/`：发布分支中的静态站点，由打包流程生成。此目录在源码分支中忽略。
- `deploy/nginx.conf.example`：Nginx 配置参考。
- `docs/PROJECTS.md`：公开项目索引与内容范围。
- `docs/DEPLOYMENT.md`：腾讯云 / 宝塔静态部署步骤。

## 本地开发

使用 Node.js 24（构建脚本使用 Node 原生 TypeScript 类型擦除）：

```sh
cd lx/business
npm ci
npm run dev
```

```sh
npm test
npm run lint
npm run build
npm run preview
```

构建输出为 `lx/business/dist/`。使用相对资源路径与 hash 路由，可部署在域名根目录或子目录。生产站点通过 HTTP(S) 访问。

## 发布

`main` 保存源码；`site` 分支保存构建完成的 `index.html`、资源与下载材料。服务器可只更新 `site` 分支，无需安装前端依赖。详见 [部署说明](docs/DEPLOYMENT.md)。

## 内容原则

- 不发布原始工作日报、内部代码、截图、账号、接口配置和业务数据。
- 把工作实践整理为个人理解和通用技术复盘；不冒充独立原创的完整产品。
- 区分实践与实现、原型与方案，单独说明验证范围和待验证部分。
- 基于 Pixelle-Video、WeKnora 的实践保留开源归属。
- 原站中的多源研究项目和业务 Agent 架构研究继续保留，按实际阶段展示。

内容更新日期：2026-12-10。
