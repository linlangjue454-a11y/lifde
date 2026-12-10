# 个人作品集前端

从本机原有 `lx/business` 项目重新组织内容与页面。全部公开项目集中在 `src/data/projects.ts`，首页、项目库、案例详情和下载概览使用同一份数据。

- 在仓库根目录安装：`npm ci`
- 开发：根目录或本目录执行 `npm run dev`
- 内容检查：`npm test`
- 类型检查：`npm run lint`
- 生产构建：`npm run build`
- 预览构建：`npm run preview`

根目录执行 `npm run build` 会构建本工作区，再将完整产物复制到仓库根目录的 `dist/`，供 EdgeOne 读取。使用 Node.js 22.18+（已验证 22.21.1）。依赖由根目录的 workspace 与唯一锁文件管理。

构建前自动导出 `public/project-notes.md`。部署时使用 `dist` 的全部内容，切勿只上传 `index.html`。网站不需要后端、环境变量、API 密钥或外部字体服务。字体采用与 AIPLM 一致的 Inter + Noto Sans SC，字体文件与许可随静态资源发布。

页面采用 hash 路由，例如 `/#projects`、`/#case/pixelle-studio`。分享或刷新案例链接无需额外服务端重写。
