# DESIGN.md — 《十年风云——文化大革命历史研究档案馆》视觉与交互规范

## 1. 美学定位（Aesthetic Direction）
采用 **Paper & Ink Editorial（温润纸感人文档案馆）** 与 **Museum Archival Workbench（博物馆研究工作台）** 融合风格。
核心气质：**庄重、克制、可长时间深读、高史料信噪比**，拒绝政治宣传视觉、拒绝廉价渐变、拒绝后台管理白卡片堆砌、拒绝将历史创伤娱乐化。

## 2. 色彩系统（Color Tokens）
三种阅读模式严格分离，彩色像素占比控制在 6% 以内：

| Token | 纸本浅色模式（Archival Paper） | 暗室深色模式（Archival Vault） | 夜间暖灯模式（Night Lamp） | 用途 |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F6F2E9` | `#111214` | `#1A1713` | 页面主画布（宣纸米白 / 中性石墨 / 暖褐夜读） |
| `--bg-surface` | `#FCFBF7` | `#191B1F` | `#231F19` | 内容承载体、抽屉、浮层基底 |
| `--bg-subtle` | `#EFECE2` | `#22252A` | `#2B261E` | 引用块、目录底衬、表格表头、统计口径框 |
| `--ink-primary` | `#1C1E22` | `#EDE9E0` | `#E5DAC7` | 正文、主标题（保证 AA/AAA 对比度） |
| `--ink-secondary` | `#57544D` | `#A5A096` | `#B0A390` | 摘要、日期、机构出处 |
| `--ink-muted` | `#7A756B` | `#7C7870` | `#877B69` | 辅助说明、标注、索引号 |
| `--accent-ink` | `#1D3552` | `#7FA1C9` | `#8DA7C4` | 深墨蓝：主结构导航、链接、激活态、进度条 |
| `--accent-seal` | `#8C2D2D` | `#C96A63` | `#C97067` | 低饱和暗红：印章标记、史料警示、关键节点、争议标记 |
| `--border-hairline` | `rgba(28,30,34,0.10)` | `rgba(237,233,224,0.10)` | `rgba(229,218,199,0.11)` | 0.5px–1px 博物馆发丝分隔线 |

## 3. 排版与阅读系统（Typography）
- **标题字体**：`"Noto Serif SC", "Source Han Serif SC", "Songti SC", Georgia, serif`，`letter-spacing: -0.02em`，`text-wrap: balance`。
- **正文字体**：`-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`，长文默认 `16px`，支持四档调节（`14px / 16px / 18px / 20px`），行高 `1.82`。
- **等宽数字**：所有年份、日期、档案编号、统计数字均开启 `font-variant-numeric: tabular-nums`。
- **中文标点与细节**：省略号使用 `…`，破折号使用 `——`，年代区间使用 `1966—1976`。

## 4. 空间结构与反 AI 模板红线
- **禁止卡片套卡片**：用留白、字重、左竖线（3px 墨蓝/暗红导轨）和 `0.5px` 发丝线建立层级。
- **毛玻璃双层模型**：`backdrop-filter: blur(20px) saturate(160%)` **仅用于**移动端底部悬浮导航栏、顶栏阅读工具条和抽屉遮罩，严禁贴在内容卡片上。
- **无 Emoji 图标**：全站统一使用 `lucide-react` 1.75px 线性矢量图标。
- **无大写宽字距 Mono 眉标**：分类说明采用自然中文或句首大写英文。
- **Signature Element（首屏专属主角）**：首页「1966—1976 十年历史刻度卷轴」（Archival Decade Chronometer），支持按年份直接拨动查看当年核心转折点并直达时间线与深度专题。

## 5. 移动端原生体验工艺
- `viewport-fit=cover` + `env(safe-area-inset-top/bottom)` 完整适配 iPhone 刘海、Dynamic Island 与底部 Home Indicator。
- `100dvh` 驱动应用外壳，输入框 `font-size: 16px` 根治 iOS 聚焦放大。
- 所有 `:hover` 严格隔离于 `@media (hover: hover) and (pointer: fine)`。
- 所有可交互控件具备 `:active { transform: scale(0.97) }` 即时按压反馈（`140ms cubic-bezier(0.23, 1, 0.32, 1)`），触控热区 ≥ `44×44px`。
- 尊重 `prefers-reduced-motion: reduce`。
