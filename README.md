# 《十年风云——文化大革命历史研究档案馆》
**Decade of Turmoil – Cultural Revolution Archive**

一座面向历史爱好者、普通学习者与历史研究者的**纯前端离线数字历史博物馆、史料档案馆与研究工作台 PWA**。

---

## 一、项目介绍与治史原则

本项目并非浅层历史百科、政治宣传站或猎奇站点，而是严格恪守学术规范的历史学习研究平台：

- **可核查史料为基础**：不编造人物、数字、档案号、页码与虚构历史对话。
- **区分证据层级**：明确标识官方公文、严肃学术专著、官修地方志、当事人回忆录与当时报刊。
- **多维平衡与事实底线**：不回避政治迫害、集体暴力与文化浩劫，同时客观考察经济、医疗、科技与外交的实际变迁；绝不以个别建设成就掩盖社会灾难。
- **尊重受害者与影像伦理**：绝不使用血腥猎奇图片，亦绝不以 AI 生成图片冒充真实历史照片；所有人口与受难数字均标明数据来源、统计范围、口径、可信度及不同估计。

---

## 二、核心功能模块（全 19 大模块）

1. **历史背景与起源（1949—1966）**：20 个系统前史专题（含背景、深因、导火索、各方立场、争议与延伸阅读）。
2. **1966—1976 完整交互式时间线**：111 项编年事件（105 项覆盖 1966—1976 全部十年 + 6 项 1977—1981 转折锚点），支持年份、地区、人物、事件类型与关键词交叉筛选。
3. **历史人物数据库**：84 位重要人物完整档案（生卒年、文革前后经历、带时间坐标的人物关系、受迫害经历、后续命运与多维评价）。
4. **重大事件深度研究**：30 篇多章节长篇研究专题，配备阅读进度条、章节目录、字号调节、纸本/深色/夜间暖灯三模式、收藏、笔记、返回顶部与上下篇导航。
5. **全国历史事件地图**：纯离线交互式全国 31 省区市地理方格地图与地方历史详档。
6. **政治迫害与历史案件档案库**：覆盖 15 类案件，所有统计数据均附来源与口径透明度说明表。
7. **普通人的生活史**：16 类社会群体档案、18 项日常生活专题及明确标注“历史场景重构”的十年生活史阅读模式。
8. **经济与工业发展**：国家统计局可比历史序列交互图表（1952—1980，逐年覆盖 1966—1976）与 11 项分领域深度分析。
9. **文化、艺术与教育**：18 个专题（样板戏、电影、宣传画、文物毁损与保护、高考中断与 1977 恢复高考、赤脚医生等）。
10. **军队与外交专题**：7 项军队专题 + 10 项外交专题 + 14 节点外交转折时间线。
11. **原始史料档案馆**：105 条可核查原始文献与权威书目，支持用户将合法拥有的本地 `.txt`/`.md` 资料导入本机离线管理。
12. **国内外研究观点对照**：对比官方评价、大陆学术、港台研究、欧美学界、当事人回忆与地方史六类视角，区分事实争议与解释争议。
13. **历史概念词典**：156 个词条，明确标示“历史政治标签”并作语境辨析。
14. **历史关系图谱**：可缩放、拖拽、按年份切片及按“明确事实/研究推断”筛选的交互关系网络。
15. **历史影像与图片档案**：22 组真实历史影像的博物馆文字著录与版权出处索引。
16. **十阶段系统化学习路线**：10 阶段渐进学习路径、进度打卡与阶段研读笔记。
17. **1976 年后历史影响与反思**：11 个后续历史节点 + 13 个领域“直接影响/间接影响/争议解释”剖析。
18. **全站中文全文搜索**：毫秒级离线跨库检索，支持关键词高亮、分类筛选与搜索历史。
19. **个人研究工作台**：基于 IndexedDB 本地存储，支持收藏目录、笔记标签、两事件并列对照、Markdown/书目/JSON 导出与备份恢复。

---

## 三、技术架构与目录结构

- **框架**：React 19 + TypeScript 5 + Vite 6 + React Router 7（`HashRouter` 保障 GitHub Pages 子路径刷新零 404 与离线路由畅通）
- **持久化**：IndexedDB（含 LocalStorage 自动降级备份）
- **离线能力**：自定义版本化 Service Worker（`public/sw.js`）+ Web App Manifest（`public/manifest.webmanifest`）
- **无后端、无付费 API、无需登录注册**

```text
decade-of-turmoil-archive/
├── public/
│   ├── icons/                   # PWA 应用图标 (SVG / 192px PNG / 512px PNG)
│   ├── manifest.webmanifest     # Web App Manifest
│   ├── sw.js                    # Service Worker 离线缓存与版本更新
│   └── 404.html                 # GitHub Pages 静态回退页
├── scripts/
│   ├── check.sh                 # 唯一确定性自动验收质检机入口
│   ├── verify-history.mjs       # 12 类历史数据真实性与引用完整性校验脚本
│   └── generate-icons.mjs       # 纯 Node PNG 图标生成脚本
├── src/
│   ├── components/              # Layout（双端导航/毛玻璃底栏）与 ReadingChrome（长文精读工具）
│   ├── context/                 # ArchiveContext 全局本地状态、PWA 安装与 SW 更新
│   ├── data/                    # 全部结构化历史数据集（按模块解耦分文件）
│   ├── pages/                   # 全 19 大业务模块页面
│   ├── store/                   # IndexedDB 持久化与 JSON 导入导出层
│   ├── styles/                  # Paper & Ink 博物馆设计系统（纸本/深色/夜间三模式）
│   └── utils/                   # 全站中文全文检索引擎
├── tests/acceptance/            # 生产产物、子路径资源与 PWA 验收烟雾测试
├── DESIGN.md                    # 视觉与移动原生交互规范
└── vite.config.ts               # 支持 VITE_BASE 子路径构建
```

---

## 四、本地运行与 Windows 启动命令

### 前置环境
- Node.js >= 20（推荐 22+）
- npm >= 10

### Windows PowerShell 启动命令
```powershell
cd C:\Users\1\.gemini\antigravity\scratch\decade-of-turmoil-archive
npm install
npm run dev
```
打开浏览器访问控制台显示的地址（默认 `http://localhost:5173`）。

### 类型检查、历史校验与生产构建
```powershell
# TypeScript 严格类型检查
npm run typecheck

# 运行 12 项历史数据真实性与引用完整性校验
npm run verify:history

# 生产构建（默认相对路径 ./，兼容任意子路径）
npm run build

# 本地预览生产构建
npm run preview
```

---

## 五、GitHub Pages 部署方式

本项目默认面向 **GitHub Pages** 部署，已通过 `vite.config.ts` 的 `VITE_BASE` 与 `HashRouter` 完整处理子路径、静态资源路径与页面刷新问题。

### 方式一：GitHub Actions 自动部署（推荐）
1. 在 GitHub 账号下新建仓库（如 `decade-of-turmoil-archive`）。
2. 将本项目推送至 `main` 分支：
   ```powershell
   git init -b main
   git add .
   git commit -m "feat: initial release of Decade of Turmoil Archive PWA"
   git remote add origin https://github.com/xiaguowei-simon/decade-of-turmoil-archive.git
   git push -u origin main
   ```
3. 在仓库 `Settings -> Pages -> Build and deployment` 中，将 `Source` 设为 **GitHub Actions**，或使用以下命令指定子路径打包后发布至 `gh-pages` 分支：
   ```powershell
   $env:VITE_BASE="/decade-of-turmoil-archive/"
   npm run build
   ```
4. 部署完成后即可在电脑与手机浏览器访问：`https://xiaguowei-simon.github.io/decade-of-turmoil-archive/`。

---

## 六、PWA 安装方式（支持离线阅读）

- **iPhone / iPad（Safari）**：打开站点 → 点击底部「分享」按钮 → 选择「添加到主屏幕」→ 自动适配刘海、Dynamic Island 与底部安全区。
- **Android（Chrome / Edge）**：打开站点 → 点击地址栏右侧或导航栏内的「安装」按钮（或菜单中的「添加到主屏幕」）。
- **Windows / macOS（Chrome / Edge）**：打开站点 → 点击地址栏右侧「安装应用」图标，即可像独立桌面软件一样离线运行。

---

## 七、后续持续扩充历史资料指南

所有历史数据均以类型安全的模块化文件存放在 `src/data/` 中，增补后运行 `npm run verify:history` 即可自动验证全部交叉引用：

- **增加历史文章（深度专题）**：编辑 `src/data/topicsPart2.ts`，按 `ResearchTopic` 接口新增 `top-31` 及多章节内容，并填写已存在的 `sourceIds`、`relatedPersonIds`、`relatedEventIds`。
- **增加历史人物**：编辑 `src/data/peopleExtended.ts`，新增 `per-085`（核实生卒年与来源 ID）。
- **增加历史事件**：编辑 `src/data/events.ts`（或按年份归入 `events1966_1969.ts` / `events1970_1981.ts`），新增 `evt-112` 并绑定有效 `regionId` 与 `sourceIds`。
- **增加参考资料**：编辑 `src/data/sources.ts`，新增 `src-106`，填全作者/机构、形成时间、原始出处、出版信息、版权状态与可信度说明。
- **更新离线缓存**：修改内容并准备发版时，递增 `public/sw.js` 第一行的 `CACHE_VERSION`（如 `decade-archive-v1.0.1`），用户下次联网访问时顶部将自动出现「更新缓存」提示条。
- **备份与恢复个人笔记**：打开应用内「个人研究工作台」→「导出报告与数据备份」→ 点击「导出完整 JSON 数据备份」保存至本地硬盘/网盘；在新设备点击「从 JSON 备份文件恢复」即可完整还原。
