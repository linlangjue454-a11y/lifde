# 腾讯云 / 宝塔更新网站

本网站是纯静态前端。部署目标是构建后的 `index.html`、`assets/`、`favicon.svg` 和 `project-notes.md`，不需要 Python、PHP 或模型 API。

## 方式一：上传已经构建的发布包

1. 在宝塔中打开原网站的“网站目录”，确认当前实际指向的目录。
2. 先备份当前站点文件。将本次静态发布 ZIP 解压到一个新目录检查，确认根层有 `index.html` 和 `assets/`。
3. 将解压后的全部内容放到网站目录；`index.html` 与 `assets/` 必须属于同一版本。压缩包中没有额外的 `dist` 层。
4. 保留现有 HTTPS、域名、备案信息与服务器配置。若原站页面包含网站备案入口，请在新站底部恢复服务器实际使用的备案信息后发布。
5. 访问首页、项目案例、工程方法与关于我；直接访问 `/#case/pixelle-studio` 并刷新，确认内容与资源均正常。
6. 点击“下载项目概览”验证文件。若配置了 CDN，刷新 HTML 缓存。JavaScript 与 CSS 使用带哈希的文件名。

上传静态资源通常不需要重启 Nginx。修改 Nginx 配置时，先运行 `nginx -t`，通过后再重新加载。

## 方式二：服务器从 GitHub 拉取发布分支

第一次部署到**新的目录**（不要在现有非空网站目录直接执行 clone）：

```sh
git clone --branch site --single-branch https://github.com/linlangjue454-a11y/lifde.git /www/wwwroot/lixiang-portfolio
```

在宝塔中将该站点的运行目录设置为这个目录。Nginx 应拒绝访问 `.git` 等隐藏文件，配置参考 `deploy/nginx.conf.example`（在 `main` 源码分支）。

后续更新：

```sh
cd /www/wwwroot/lixiang-portfolio
git pull --ff-only origin site
```

如果 Git 提示本地修改冲突，先核对修改内容，不使用强制重置覆盖服务器改动。对公网静态站点，不把整个源码目录作为可访问根目录。

## 方式三：在服务器构建源码

```sh
git clone https://github.com/linlangjue454-a11y/lifde.git /opt/lixiang-portfolio
cd /opt/lixiang-portfolio/lx/business
npm ci
npm test
npm run build
```

将网站根目录指向 `/opt/lixiang-portfolio/lx/business/dist`，或将 `dist` 内全部内容复制到已备份的网站目录。后续执行 `git pull --ff-only origin main` 再构建。构建验证环境为 Node.js 24；不要使用开发服务 `npm run dev` 作为公网生产服务。

## 子目录与缓存

资源路径为相对路径，路由为 hash。域名根目录和 `/portfolio/` 这样的子目录均可部署，子目录地址保留结尾斜杠。不需要 history 路由的 SPA 兜底配置。

建议 HTML 使用 `Cache-Control: no-cache`，`assets/` 内带哈希的文件可使用较长缓存。更新时先上传新资源，再切换 HTML，避免旧 HTML 指向缺失资源。

## 回滚

使用上传方式时恢复上次完整静态备份，HTML 与资源一起恢复；使用 Git 方式时保留当前提交号，先在独立目录检出目标版本并验证，再切换网站目录。不要把未检查的代码或目录递归删除作为回滚步骤。

本次仅更新 GitHub 和本地发布材料。服务器网站目录、域名、证书、CDN 与备案信息需要由站点所有者核对后应用。
