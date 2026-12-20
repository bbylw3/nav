# WebNav Hub

WebNav Hub 是一个静态网站导航页，收录 6 个分类共 198 个常用网站链接，提供分类导航、实时搜索和暗色/亮色主题切换。

**仓库地址**：https://github.com/bbylw3/nav

## 📂 分类与链接

| 分类 | 锚点 id | 链接数 |
|---|---|---|
| Ai搜索 | `ai-search` | 55 |
| 托管社交 | `social` | 24 |
| 实用工具 | `tools` | 95 |
| 科技资讯 | `tech-news` | 9 |
| 云存储 | `cloud-storage` | 7 |
| 电子邮箱 | `email` | 8 |
| **合计** | | **198** |

链接清单整理自参考页 [bbylw/p/index.html](https://github.com/bbylw/p/blob/main/index.html)。

## ✨ 功能特点

- **分类直达**：顶部粘性导航栏，点击平滑滚动到对应分类，并跟随滚动高亮当前分类
- **实时搜索**：搜索框按名称筛选链接卡片，自动隐藏没有匹配结果的分类
- **主题切换**：暗色/亮色主题一键切换，偏好保存在 `localStorage`
- **响应式布局**：适配桌面、平板和移动设备
- **卡片动效**：渐变主色、悬停动效和图标展示（Font Awesome）
- **易于扩展**：纯静态 HTML/CSS/JS，无需构建步骤

## 🗂️ 项目结构

```
nav/
├── index.html        # 页面主体：导航栏、6 个分类和 198 张链接卡片
├── css/style.css     # 样式、主题 CSS 变量、响应式规则
├── js/main.js        # 导航、搜索、主题切换、分类筛选、点击统计占位
├── assets/
│   ├── favicon.svg   # 站点图标
│   └── manifest.json # Web App Manifest
├── LICENSE           # MIT 许可证
└── README.md
```

## 🚀 本地运行

直接双击打开 `index.html` 即可，或起一个本地静态服务器（推荐）：

```bash
git clone https://github.com/bbylw3/nav.git
cd nav

# Python
python -m http.server 8000

# Node.js
npx http-server

# PHP
php -S localhost:8000
```

然后访问 `http://localhost:8000`。

## 📝 自定义指南

### 添加新的网站链接

在 `index.html` 对应分类的 `<section class="link-grid">` 中添加一张卡片：

```html
<div class="link-card">
  <a href="https://chatglm.cn/" target="_blank"></a>
  <i class="fa-solid fa-comment-dots"></i>
  <h3>智谱清言</h3>
</div>
```

替换 `href`、Font Awesome 图标类名和名称即可。

### 添加新的分类

1. 在 `index.html` 的 `<main>` 中加入分类标题（`id` 用作锚点）和链接网格：

   ```html
   <h2 class="category-title" id="category-id">分类名称</h2>
   <section class="link-grid">
     <!-- 在这里添加链接卡片 -->
   </section>
   ```

2. 在顶部导航栏中加一项：

   ```html
   <li><a href="#category-id">分类名称</a></li>
   ```

### 修改颜色主题

编辑 `css/style.css` 中 `:root` 的 CSS 变量：

```css
:root {
  --primary-color: #ff9000;   /* 主色调 */
  --primary-light: #ffb366;   /* 主色调亮色 */
  --primary-dark: #cc7300;    /* 主色调暗色 */
  --bg-color: #0d0d0d;        /* 页面背景 */
  --card-bg-color: #1a1a1a;   /* 卡片背景 */
  --text-color: #fff;         /* 正文颜色 */
  --border-radius: 12px;
  --card-radius: 16px;
  /* 其余变量见文件 */
}
```

亮色主题覆盖在 `body.light-theme` 下，暗色为默认主题。

## 🚀 部署

本项目是纯静态站点，无需构建命令，构建输出目录为仓库根目录 `.`，可部署到任意静态托管平台：

- **GitHub Pages**：仓库 Settings → Pages → Deploy from a branch → 选择 `main` 和 `/root`
- **Cloudflare Pages**：连接 Git 仓库，构建命令留空，输出目录填 `.`
- **Netlify**：New site from Git，Build command 留空，Publish directory 填 `.`
- **Vercel**：New Project，Framework Preset 选 Other，Build Command 留空，Output Directory 填 `.`

## 🤝 贡献

1. Fork 本仓库
2. 创建特性分支：`git checkout -b feature/AmazingFeature`
3. 提交更改：`git commit -m 'Add some AmazingFeature'`
4. 推送分支：`git push origin feature/AmazingFeature`
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证，详见 [LICENSE](LICENSE)。

## 📞 问题反馈

有链接失效、分类建议或其他问题，欢迎通过 [GitHub Issues](https://github.com/bbylw3/nav/issues) 反馈。
