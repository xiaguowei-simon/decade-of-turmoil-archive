# CLAUDE.md

## 唯一验收命令
```bash
bash scripts/check.sh
```

## 本仓隐性约束
- **GitHub Pages 子路径与路由**：`vite.config.ts` 通过 `VITE_BASE`（默认 `./`）控制静态资源路径，路由采用 `HashRouter`，禁止改用硬编码根路径 `/assets/` 或 `/manifest.webmanifest`。
- **历史数据真实性与引用完整**：每次改动 `src/data/*.ts` 后必须通过 `npm run verify:history`，禁止编造人物/数字/档案号/AI历史照片，严禁遗留占位文案。
- **纯前端离线持久化**：所有个人学习记录、收藏、笔记与用户自导入史料仅保存在本机 IndexedDB（含 LocalStorage 降级），不依赖任何后端服务器或付费 API。
- **视觉与移动原生底线**：遵循 `DESIGN.md`，三套阅读主题同步 `<meta name="theme-color">`，保留 `viewport-fit=cover` 与安全区适配。
