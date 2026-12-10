# 个人作品集前端

从本机原有 `lx/business` 项目重新组织内容与页面。全部公开项目集中在 `src/data/projects.ts`，首页、项目库、案例详情和下载概览使用同一份数据。

- 开发：`npm ci && npm run dev`
- 内容检查：`npm test`
- 类型检查：`npm run lint`
- 生产构建：`npm run build`
- 预览构建：`npm run preview`

构建前自动导出 `public/project-notes.md`。部署时使用 `dist` 的全部内容，切勿只上传 `index.html`。网站不需要后端、环境变量、API 密钥或外部字体服务。

页面采用 hash 路由，例如 `/#projects`、`/#case/pixelle-studio`。分享或刷新案例链接无需额外服务端重写。
