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

链接清单整理自参考页 [bbylw/p/index.html](https://github.com/bbylw/p/index.html)。

## ✨ 功能特点

- **分类直达**：粘性顶栏在宽屏用单行链接，在窄屏把全部分类排成三列网格，始终全部可见；点击分类滚动到对应区域，并跟随滚动高亮当前分类（`scroll-target-group` + `aria-current`）
- **实时搜索**：按名称筛选链接卡片，自动隐藏没有匹配结果的分类，高亮匹配文字（CSS Custom Highlight API），并通过 live region 播报结果数量
- **主题切换**：默认深色主题，可一键切换浅色；使用 `color-scheme` / `light-dark()`，选择保存在 `localStorage`
- **语义化卡片**：每张卡片是 `<article>`，标题内是唯一的原生链接并铺满整张卡片作为点击区域
- **响应式布局**：容器查询与 `clamp()` 流式缩放，适配桌面、平板和移动设备
- **易于扩展**：纯静态 HTML/CSS/JS，无需构建步骤

## 🧭 现代 Web 指南

本项目参考 [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) 的指南和 skills 做了全面优化，主要包括：

- **内容优先**：去掉人为的加载遮罩，页面内容直接渲染
- **语义化 HTML**：使用 `<header>`、`<nav>`、`<search>`、`<article>` 等原生元素
- **原生主题**：用 `color-scheme` 和 `light-dark()` 实现默认深色主题；内联脚本在首次绘制前应用已保存的选择，避免闪烁
- **现代 CSS 能力**：卡片使用容器查询和 `clamp()` 流式排版，导航高亮使用 `scroll-target-group` 和 `:target-current`，顶栏滚动自动隐藏使用 `scroll-state` 容器查询
- **搜索高亮**：使用 CSS Custom Highlight API，不可用时自动跳过
- **渐进增强**：新特性都有 JS 回退方案，例如滚动高亮、顶栏自动隐藏
- **可访问性**：可见焦点样式、足够的点击区域、增强对比度、缩减动效和强制颜色模式

可用官方扫描工具检查是否还有过时写法：

```bash
npx -y modern-web-guidance@latest legacy-scan . --json
```

当前扫描结果为 `totalFindings: 0`。

## 🗂️ 项目结构

```
nav/
├── index.html        # 页面主体：顶栏、搜索框、6 个分类和 198 张链接卡片
├── css/style.css     # 设计变量（light-dark）、布局、响应式和动效
├── js/main.js        # 响应式导航、主题切换、滚动高亮、实时搜索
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

在 `index.html` 对应分类的 `<div class="link-grid">` 中添加一张卡片：

```html
<article class="link-card">
  <i class="fa-solid fa-comment-dots" aria-hidden="true"></i>
  <h3><a class="card-link" href="https://chatglm.cn/" target="_blank" rel="noopener noreferrer"><span class="card-name">智谱清言</span></a></h3>
</article>
```

替换 `href`、Font Awesome 图标类名和名称即可。图标是装饰性的，保持 `aria-hidden="true"`。

### 添加新的分类

1. 在 `index.html` 的 `<main>` 中新增一个分类区块（`id` 用作锚点，标题 `id` 为锚点 id 加 `-title`）：

   ```html
   <section class="category" id="category-id" aria-labelledby="category-id-title" tabindex="-1">
     <h2 class="category-title" id="category-id-title">分类名称</h2>
     <div class="link-grid">
       <!-- 在这里添加链接卡片 -->
     </div>
   </section>
   ```

2. 在顶栏导航列表 `#site-menu` 中加一项：

   ```html
   <li><a href="#category-id">分类名称</a></li>
   ```

### 修改颜色主题

编辑 `css/style.css` 中 `:root` 的 `light-dark(浅色, 深色)` 变量，例如：

```css
:root {
  --primary: light-dark(#9a4f00, #ff9000);   /* 主色调 */
  --bg: light-dark(#f8f9fa, #0d0d0d);        /* 页面背景 */
  --surface: light-dark(#ffffff, #1a1a1a);   /* 卡片背景 */
  --text: light-dark(#1a1a1a, #ffffff);      /* 正文颜色 */
  --card-radius: 16px;
  /* 其余变量见文件 */
}
```

主题偏好保存在 `localStorage` 的 `color-scheme` 键中；没有保存值时默认使用深色主题。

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
