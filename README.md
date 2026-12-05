# 习耀月 · 个人作品集

这是一个无需构建工具的模块化静态作品集页面。

## 内容更新

所有可变内容集中在 [app.js](app.js) 的 `portfolioData` 对象中：

- `projects`：作品标题、分类、图片和替代文本
- `experience`：工作时间、职位和地点
- `journal`：文章日期、标题和链接入口

页面结构和视觉样式分别位于 [index.html](index.html) 与 [styles.css](styles.css)，通常不需要为了更新内容而修改。

## 本地预览

直接在浏览器打开 [index.html](index.html) 即可预览。也可以在项目目录运行：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。项目图片使用 Unsplash 外链，正式部署时可替换为自己的 CDN 或本地资源。