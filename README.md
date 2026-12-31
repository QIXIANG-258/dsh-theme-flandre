<div align="center">

<img src="https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/icon-256.png" width="96" height="96" alt="dsh-theme-flandre icon" />

# dsh-theme-flandre

**芙兰朵露 · 红魔馆（Flandre Scarlet）个人主题插件**

面向 `@deepseek-ai/dsh` 标准 `dsh.client` 架构打造，同时兼容 Web 与 Desktop 端。

[![npm version](https://img.shields.io/npm/v/dsh-theme-flandre?color=B8293D&label=npm)](https://www.npmjs.com/package/dsh-theme-flandre)
[![GitHub Release](https://img.shields.io/github/v/release/QIXIANG-258/dsh-theme-flandre?color=D8B680&label=release&labelColor=2A151B)](https://github.com/QIXIANG-258/dsh-theme-flandre/releases/latest)
[![DSH Compatibility](https://img.shields.io/badge/DSH-0.2.2--rc.5%2B%20%7C%200.3.x%20%7C%200.4.0--rc.1-D8B680?labelColor=2A151B)](https://github.com/QIXIANG-258/dsh-theme-flandre)
[![Scroll Performance](https://img.shields.io/badge/Scroll-226--235%20FPS%20%7C%200%20LT-52B788?labelColor=1B1316)](#5-性能加固架构零空闲开销--零滚动长任务)
[![License: MIT](https://img.shields.io/badge/License-MIT-6FA9D8?labelColor=1B1316)](./LICENSE)

[快速安装](#快速安装与接入) · [立绘与线稿画廊](#封面立绘与启动线稿画廊明暗双生联动) · [视觉特性](#核心特性) · [性能实测](#5-性能加固架构零空闲开销--零滚动长任务) · [更新日志](./CHANGELOG.md)

</div>

![暗色首页 · 夜色甜点书屋（v0.5.0 · 一镜一主角减法美学 × 纯线条红魔馆纹章 × 1080p 动态与雨夜涟漪）](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/hero-dark.jpg)

| 浅色首页 · 午后甜点书屋 × 一镜一主角 × 暖阳秋叶 Canvas（`v0.5.0`） | 实时调音抽屉（`v0.5.0` · 纯线条纹章 × 三分页 × 一键氛围预设） |
| :---: | :---: |
| ![浅色首页](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/hero-light.jpg) | ![实时调音抽屉](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/tuner-dark.jpg) |

| 暗色启动屏 · 香槟烫金线稿 × 旋转红魔馆时计（`v0.4.5`） | 浅色启动屏 · 温润宣纸绯褐墨线 × 实时进度同步（`v0.4.5`） |
| :---: | :---: |
| ![暗色启动加载屏](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/boot-dark.jpg) | ![浅色启动加载屏](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/boot-light.jpg) |

| 暗色对话态 · 无框淡雾行内代码 × 离线 Google Fonts × 动态血月雾湖 | 浅色对话态 · 90% 暖金羊皮纸 × Shiki 七彩高亮 × B+C 统计胶囊 |
| :---: | :---: |
| ![暗色对话态](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/chat-dark.jpg) | ![浅色对话态](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/chat-light.jpg) |

---

## 封面立绘与启动线稿画廊（明暗双生联动）

四套首页封面均内置 **1080p 柔光 RIFE 30fps 无缝循环动态版 + 2K 原画静态版**（卡片内一键切换），并与专属实时 Canvas 氛围层联动；切明暗主题自动切换同机位双生景致：

| 暗色默认 · 夜色甜点书屋（雨夜打伞 + `midnight-rain` 雨丝涟漪） | 浅色默认 · 午后甜点书屋（暖阳街景 + 秋日枫叶飘落） |
| :---: | :---: |
| ![夜色甜点书屋](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/lib/assets/hero-dark-patisserie.webp) | ![午后甜点书屋](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/lib/assets/hero-light-patisserie.webp) |

| 暗色圣殿 · CRYMACHINA 蓝夜圣殿（绯夜玫瑰 + 棱镜浮尘） | 浅色回廊 · 晨光回廊（白玫瑰露台 + 柔和体积晨光） |
| :---: | :---: |
| ![CRYMACHINA 蓝夜圣殿](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/lib/assets/hero-dark-crymachina.webp) | ![晨光回廊](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/lib/assets/hero-light-colonnade.webp) |

| 启动加载屏原画线稿 · 16:9 荷兰角芙兰朵露（`M4` 洁净浅笑 · 4K 精修） | 原生设置中心（`v0.5.0` · 四分页 × 纯线条侧栏图标 × 宝石棱面滑块） |
| :---: | :---: |
| ![芙兰朵露 M4 启动线稿](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/boot-lineart-m4.jpg) | ![原生设置中心](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/settings-dark.jpg) |

| 红魔馆魔导账本 · 暗色态（`v0.5.1` · 独立设置项 × 全项目分模型 Token 统计 × 绯金魔力谱） | 红魔馆魔导账本 · 浅色羊皮纸态（`v0.5.1` · SQLite/JSONL 双引擎只读聚合 × 按项目下钻） |
| :---: | :---: |
| ![红魔馆账本暗色](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/ledger-dark.jpg) | ![红魔馆账本浅色](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/ledger-light.jpg) |

---

## 核心特性

### 1. AGY 包围式内嵌圆角画布 × 液态晶面侧栏
- 左侧栏、顶部标题栏、右侧栏与纤细底栏无缝连为红魔馆绒面 / 暖羊皮纸一体外框（含 `48×48` 哥特菱格暗纹）；
- 中央对话画布内嵌其间，采用 **左上 / 左下 `14px` 圆角、右侧直角无缝贴合右侧栏** 的经典 AGY 几何结构；
- **零 GPU 回读液态晶面胶囊**（融合 Apple Liquid Glass 镜面高光檐、Fluent 2 纯金竖向指示条、Material 3 三阶明度层次与 Atlassian 4/8px 紧凑节律），支持侧栏亮度实时滑块调节、`220–400px` 拖拽改宽与精确对齐的 `48px` 收起悬浮轨。

### 2. 「一镜一主角」首页动态舞台 × 对话纯景画廊 × 丝滑雾幕过渡
- **「一镜一主角」默认减法与全自由搭配（`prefsVersion: 16`）**：默认首页仅保留中央 1080p 动态芙兰大立绘独美，左侧栏贴纸与羊皮纸伴读默认关闭、像素伴行小人默认仅在对话页登场（支持在 `细饰` 自由切换 `关闭 / 仅对话页 / 首页 + 对话`）；喜欢人物常驻背景或双伴读的玩家可随时自由开启侧栏/羊皮纸 Q 版或在 `画廊` 勾选 `跟随首页人物壁纸`；
- **明暗双态独立开箱预设**：首次安装默认酒红暗色模式（仅触发一次，不覆盖后续手动切换）；暗色与浅色各自拥有独立的首页标题/徽章（`U.N. Owen Was Her? · 495 YEARS` / `魔法少女たちの百年祭 · AFTERNOON TEA`）、首页语录、输入框引导语、阅读纸透明度（`64% / 90%`）、遮罩（`34% / 76%`）、侧栏晶面亮度（`78% / 84%`）、输入框（`84% / 88%`）、羊皮纸 Q 版透明度（`90% / 94%`）与花纹强度；
- **首页人物大舞台与纯享观景**：采用底部停靠 AGY 纤细双壳毛玻璃输入底座（`::before` 隔离模糊，零菜单裁切）+ `0%` 全透首页画面，点击发送或进入对话时以 `0.74s` 柔和淡入对话阅读纸雾幕；右上角一键进入 **`纯享观景`**（Zen View）隐藏交互层纯粹赏景；
- **4 组 1080p 柔光 RIFE 动态首页封面（明暗同景自动对齐）**：所有首页卡片均内置 **`动态` / `2K 静态`** 一键切换，并与场景专属实时 Canvas 氛围层联动（切后台/进对话/减少动态下自动零开销休眠）：
  - 暗色：`夜色甜点书屋`（默认，雨夜打伞 + `midnight-rain` 雨丝与地面水洼涟漪）、`CRYMACHINA 蓝夜圣殿`（漂浮棱镜浮尘）
  - 浅色：`午后甜点书屋`（默认，秋日多裂枫叶与常春藤飘落）、`晨光回廊`（流动柔和晨光束）
- **对话纯景壁纸（Active Chat）**：进入对话平滑淡切为无人物纯景，正文零遮挡：
  - 暗色：`血月雾湖 · AGY 动态`（60 帧，默认）、`玫瑰窗大殿 · AGY 动态`、`跟随首页人物壁纸`
  - 浅色：`玫瑰窗大殿 · AGY 经典`（默认）、`跟随首页人物壁纸`

### 3. 双独立 Q 版伴读 × 专属红魔馆视觉符号
- **古典衬线烫金 `Scarlet` 字标**：顶部品牌升级为 `Palatino / Baskerville / Garamond / Georgia` 古典衬线体金属渐变，暗色象牙烫金、浅色酒红压纹；
- **三只透视错相扇翅红魔蝙蝠群**：以 6 帧纯 GPU `translate3d` 矢量精灵表彻底替换原生运行态鲸鱼尾（同步隐藏动态 `<span>` 与静态 `<svg>`，零重叠），前景大蝠 + 中景左蝠 + 远景高蝠错相扑翼，切后台自动休眠、减少动态效果下定格展翼帧；
- **芙兰空心黑桃恶魔尾手杖指针**：定制 `32×32` 矢量手杖指针（`-30°` 人体工学倾角与 `(5, 2)` 精确尖端热点），在输入框、文本选中与缩放拖拽手柄上完整保留原生语义光标；
- **纯线条红魔馆水晶翼纹章 × 自由可选 Q 版伴读**：侧栏入口按钮、悬浮调音抽屉头、通用设置行及设置侧栏图标均升级为无色纯线条 `24×24` 哥特芙兰水晶翼 SVG（`fill="none"`、`stroke="currentColor"`），与宿主原生线性图标视觉完全统一零冲突；另内置 4 套对话羊皮纸 Q 版伴读造型（思考时自动切换七彩星芒施法态）与 3 套侧栏 Q 版贴纸，按需自由开启。

### 4. 独立设置页「红魔馆账本」× 启动加载屏 × 哥特羊皮纸精修 × 原生 DSH 插槽全覆盖
- **红魔馆魔导账本（`v0.5.1` · 独立 `settings.section` 菜单项 `红魔馆账本`）**：
  - 绝不侵占对话与首页生产画面，仅在原生设置左侧栏新增一枚纯线条魔导书独立入口；
  - 服务端通过只读鉴权路由 `/flandre-ledger/usage`（`auth: 'required'`）零依赖直读全部工作区的 SQLite（`sessions.sqlite` `llm_calls`）与 JSONL/Zstd 历史会话，自动对 fork 分支与混合存储去重；
  - 采用 **12 栏 `7:5` 非对称便当（Bento）卡片布局**（实测至 `6.5B+` 十亿级 Token 零溢出），展示 `全部历史 / 近 30 天 / 近 7 天 / 今日` 全项目总消耗与三格细分托盘、结界缓存命中率环、近 14 日魔力潮汐、红魔馆同色系 **绯金魔力谱**（12 阶绯金紫韵 + 无限和谐延展 + 同名多渠道模型自动展示 `provider` 徽标），并支持 **按供应商一键筛选**（联动过滤 `按模型细账` 与 `按项目下钻`，实时显示该供应商小计与占比）、**按模型细账**（输入 / 输出 / 缓存读 / 缓存写 / 思考推理）、**按项目下钻**（点击任意项目展开该项目内各模型明细）及一键复制 JSON 报表；
- **16:9 荷兰角线稿启动加载屏（`v0.4.5` · `webserver/index-inject`）**：
  - 替换 DSH 网页端默认启动转圈，右侧铺展无损透明通道 `2560×1440` 芙兰线稿（暗色黑曜丝绒×香槟烫金蚀刻，浅色温润羊皮宣纸×绯褐钢笔墨线），中左空域配 **红魔馆十二时计 × 绯红菱晶旋转 SVG** 与同步追踪原生 `--dsh-boot-arc` 的 `0%→100%` 真实进度条；
  - 采用离线 `640×360` 预散焦柔光层（`36 KB`）与锐利层 **纯 GPU `transform + opacity` 光学交叉溶解**（零全屏实时 `filter: blur()` 开销），呈现前后景反向放大缩小合焦/散焦动效，冷启动保持 `77.7 fps`（与停用基线同为 `3` 个长任务），热重载 `107.3 fps`；
  - 自动适配 `16:9 / 16:10 / 21:9 / 4:3 / ≤720px` 全视口与 `prefers-reduced-motion`，原生插件报错时自动秒退让位，设置页内置独立开关与 **3 秒暗/浅双态实时预览**；停用主题或关闭启动屏时零 DOM、零网络请求；
- **对话体验精修**：
  - **AGY 纤细输入底座与纯 SVG 宝石语义色**：工作区文件夹（香槟金）、对话模式（绯红宝石）与四阶权限盾牌（翠绿仅查看 / 蔚蓝工作区修改 / 琥珀请求审查 / 绯红完全权限）仅对矢量图标克制着色，不破坏红金氛围；
  - **B+C 液态晶面统计胶囊与精简底栏**：底部速度/缓存统计整合为单一液态晶面胶囊配纯金菱钻分隔，移除底栏重复标识与头像，运行态旋转圈同步改为绯红；
  - **图文消息彻底分离**：边框精准收敛到文本气泡 `[data-message-bubble]`，用户上传的图片附件独立右对齐悬浮并自带 `14px` 暗金画框与投影；
  - **紧凑液态晶面完成栏**：运行完成后的「已完成，用时 XX ∨」改为自适应宽度的纯金菱钻 `◆` 液态晶面胶囊 + 右侧渐隐暗金细线；低透 / `0%` 全透模式下自动为思考链、工具行、代码块和表格提供带留白的可读托底；
  - **顶居中信头水晶翼淡水印**：羊皮纸七彩水晶翼淡水印居于顶部暗金细线正下方（`center top 14px`、`68×32px` 信头徽章对称构图，自带顶部留白，彻底避开左上角「载入历史…」与右对齐首条消息，切换 0% 全透零高度抖动）；
  - **底部统计栏通栏羽化深底渐变**：与右侧滚动条槽无缝衔接，确保全透壁纸下统计文字始终清晰；
- **原生 DSH 155 项语义 Token 全覆盖与 SVG 协调**：完整覆盖代码/文件 Diff（暗/浅 8 组全部达 WCAG AA ≥ `4.58:1`）、轨迹（Trajectory）/工具 JSON 树七彩水晶语法、工具审批卡片、悬浮卡片文字、文档预览、拖拽蒙版、右侧栏空态罗盘指南、macOS Desktop 侧栏暖色微雾，以及定时任务空态插画、文件类型图标、插件市场徽标与 `ContextMeter` 占用圆环；
- **离线 Google Fonts 排版体系 × 无框浅雾内联代码 × Material 3 弹簧动效与 4/8px 节律**：
  - 内置 `Plus Jakarta Sans`、`Cormorant Garamond`（常规+斜体、`lining-nums` 等高数字）与 `JetBrains Mono` 离线轻量 `.woff2`（共约 144 KB，SIL OFL-1.1）：默认 `editorial` 模式下对话正文保持清爽 AGY 现代无衬线、首页标题/徽章/语录与 `Scarlet` 字标呈现古典衬线优雅气质，另提供「书卷典雅」与「原版简洁」一键切换，并严格遵循宿主字体设置；
  - 行内代码与路径采用无框中性雾底（暗色 `10.79:1` / 浅色 `8.67:1` 对比度），告别高频技术对话中的视觉噪点；
  - 交互控件全面采用 Material 3 Expressive 双轨弹簧动效（原生 CSS `linear()` 阻尼谐振曲线 + 零过冲效应曲线、对称开关抽屉与纯合成器 `transform` 拨动开关）及 `16px` 基准对齐、`12 − 4 = 8px` 同心圆角几何；
- **Markdown 正文精修**：H1 渐变底线、H2 金菱形、紫红→绯红→金引用竖条、镂空菱形 `<hr>`、代码块暗金画框与 Shiki 七彩水晶语法高亮；
- **原生 DSH 插槽全覆盖（全部支持独立开关与无残留 `dispose()`）**：
  - `shell.bottom`（`priority: 10`）：24px 红魔馆纤细底栏（一键全透、明暗切换、实时微调）；
  - `sidebar.brand.*` & `conversation.hero.brand.mark`（`priority: -10`）：七彩水晶翼徽章 + 衬线烫金 `Scarlet`；
  - `conversation.hero.frame`（`id: 'pixel-whale'`, `priority: -10`）：屏蔽首页空白点击跃起鲸鱼，默认东方曲目标语 `U.N. Owen Was Her? · 495 Years`（内置 4 组曲名预设与自定义）；
  - `conversation.input.placeholder`（`chain`）：空白会话专属芙兰引导语；
  - `settings.section` + `settings.section.icon`：原生「芙兰朵露主题」四分页设置中心（`画廊` / `质感` / `文案` / `细饰`），按当前明暗态单套编辑，与悬浮三分页调音抽屉（`画廊` / `质感` / `细饰`，自动避让 Windows / macOS Desktop 原生标题栏与红绿灯区）双向实时同步、一键定向跳转，内置 **3 套明暗独立一键氛围预设**（`通透赏景` / `平衡日常` / `专注长文`，`sessionStorage` 跨刷新记忆锚点）、**棱面宝石滑块**（局部轻量实时预览，30 步拖拽 `198–233 FPS / 0 LongTasks`）、**JSON 剪贴板配置导出/导入**与完整 WAI-ARIA 无障碍支持。

### 5. 性能加固架构（零空闲开销 · 零滚动长任务）
经真实 GPU 合成 Chrome CDP（`1440×900` / `1920×1080` 240Hz，40 条工具调用 + 20 段思考链 + 12 段代码 + 3 张表格长对话 + Mock SSE 流式压测）多轮分析与 `v0.4.1` 深度重构：
- **`:has()` 选择器骤降 `96.5%`（`113 → 4`）**：通过零聊天流子树监听的 O(1) 结构锚点标记器 `installStyleAnchors` 替代高开销跨树 `:has()`，并将 16 条权限图标规则合并为 4 条 CSS 变量规则；
- **非裁切 AGY 左圆角画布**：将 `14px 0 0 14px` 圆角裁切从滚动视口 `[data-conversation-content]` 下沉至独立壁纸层与 `pointer-events: none` 边框环，彻底消除滚动 `HitTest` / `Paint` 非矩形裁切长任务，同时保留 `will-change: scroll-position` 合成通道；
- **0 Hz 纯合成器 WAAPI 伴宠巡逻与原生 DOM 焊死**：像素芙兰直接以 `position: absolute; top: -33px` 锚定于当前输入框/首页托盘内部（多行输入增高、统计胶囊显隐、侧栏收起与跨会话切换全程 `dy = 0px` 零脱锚），流式输出期间由 Web Animations API 在 GPU 合成器线程驱动巡逻轨迹（`0` 次 JS `rAF` 改样式、`0` 次强制回流），静止与后台自动零开销休眠；
- **5× 首页动态视频秒开加速（`v0.4.2`）**：后端 `/flandre-media/*.mp4` 路由采用按 `mtimeMs` 校验的懒加载内存 `Buffer` 切片响应与 `?v=` 强缓存（`immutable`），配合前端复用 `<video>`、首帧 `loadeddata` 立即显影与空闲 `200 OK` 预热当前及对偶昼夜封面，首次暗→浅视频网络耗时从 `1,482 ms` 降至 **`2.6 ms`**（`fromDisk: true`），完整起播耗时压缩 **5.2×**；
- **停用零残留保证**：一键暂停主题时彻底卸载主题 `<style>`、移除全部浮层/动效 DOM 与 `data-fl-*` 锚点并关闭全部轮询，静止与流式期间均保持 `0` 属性与样式泄漏。

| 实测指标（独立终验 · 真实 GPU Chrome CDP · 40 工具调用长对话 / 干净配对流式压测） | 停用基线 | `v0.4.0` 压测 | `v0.4.1` 终验 | 对比结论 |
|---|---:|---:|---:|---:|
| 长对话连续滚动帧率（4 组模式 × 3 轮 = 12 轮） | 229.2 FPS | 存在长任务掉帧 | **226.7–234.9 FPS** | **达基线 98.9%–102.5%** |
| 长对话连续滚动 Long Tasks（>50 ms） | 0 | 2–9 次（50–95 ms） | **0 / 12 轮全零** | **彻底清零** |
| 流式输出帧率 & `RecalcStyle` 倍率（`v0.4.4` 帧首冻结 + 纯合成器重构） | 226–229 FPS / 1.00× | 存在掉帧 / 2.75× | **207–215 FPS（90.4%–94.9%）/ 1.51×** | **流式 0 LongTasks，光栅耗时 -63%** |
| 活跃 CSS `:has()` 规则数 | 0 | 113 | **4** | **-96.5%** |
| 停用主题后静态 & 流式残留 / 纯享伴宠穿透 | 0 | 有残留 / 拦截点击 | **全部为 0** | **严格零残留 & 零误触** |
| 首页暗→浅动态视频切换起播（`v0.4.2` 内存缓冲 + 空闲预热） | — | ~2,117 ms（网络 1,482 ms） | **~405 ms（缓存 2.6 ms）** | **起播提速 5.2×** |
| 启动线稿加载屏冷启 / 热重载帧率（`v0.4.5` 纯 GPU 预散焦溶解） | 119.2 FPS / 3 LT | 5.2 FPS / 7 LT（实时全屏 blur） | **77.7 FPS / 3 LT（热启 107.3 FPS）** | **冷启 14.9× 提速，0 新增 LongTasks** |
| 宝石滑块 30 步连续拖拽（`v0.4.6` 局部轻量预览 + 松手提交） | — | 14–21 FPS / 13–30 LT（1.0–1.9s 样式重算） | **198–233 FPS / 0 LT（20–72 ms）** | **零卡顿，样式重算下降 10–50×** |

---

## 兼容性与插件共存

| 项目 | 兼容状态 | 说明 |
|---|---|---|
| `@deepseek-ai/dsh` `0.2.2-rc.5` / `0.2.3-alpha.2+` | ✅ 实测兼容 | 内置 `ctx.theme` 兜底订阅，兼容无标准 `props.useTheme` 的早期 `0.2.2-rc.5` / `0.2.3-alpha.2` 与 `0.2.3-alpha.3+`（`<=0.2.1` 缺少宿主静态资产服务与 `WebResourceRoute`，不支持） |
| `@deepseek-ai/dsh` `0.3.x` | ✅ 完全支持 | 实机 Web & Desktop 验证通过 |
| `@deepseek-ai/dsh` `0.4.0-rc.1` | ✅ 完全支持 | `engines.dsh` 已声明并通过全量兼容测试 |
| `dsh-better-sidebar` | ✅ 自动避让 | 右侧推拉/浮动面板动态让位，支持边缘拖拽改宽 |
| `dsh-whale-widget`（桌宠插件） | ✅ 层级共存 | 悬浮微调抽屉自动压过桌宠捕获层，无点击穿透/误触 |

> **本地媒体路由说明**：宿主入口 [lib/index.js](./lib/index.js) 在本地 `@deepseek-ai/dsh-host-webserver` 注册只读路由 `/flandre-media/<file>.{mp4,webp}`（`auth: 'anonymous'`，仅按严格白名单提供插件内置的 4 路 MP4 封面与 2 张启动线稿/散景 WebP，不访问其他路径），并通过 `webserver/index-inject` 注入启动加载屏。

---

## 快速安装与接入

### 方式一：DSH 官方命令一键安装（推荐，npm）

无需手动编辑配置，DSH 会自动下载插件并写入 `dsh.profile.bundles`：

```bash
# Web 端一键安装（或更新至最新 v0.5.0）
dsh plugin --profile web add dsh-theme-flandre

# Desktop 端一键安装（请先完全退出桌面端再执行）
dsh plugin --profile desktop add dsh-theme-flandre
```

安装完成后刷新（`Ctrl + F5`）或重启 DeepSeek Harness 即可生效。卸载命令：`dsh plugin --profile web remove dsh-theme-flandre`。

### 方式二：直接从 GitHub 一键安装

```bash
dsh plugin --profile web add github:QIXIANG-258/dsh-theme-flandre
```

### 方式三：本地开发目录挂载（二次开发 / 调试用）

1. 克隆本仓库至本地目录（例如 `D:/dsh_env/plugins/dsh-theme-flandre`）；
2. 在 `~/.dsh/profiles/web/package.json` 的 `dependencies` 中加入 `"dsh-theme-flandre": "link:D:/dsh_env/plugins/dsh-theme-flandre"`，并在 `dsh.profile.bundles` 数组中加入 `"dsh-theme-flandre"`；
3. 建立目录联接或在 profile 目录安装依赖后，执行预检确认退出码为 `0`、无 `skipping profile bundle`：
   ```bash
   dsh --profile web --dump-config
   ```
4. 启动或按 `Ctrl + F5` 刷新 DeepSeek Harness 即可生效。

---

## 目录结构与构建

```text
dsh-theme-flandre/
├── CHANGELOG.md            # 版本更新日志
├── cordis.patch.yml        # DSH bundle 挂载补丁
├── package.json            # 标准 dsh.client 清单与资源导出
├── screenshots.json        # 插件市场预览截图索引
├── scripts/
│   └── build.mjs           # 零依赖打包器（src/* -> lib/client.js + 资源完整性校验）
├── src/
│   ├── boot-shared.js      # 启动加载屏与设置页预览单一数据源（双态遮罩、纯 GPU 散焦溶解、全视口响应）
│   ├── tokens.js           # 暗/浅双态 --dsw-* 语义配色与点击水花色板
│   ├── config.js           # 预设画廊定义、默认参数与版本迁移持久化
│   ├── styles.js           # AGY 布局、液态晶面、哥特花纹、三蝠群与低开销 O(1) 锚点样式
│   ├── effects.js          # 0Hz WAAPI 伴宠、O(1) 锚点标记器、右侧栏避让、点击水花、棱镜流光与启动预览
│   ├── atmosphere.js       # 首页实时 Canvas 氛围层（雨夜涟漪 / 秋日落叶 / 棱镜浮尘 / 晨光束）
│   ├── ui-controls.js      # 零 JSX 共享面板基础控件库（宝石滑块、分页胶囊、氛围预设卡、草稿输入框与画廊选择器）
│   ├── ui.js               # 双面板分工与 React 插槽组件（悬浮三分页实时调音抽屉 + 原生四分页设置中心）
│   └── client.entry.js     # 客户端入口、手杖指针、局部滑块预览、跨面板跳转与零残留全量插槽注册
├── lib/
│   ├── index.js            # Node 宿主锚点、/flandre-media 缓存路由与 webserver/index-inject 挂接
│   ├── boot-splash.js      # 宿主侧启动加载屏注入脚本与原生进度同步
│   ├── client.js           # 构建产物（DSH __ModuleLoader__ 模块）
│   ├── assets/             # 20 项精简优化 WebP/PNG 素材与 4 份离线轻量 .woff2 字体（共约 2.94 MB）
│   └── media/              # 4 项 1080p 动态 MP4 封面 + 2 项启动线稿/预散焦 WebP（共约 12.14 MB）
└── docs/
    ├── icon-256.png        # 插件市场 256×256 图标
    └── screenshots/        # 9 张实机预览与线稿原画（v0.5.0 一镜一主角暗/浅首页、抽屉与设置中心、暗/浅启动屏、暗/浅对话与 M4 线稿）
```

修改 `src/` 下任意源码后，运行零依赖构建命令重新生成 `lib/client.js`：

```bash
npm run build
# 或
node scripts/build.mjs
```

---

## 致谢与协作（Contributors & AI Co-creation）

本项目由人类主导创意、审美方向与最终决策，并与多位 AI 工程伙伴深度协作完成：

- **作者与创意/审美主导**：[@QIXIANG-258](https://github.com/QIXIANG-258)（qx_t1me）
- **AI 工程与视觉实现**：[Antigravity](https://github.com/google-antigravity)（架构设计、样式/动效重构、4K 线稿后处理与纯 GPU 散焦启动屏实现）
- **AI 独立 QA 验收**：[DeepSeek Harness](https://github.com/deepseek-ai) · Kimi K3.2 Flash（多轮真实 GPU Chrome CDP 性能、对比度、无障碍、多视口与严格零残留回归验收）

---

## 声明与协议

- 本插件基于 [MIT License](./LICENSE) 开源；
- 内置离线轻量可变字体（`Plus Jakarta Sans`、`Cormorant Garamond`、`JetBrains Mono`，共约 144 KB，均源自 Google Fonts / Fontsource）遵循 **SIL Open Font License 1.1**；
- 主题角色「芙兰朵露·斯卡雷特（Flandre Scarlet）」及红魔馆相关设定源自《东方 Project》（Team Shanghai Alice / ZUN），本插件为非商业性质的个人同人二次创作主题。
