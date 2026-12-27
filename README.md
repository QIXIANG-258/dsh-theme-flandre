# dsh-theme-flandre

> 芙兰朵露 · 红魔馆（Flandre Scarlet）个人主题插件 —— 面向 `@deepseek-ai/dsh` (`0.3.x` / 已实测兼容 `0.4.0-rc.1`) 标准 `dsh.client` 架构打造，同时兼容 Web 与 Desktop 端。

![暗色首页 · CRYMACHINA 蓝夜圣殿](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/hero-dark.jpg)

| 暗色对话态 · 血月雾湖动态 × 绯红羊皮纸 | 浅色对话态 · 玫瑰窗大殿 × 暖金羊皮纸 |
| :---: | :---: |
| ![暗色对话态](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/chat-dark.jpg) | ![浅色对话态](https://raw.githubusercontent.com/QIXIANG-258/dsh-theme-flandre/main/docs/screenshots/chat-light.jpg) |

---

## 核心特性

### 1. AGY 包围式内嵌圆角画布 × 液态晶面侧栏
- 左侧栏、顶部标题栏、右侧栏与纤细底栏连成一整块统一的红魔馆绒面 / 暖羊皮纸外框（含 `48×48` 哥特菱格暗纹）；
- 中央对话画布内嵌其间，采用 **左上 / 左下 `14px` 圆角、右侧直角无缝贴合右侧栏** 的结构；
- **零 GPU 回读液态晶面胶囊**（融合 Apple Liquid Glass 镜面高光檐、Fluent 2 纯金竖向指示条、Material 3 三阶表面层次与 Atlassian 4/8px 紧凑节律），支持侧栏胶囊亮度实时调节、`220–400px` 拖拽改宽与精准对齐的 `48px` 收起悬浮轨。

### 2. 首页人物舞台 × 对话纯景画廊（丝滑淡切）
- **首次安装默认酒红暗色模式**（仅触发一次，不覆盖用户后续明暗切换），锁定高刷默认视觉参数（阅读纸 `64%` / 模糊 `0px` / 遮罩 `34%` / 输入框 `84%` / 侧栏胶囊 `78%` / 列宽 `780px` / 羊皮纸 Q 版 `91%`）；微调抽屉与设置页全面升级为 **16:10 可视化壁纸缩略图画廊与 Q 版贴纸卡片**。
- **首页人物壁纸（Hero）**：
  - 暗色：`CRYMACHINA 蓝夜圣殿`（默认）、`经典 · 露台夜湖`
  - 浅色：`经典 · 雾湖白玫瑰`（默认）
- **对话纯景壁纸（Active Chat）**：进入对话平滑淡切为无人物纯景，正文零遮挡：
  - 暗色：`血月雾湖 · AGY 动态`（60 帧，默认）、`玫瑰窗大殿 · AGY 动态`、`跟随首页人物壁纸`
  - 浅色：`玫瑰窗大殿 · AGY 经典`（默认）、`跟随首页人物壁纸`

### 3. 双独立 Q 版芙兰伴读 × 异形大头贴
- **羊皮纸底角 / 顶角 Q 版伴读**：默认采用端立低翼「抱书仰望」芙兰（AI 思考时自动切换七彩星芒施法态），内置 4 套造型、支持 `25–100%` 不透明度调节与开关；
- **左侧栏 Q 版贴纸**：独立于羊皮纸默认展示「捧茶端坐」芙兰（常驻待机态，不随任务切换）；
- **异形抠图大头贴图标**：侧栏入口、收起悬浮轨、纤细底栏与微调抽屉顶栏统一展示无外框透明底芙兰大头贴。

### 4. 红魔馆哥特工艺 × 原生 DSH 插槽与 SVG 全量配色协调
- **哥特花纹与可读性兜底**：居中羊皮纸 `[data-chat-flow]` 配备四角 `28×28` 卷草、内细框与**左上角七彩水晶翼淡水印**（与首条靠右用户消息及右下角 Q 版天然对角平衡、零遮挡）；图文消息彻底分离（图片独立右对齐暗金画框悬浮，边框紧贴文本框）；运行完成汇总栏采用**紧凑液态晶面胶囊 + 纯金菱钻 + 右侧渐隐细线**；底部统计栏配备通栏深邃羽化托底渐变；
- **原生 DSH SVG 深度配色融合**：全面适配任务空态插画、拖拽上传浮层、文件类型图标、插件市场徽标、`ContextMeter` 占用圆环与工作区金色文件夹图标；
- **Markdown 正文精修**：H1 渐变底线、H2 金菱形、紫红→绯红→金引用竖条、镂空菱形 `<hr>`、代码块暗金画框与 Shiki 七彩水晶语法高亮；
- **原生 DSH 插槽全覆盖（全部支持独立开关与无残留 `dispose()`）**：
  - `shell.bottom`（`priority: 10`）：24px 红魔馆纤细底栏，提供一键全透、明暗切换与实时微调入口；
  - `sidebar.brand.*` & `conversation.hero.brand.mark`（`priority: -10`）：矢量七彩水晶翼徽章 + **古典衬线体烫金 `Scarlet` 字标**；
  - **三只透视错相扇翅红魔蝙蝠群**：以纯 GPU 合成器 6 帧矢量精灵表替代原生运行态图标，呈现近大远小、错相扑翼的红魔馆群蝠氛围；
  - `conversation.hero.frame`（`id: 'pixel-whale'`, `priority: -10`）：原生屏蔽首页空白点击跃起鲸鱼，默认衬线体东方曲目标语 `U.N. Owen Was Her? · 495 Years`（内置 4 组曲名预设与自定义）；
  - `conversation.input.placeholder`（`chain`）：仅空白会话生效的芙兰风输入引导语；
  - `settings.section` + `settings.section.icon`：原生「芙兰朵露主题」设置独立页 + 4 层哥特花纹设置弹窗美化，与悬浮实时微调抽屉双向同步；
- **防疲劳交互细节**：顶部 `2px` 七彩棱镜边（AI 运行流光 + 完成扫光）、输入框上沿像素芙兰伴行小人、三档红酒点击水花（`关闭 / 仅空白处 / 全局`）、**芙兰朵露空心黑桃恶魔尾手杖矢量指针**（`-30°` 人体工学倾角）、右侧栏与桌宠插件（`dsh-better-sidebar` / `dsh-whale-widget`）自动避让与层级共存。

### 5. 性能加固架构（零空闲开销 · 1080p 滚动超越原生基线）
经真实 GPU 合成 `1920×1080` 与 `1440×900` 240Hz Edge CDP 压测与多轮深调：
- **GPU 合成滚动通道提升**：为透明滚动容器 `[data-conversation-scroll]` 声明 `will-change: scroll-position`，移除常驻 `backdrop-filter` 回读与 25,000px 长页大面积伪元素滤镜，**1080p 连续滚动实测 157+ FPS（优于原生 DSH 113.6 FPS）**，长对话向上回滚提速 **2.4×**；
- **0 Hz 空闲休眠**：像素伴宠由 `ResizeObserver` + 事件驱动，静止状态下完全不运行 `rAF`；切后台自动暂停全部动效与状态轮询；
- **零流式观测回环**：右侧栏避让仅观测 `[data-rightbar-col]` 尺寸与框架级属性，绝不监听 `document.body` 全子树 `style` 变更；
- **纯合成器动效**：棱镜流光与三蝠振翅均采用纯 `transform` / `opacity` 合成器动画，配合 O(1) 根属性 `data-flandre-scheme` 与按需滤镜门控（默认 `0px` 模糊不挂载 `filter` 通道）。

| 场景（默认暗色动态血月 · 1440×900 240Hz） | 原生 DSH 基线 | 优化前 | 优化后 | 改善 |
|---|---:|---:|---:|---:|
| 空闲 5s 主线程脚本（`scriptMs`） | 47.6 ms | 744.4 ms | **30.2 ms** | **-95.9%** |
| 空闲 5s 主线程 CPU | 10.2% | 21.8% | **8.6%** | **-13.2pp** |
| 真实 AI 流式输出 Long Task 总阻塞 | 109 ms | 764 ms | **328 ms** | **-57.1%** |
| 真实 AI 流式输出平均 FPS / p95 | 182.8 / 12.4ms | 80.9 / 29.3ms | **100.9 / 21.0ms** | **+24.7% / -28.3%** |

> 笔记本纯电池省电提示：在右下角「实时微调」中将「阅读纸毛玻璃模糊」拉到 `0px` 或切换静态对话壁纸，即可进一步卸下实时 `backdrop-filter` 合成成本。

---

## 安装与接入 DeepSeek Harness

### 方式一：DSH 官方命令一键安装（推荐，npm）

无需手动编辑配置，DSH 0.3 会自动下载插件并写入 `dsh.profile.bundles`：

```bash
# Web 端一键安装
dsh plugin --profile web add dsh-theme-flandre

# Desktop 端一键安装（请先完全退出桌面端再执行）
dsh plugin --profile desktop add dsh-theme-flandre
```

安装完成后重启或刷新 DeepSeek Harness 即可生效。卸载命令：`dsh plugin --profile web remove dsh-theme-flandre`。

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
4. 启动或刷新 DeepSeek Harness 即可生效。

---

## 目录结构与构建

```text
dsh-theme-flandre/
├── cordis.patch.yml        # DSH bundle 挂载补丁
├── package.json            # 标准 dsh.client 清单与资源导出
├── scripts/
│   └── build.mjs           # 零依赖打包器（src/* -> lib/client.js + 资源完整性校验）
├── src/
│   ├── tokens.js           # 暗/浅双态 --dsw-* 语义配色与点击水花色板
│   ├── config.js           # 预设画廊定义、默认参数与版本迁移持久化
│   ├── styles.js           # AGY 布局、哥特花纹、羊皮纸与纯合成器动效样式表
│   ├── effects.js          # 0Hz 空闲像素伴宠、右侧栏避让、点击水花与棱镜流光
│   ├── ui.js               # 无 JSX React 插槽组件、悬浮实时微调抽屉与设置页
│   └── client.entry.js     # 客户端入口、根属性差异同步与全量插槽注册
├── lib/
│   ├── index.js            # Node 宿主锚点
│   ├── client.js           # 构建产物（DSH __ModuleLoader__ 模块）
│   └── assets/             # 16 项精简优化 WebP/PNG 素材（共约 2.1 MB）
└── docs/
    └── screenshots/        # README 实机预览图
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
