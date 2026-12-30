# REVIEW.md

## 致命故障标准（必须阻断合并）
1. 破坏 GitHub Pages 子路径静态资源加载或 PWA `manifest.webmanifest` / `sw.js` 离线缓存。
2. 编造历史人物、日期、档案编号、虚假文献链接，或将 AI 生成图片冒充真实历史照片。
3. 引入未经核实且未标明来源口径的受难人数统计，或出现空白占位页（“后续补充”“敬请期待”等）。
4. IndexedDB/LocalStorage 读写异常导致个人笔记、收藏或备份恢复丢失数据。
5. 移动端视口（390×844）出现横向滚动溢出或底部导航遮挡核心操作按钮。

## 审查纪律
- 每条评审意见必须给出 `file:line` 精确证据。
- 跳过已由 `bash scripts/check.sh`（TypeScript、`verify:history`、JSON 校验、构建与烟雾测试）自动覆盖的机械项。
- 风格类 Nit 评论每次审查最多 5 条。
