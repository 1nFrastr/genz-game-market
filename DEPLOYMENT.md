# 🚀 GameVault 部署指南

## 本地开发环境

### 前提条件
- Node.js 18+ 
- pnpm (推荐) 或 npm/yarn

### 启动开发服务器
```bash
pnpm install
pnpm dev
```

访问: http://localhost:5173

## 生产构建

### 构建生产版本
```bash
pnpm build
```

构建产物位于 `dist/` 目录。

### 本地预览生产构建
```bash
pnpm preview
```

## 部署选项

### 1. Vercel（推荐）

**最简单的部署方式**

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

或者使用 Vercel 网站：
1. 访问 https://vercel.com
2. 连接你的 Git 仓库
3. Vercel 自动检测 Vite 项目并部署

**配置文件** (可选 - vercel.json)：
```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": "dist",
  "installCommand": "pnpm install"
}
```

### 2. Netlify

```bash
# 安装 Netlify CLI
npm i -g netlify-cli

# 部署
netlify deploy --prod
```

或使用 Netlify 网站拖放部署：
1. 运行 `pnpm build`
2. 访问 https://app.netlify.com/drop
3. 拖放 `dist/` 文件夹

**配置文件** (netlify.toml)：
```toml
[build]
  command = "pnpm build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 3. GitHub Pages

在 `package.json` 中添加：
```json
{
  "homepage": "https://your-username.github.io/genz-game-market"
}
```

创建 `.github/workflows/deploy.yml`：
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
          
      - name: Install dependencies
        run: pnpm install
        
      - name: Build
        run: pnpm build
        
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

### 4. Cloudflare Pages

```bash
# 安装 Wrangler CLI
npm i -g wrangler

# 登录
wrangler login

# 部署
wrangler pages deploy dist
```

### 5. 传统服务器 (Nginx/Apache)

**构建项目**：
```bash
pnpm build
```

**Nginx 配置**：
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/gamevault/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|svg|ico)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

**Apache 配置** (.htaccess)：
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### 6. Docker 部署

**Dockerfile**：
```dockerfile
# 构建阶段
FROM node:18-alpine AS build
WORKDIR /app

# 安装 pnpm
RUN npm install -g pnpm

# 复制依赖文件
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# 复制源代码
COPY . .
RUN pnpm build

# 运行阶段
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**docker-compose.yml**：
```yaml
version: '3.8'
services:
  gamevault:
    build: .
    ports:
      - "80:80"
    restart: unless-stopped
```

**部署命令**：
```bash
docker build -t gamevault .
docker run -d -p 80:80 gamevault
```

## 环境变量

如果需要配置环境变量，创建 `.env` 文件：

```env
VITE_API_URL=https://api.example.com
VITE_APP_NAME=GameVault
```

在代码中使用：
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

## 性能优化建议

### 1. 启用 Gzip/Brotli 压缩

**Nginx**：
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
```

### 2. 配置 CDN

将 `dist/assets/` 目录上传到 CDN 服务商（如 Cloudflare, AWS CloudFront）。

### 3. 图片优化

所有图片已使用 Unsplash 的优化 URL，支持自动格式转换和大小调整。

### 4. 缓存策略

- **HTML**: 不缓存或短期缓存（1小时）
- **JS/CSS**: 长期缓存（1年）+ 哈希文件名
- **图片**: 长期缓存（1年）

## 监控和分析

### Google Analytics

在 `index.html` 中添加：
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Sentry 错误监控

```bash
pnpm add @sentry/react
```

在 `main.tsx` 中配置：
```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [new Sentry.BrowserTracing()],
  tracesSampleRate: 1.0,
});
```

## 域名配置

### 自定义域名
1. 在部署平台（Vercel/Netlify）添加自定义域名
2. 在域名提供商添加 DNS 记录：
   - A 记录或 CNAME 记录指向部署平台
   - 等待 DNS 传播（最多 48 小时）

### SSL 证书
大多数现代部署平台（Vercel、Netlify）自动提供免费 SSL 证书。

## 持续集成/部署 (CI/CD)

项目已配置自动化部署，每次推送到 main 分支时自动构建和部署。

## 故障排查

### 构建失败
```bash
# 清除缓存
rm -rf node_modules dist
pnpm install
pnpm build
```

### 路由 404 错误
确保服务器配置了 SPA 路由重定向（见上方各平台配置）。

### 资源加载失败
检查 `vite.config.ts` 中的 `base` 配置是否正确。

## 部署检查清单

- [ ] 运行 `pnpm build` 无错误
- [ ] 运行 `pnpm preview` 本地预览正常
- [ ] 检查控制台无错误
- [ ] 测试所有功能（搜索、筛选、购物车、收藏）
- [ ] 测试响应式布局（移动端、平板、桌面）
- [ ] 配置自定义域名（可选）
- [ ] 配置 SSL 证书
- [ ] 添加分析工具（可选）
- [ ] 配置错误监控（可选）

---

选择最适合你的部署方式，享受 GameVault！🎮✨
