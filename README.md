<div align="center">

<img src="https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/icon-256.png" width="96" height="96" alt="dsh-theme-flandre icon" />

# dsh-theme-flandre

**芙兰朵露 · 红魔馆（Flandre Scarlet）个人主题插件**

面向 `@deepseek-ai/dsh` 标准 `dsh.client` 架构打造，同时兼容 Web 与 Desktop 端。

[![npm version](https://img.shields.io/npm/v/dsh-theme-flandre?color=B8293D&label=npm)](https://www.npmjs.com/package/dsh-theme-flandre)
[![DSH Compatibility](https://img.shields.io/badge/DSH-0.3.x%20%7C%200.4.0--rc.1-D8B680?labelColor=2A151B)](https://github.com/QIXIANG-258/dsh-theme-flandre)
[![Scroll Performance](https://img.shields.io/badge/1080p%20Scroll-157%2B%20FPS-52B788?labelColor=1B1316)](#5-性能加固架构零空闲开销--1080p-滚动超越原生基线)
[![License: MIT](https://img.shields.io/badge/License-MIT-6FA9D8?labelColor=1B1316)](./LICENSE)

[快速安装](#快速安装与接入) · [视觉特性](#核心特性) · [性能实测](#5-性能加固架构零空闲开销--1080p-滚动超越原生基线) · [更新日志](./CHANGELOG.md)

</div>

![暗色首页 · CRYMACHINA 蓝夜圣殿](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/hero-dark.jpg)

| 暗色对话态 · 动态血月雾湖 × 绯红羊皮纸 | 浅色对话态 · 玫瑰窗大殿 × 暖金羊皮纸 |
| :---: | :---: |
| ![暗色对话态](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/chat-dark.jpg) | ![浅色对话态](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/chat-light.jpg) |

| 可视化壁纸与 Q 版画廊微调抽屉（`16:10` 缩略图卡片 + 实时调节） |
| :---: |
| ![可视化微调画廊](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/tuner-dark.jpg) |

---

## 核心特性

### 1. AGY 包围式内嵌圆角画布 × 液态晶面侧栏
- 左侧栏、顶部标题栏、右侧栏与纤细底栏无缝连为红魔馆绒面 / 暖羊皮纸一体外框（含 `48×48` 哥特菱格暗纹）；
- 中央对话画布内嵌其间，采用 **左上 / 左下 `14px` 圆角、右侧直角无缝贴合右侧栏** 的经典 AGY 几何结构；
- **零 GPU 回读液态晶面胶囊**（融合 Apple Liquid Glass 镜面高光檐、Fluent 2 纯金竖向指示条、Material 3 三阶明度层次与 Atlassian 4/8px 紧凑节律），支持侧栏亮度实时滑块调节、`220–400px` 拖拽改宽与精确对齐的 `48px` 收起悬浮轨。

### 2. 首页人物舞台 × 对话纯景画廊 × 可视化微调抽屉
- **首次安装默认酒红暗色模式**（仅触发一次，不覆盖用户后续明暗切换），锁定高刷默认参数（阅读纸 `64%` / 模糊 `0px` / 遮罩 `34%` / 输入框 `84%` / 侧栏胶囊 `78%` / 列宽 `780px` / 羊皮纸 Q 版 `91%`）；
- **可视化画廊选择器**：悬浮微调抽屉（`396px` 宽版）与原生设置页全面采用 `16:10` 壁纸缩略图卡片（含 `动态` 角标与毛玻璃 `跟随首页` 宽卡）与 Q 版贴纸卡片；
- **首页人物壁纸（Hero）**：
  - 暗色：`CRYMACHINA 蓝夜圣殿`（默认）、`经典 · 露台夜湖`
  - 浅色：`经典 · 雾湖白玫瑰`（默认）
- **对话纯景壁纸（Active Chat）**：进入对话平滑淡切为无人物纯景，正文零遮挡：
  - 暗色：`血月雾湖 · AGY 动态`（60 帧，默认）、`玫瑰窗大殿 · AGY 动态`、`跟随首页人物壁纸`
  - 浅色：`玫瑰窗大殿 · AGY 经典`（默认）、`跟随首页人物壁纸`

### 3. 双独立 Q 版伴读 × 专属红魔馆视觉符号
- **古典衬线烫金 `Scarlet` 字标**：顶部品牌升级为 `Palatino / Baskerville / Garamond / Georgia` 古典衬线体金属渐变，暗色象牙烫金、浅色酒红压纹；
- **三只透视错相扇翅红魔蝙蝠群**：以 6 帧纯 GPU `translate3d` 矢量精灵表替代原生运行态图标，前景大蝠 + 中景左蝠 + 远景高蝠错相扑翼，切后台自动休眠、减少动态效果下定格展翼帧；
- **芙兰空心黑桃恶魔尾手杖指针**：定制 `32×32` 矢量手杖指针（`-30°` 人体工学倾角与 `(5, 2)` 精确尖端热点），在输入框、文本选中与缩放拖拽手柄上完整保留原生语义光标；
- **双独立 Q 版芙兰 + 异形大头贴**：对话羊皮纸默认端立低翼「抱书仰望」（AI 思考时自动切换七彩星芒施法态），左侧栏独立常驻「捧茶端坐」待机态；入口与底栏统一采用无外框透明底芙兰大头贴。

### 4. 哥特羊皮纸精修 × 原生 DSH 插槽与 SVG 全量配色融合
- **对话体验精修**：
  - **图文消息彻底分离**：边框精准收敛到文本气泡 `[data-message-bubble]`，用户上传的图片附件独立右对齐悬浮并自带 `14px` 暗金画框与投影；
  - **紧凑液态晶面完成栏**：运行完成后的「已完成，用时 XX ∨」改为自适应宽度的纯金菱钻 `◆` 液态晶面胶囊 + 右侧渐隐暗金细线；低透 / `0%` 全透模式下自动为思考链、工具行、代码块和表格提供带留白的可读托底；
  - **左上角水晶翼淡水印**：羊皮纸七彩水晶翼淡水印置于左上角（与右对齐首条消息及右下角 Q 版形成自然对角平衡，永不重叠）；
  - **底部统计栏通栏羽化深底渐变**：与右侧滚动条槽无缝衔接，确保全透壁纸下统计文字始终清晰；
- **原生 DSH SVG 深度配色协调**：全量适配定时任务空态插画、拖拽上传浮层、文件类型图标、插件市场徽标、`ContextMeter` 占用圆环与工作区香槟金文件夹；
- **Markdown 正文精修**：H1 渐变底线、H2 金菱形、紫红→绯红→金引用竖条、镂空菱形 `<hr>`、代码块暗金画框与 Shiki 七彩水晶语法高亮；
- **原生 DSH 插槽全覆盖（全部支持独立开关与无残留 `dispose()`）**：
  - `shell.bottom`（`priority: 10`）：24px 红魔馆纤细底栏（一键全透、明暗切换、实时微调）；
  - `sidebar.brand.*` & `conversation.hero.brand.mark`（`priority: -10`）：七彩水晶翼徽章 + 衬线烫金 `Scarlet`；
  - `conversation.hero.frame`（`id: 'pixel-whale'`, `priority: -10`）：屏蔽首页空白点击跃起鲸鱼，默认东方曲目标语 `U.N. Owen Was Her? · 495 Years`（内置 4 组曲名预设与自定义）；
  - `conversation.input.placeholder`（`chain`）：空白会话专属芙兰引导语；
  - `settings.section` + `settings.section.icon`：原生「芙兰朵露主题」独立设置页 + 哥特花纹设置弹窗美化，与悬浮微调抽屉实时双向同步。

### 5. 性能加固架构（零空闲开销 · 1080p 滚动超越原生基线）
经真实 GPU 合成 `1920×1080` 与 `1440×900` 240Hz Edge CDP 多轮压测与针对性优化：
- **GPU 合成滚动通道提升**：为透明滚动容器 `[data-conversation-scroll]` 声明 `will-change: scroll-position`，移除常驻 `backdrop-filter` 回读与 25,000px 长页全高伪元素滤镜，即便开启 60 帧动态血月背景，1080p 连续滚动仍达到 **157+ FPS**；
- **0 Hz 空闲休眠**：像素伴宠由 `ResizeObserver` + 事件驱动，静止状态下完全不运行 `rAF`；切后台自动暂停全部动效与状态轮询；
- **零流式观测回环**：右侧栏避让仅观测 `[data-rightbar-col]` 尺寸与框架级属性，绝不监听 `document.body` 全子树 `style` 变更。

| 实测指标（默认暗色动态血月雾湖） | 原生 DSH 基线 | 主题优化前 | `v0.4.0` 实测 | 对比结论 |
|---|---:|---:|---:|---:|
| 1080p 长对话连续滚动帧率（FPS / p95） | 113.6 / 16.6 ms | 40.3 / 36.1 ms | **157.4 / 12.5 ms** | **+38.6% 优于原生** |
| 25,000px 长对话向上回滚总耗时 | — | 3,426 ms | **1,484 ms** | **提速 2.4×** |
| 空闲 5s 主线程脚本（`scriptMs`） | 47.6 ms | 744.4 ms | **30.2 ms** | **-95.9%** |
| 空闲 5s 主线程 CPU | 10.2% | 21.8% | **8.6%** | **低于原生基线** |
| 真实 AI 流式输出 Long Task 阻塞 | 109 ms | 764 ms | **328 ms** | **-57.1%** |

---

## 兼容性与插件共存

| 项目 | 兼容状态 | 说明 |
|---|---|---|
| `@deepseek-ai/dsh` `0.3.x` | ✅ 完全支持 | 实机 Web & Desktop 验证通过 |
| `@deepseek-ai/dsh` `0.4.0-rc.1` | ✅ 完全支持 | `engines.dsh` 已声明并通过全量兼容测试 |
| `dsh-better-sidebar` | ✅ 自动避让 | 右侧推拉/浮动面板动态让位，支持边缘拖拽改宽 |
| `dsh-whale-widget`（桌宠插件） | ✅ 层级共存 | 悬浮微调抽屉自动压过桌宠捕获层，无点击穿透/误触 |

---

## 快速安装与接入

### 方式一：DSH 官方命令一键安装（推荐，npm）

无需手动编辑配置，DSH 会自动下载插件并写入 `dsh.profile.bundles`：

```bash
# Web 端一键安装（或更新至最新 v0.4.0）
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
│   ├── tokens.js           # 暗/浅双态 --dsw-* 语义配色与点击水花色板
│   ├── config.js           # 预设画廊定义、默认参数与版本迁移持久化
│   ├── styles.js           # AGY 布局、液态晶面、哥特花纹、三蝠群与纯合成器动效
│   ├── effects.js          # 0Hz 空闲像素伴宠、右侧栏避让、点击水花与棱镜流光
│   ├── ui.js               # 无 JSX React 插槽组件、可视化画廊抽屉与设置页
│   └── client.entry.js     # 客户端入口、手杖指针、根属性差异同步与全量插槽注册
├── lib/
│   ├── index.js            # Node 宿主锚点
│   ├── client.js           # 构建产物（DSH __ModuleLoader__ 模块）
│   └── assets/             # 16 项精简优化 WebP/PNG 素材（共约 2.1 MB）
└── docs/
    ├── icon-256.png        # 插件市场 256×256 图标
    └── screenshots/        # v0.4.0 实机预览图（4 张）
```

修改 `src/` 下任意源码后，运行零依赖构建命令重新生成 `lib/client.js`：

```bash
npm run build
# 或
node scripts/build.mjs
```

---

## 声明与协议

- 本插件基于 [MIT License](./LICENSE) 开源；
- 主题角色「芙兰朵露·斯卡雷特（Flandre Scarlet）」及红魔馆相关设定源自《东方 Project》（Team Shanghai Alice / ZUN），本插件为非商业性质的个人同人二次创作主题。
