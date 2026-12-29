# Changelog

All notable changes to `dsh-theme-flandre` are documented in this file.

## [0.4.5] - 2026-12-29

### Added
- **Flandre Scarlet Widescreen Lineart Boot Loading Screen (`webserver/index-inject`)**:
  - Replaces DSH's default web startup spinner with a bespoke 16:9 right-anchored Dutch-angle Flandre Scarlet lineart (`boot-flandre-lineart.webp`, `2560×1440` lossless transparent alpha WebP, `271 KiB`) rendered via CSS alpha mask as **antique champagne-gold etching on obsidian velvet** (Dark) and **deep garnet-sepia ink on warm ivory parchment** (Light).
  - Features a center-left **rotating Scarlet Mansion 12-hour clock × faceted ruby crystal SVG emblem** (28s clockwise outer dial, 16s counter-clockwise astral filigree, breathing ruby core, and live SVG arc) paired with a 2px crimson-to-gold progress rail with diamond finials synced directly to DSH's real `--dsh-boot-arc` (`72deg → 288deg`) plugin activation progress.
  - Added an independent **`芙兰朵露启动线稿加载页`** toggle (`showBootSplash`, default `true`) plus **Dark & Light 3-second interactive preview buttons** inside Settings → `芙兰朵露主题` (dismissible via click or `Esc` with zero residual DOM/styles).
  - Shared single source of truth ([src/boot-shared.js](./src/boot-shared.js)) consumed by both the Node host injector ([lib/boot-splash.js](./lib/boot-splash.js)) and the Settings preview ([src/effects.js](./src/effects.js)).

### Performance & Motion
- **Pure-GPU Optical Bokeh Rack-Focus Choreography (`77.67 fps` Cold / `107.28 fps` Warm, Zero Full-Screen `filter: blur()`)**:
  - Replaced full-screen real-time Gaussian blur shaders with an offline **`640×360` pre-blurred optical bokeh layer** (`boot-flandre-bokeh.webp`, `36.2 KiB`) cross-faded against the sharp 2.5K lineart via 100% pure GPU-compositor `transform` (`scale` + `translate3d`) & `opacity` — recovering cold-start rAF from `5.22 fps / p95 762.6 ms / 7 LongTasks` to **`77.67 fps / p95 16.7 ms / 3 LongTasks`** (matching the disabled baseline's `3` LongTasks) while delivering contrapuntal rack-focus enter, `100%` expanding ruby pulse ring, and bokeh zoom-through exit.
  - Restricted boot DOM observation strictly to `#root` direct children (`subtree: false`) and single-fetch `crossOrigin = 'anonymous'` decoded mask loading (eliminating duplicate cold-start image fetches).
  - Extended host `/flandre-media` route ([lib/index.js](./lib/index.js)) to serve `.webp` alongside `.mp4` with the same lazy in-memory `Buffer` cache, `ETag`/`304`, `HEAD`, `206` Range, `nosniff`, and `?v=` `immutable` caching.

### Safety & Responsive Polish
- **Multi-Viewport Arch-Anchored Layout (`16:9 / 16:10 / 21:9 / 4:3 / ≤720px`)**: Anchored widescreen HUD via `calc(100vw - 120vh)` so it centers cleanly inside Flandre's crystal wing arch across `1440×900`, `1600×900`, and `2560×1080` ultrawide without touching the hanging crystals; cleanly dims artwork (`0.44` on `4:3`, `0.18` on `≤720px`) with specificity-matched `#<id>[data-theme]` rules, bottom-left repositioning on `1024×768`, and a soft radial scrim on narrow screens.
- **Native Error Fallback, Zero-Residual Bypass & Rapid Theme-Switch Sync**: Immediately self-disposes to reveal DSH's native `[data-dsh-boot]` error diagnostics if plugin loading fails (`[data-dsh-boot-spinner]` removed), respects `prefers-reduced-motion: reduce`, performs zero DOM/network work (`0` WebP requests) when `enabled: false` or `showBootSplash: false`, and cleans up the short-lived `bootScheme` rapid-reload hint on disable, reset, or switch to `system`.

## [0.4.4] - 2026-12-29

### Added
- **Independent Dark & Light Mood Presets (`prefsVersion: 15`)**: Split Hero headline/badge (`U.N. Owen Was Her? · 495 YEARS` vs `魔法少女たちの百年祭 · AFTERNOON TEA`), Hero quote, blank-session placeholder, sidebar opacity (`78% / 84%`), composer opacity (`84% / 88%`), parchment Chibi opacity (`90% / 94%`), and ornament strength into independent Dark & Light presets, with seamless migration from `v14` that preserves custom user overrides and persists immediately on load.
- **Offline Google Fonts Typography System (~144 KiB, SIL OFL-1.1)**: Bundled subset `Plus Jakarta Sans`, `Cormorant Garamond` (normal + italic), and `JetBrains Mono` (`.woff2`) with three presets — default **`editorial`** (clean AGY sans-serif in Active Chat + classical serif `Cormorant Garamond` with `lining-nums` on Hero titles, quotes, and `Scarlet` wordmark), **`literary`** (serif prose reading), and **`native`** — while strictly respecting host `--dsh-font-family-text` / `--dsh-font-family-code`.
- **Material 3 Expressive Dual-Track Motion & 4/8px Spacing System**:
  - Introduced closed-form damped-harmonic `linear()` spatial springs (`310ms` fast / `410ms` default) paired with a critically damped zero-overshoot effects curve (`140ms / 200ms`), pill-morphing segmented controls, `fl-check-pop` confirmation badges, and full `prefers-reduced-motion` (`0.01ms` / `none`) fallbacks.
  - Aligned Drawer & Bottom Bar onto a strict `4/8/16px` spatial grid with `12 − 4 = 8px` concentric nested corner geometry.
  - Added symmetric `fl-drawer-exit` (`200ms`) unmount animation on `FlandreFloatingTuner` and upgraded toggle switch thumbs to pure GPU-compositor `transform` (`scale` + `translate3d`, zero layout passes).

### Changed
- **Hero Badge Alignment & AGY Mist Inline Code**:
  - Unified Hero badge typography to `text-transform: uppercase` + `font-variant-numeric: lining-nums`, eliminating oldstyle digit dip and mixed-case baseline mismatch on `495 YEARS`.
  - Redesigned inline `<code>` bubbles in Active Chat to borderless AGY neutral mist pills (`10.79:1` Dark / `8.67:1` Light contrast) for calm, distraction-free scanning in path- and command-heavy technical replies.
- **Agent Preset Switching Visual Feedback**: Added immediate subtle dimming (`opacity: 0.62`) and `cursor: progress` on non-active Agent Preset cards while DSH reconciles a preset switch in Settings, preventing perceived dead clicks during host hot-reload.

### Performance
- **2.6× Active Streaming FPS Recovery (`79–85 FPS → 207–215 FPS`, `90.4%–94.9%` of Baseline, `0` LongTasks)**:
  - Eagerly captured an offscreen Frame-0 `blob:` poster for animated dark chat presets (`bloodmoon-agy` / `hall-agy`) and switched `.fl-wallpaper-chat` to the still poster during `data-flandre-ai-running="1"` (`-591` GPU raster tiles / 5s, zero visual flash, auto-resumes on stream end).
  - Converted `.fl-companion-sprite` running animation from main-thread `background-position` + `drop-shadow` to a pure-compositor `translate3d` `::before` layer, removed parent `filter: drop-shadow` from `[data-flandre-running-prism="1"]`, promoted `[data-chat-flow]::before` thinking Chibi to a shadow-free compositor layer during streaming, and suppressed bottom-edge SVG corner repaints on growing `[data-chat-flow]` (`|ΔH| === 0px`).
  - Replaced the 240Hz `200%`-wide streaming prism bar loop with a calm radiant `100%` prism bar (expanding to `200%` only during the 1.05s turn-completion sweep), flattened literary `:is(...)` rightmost selectors (`RecalcStyle 1.51×`), rAF-throttled `dockMo` with text-mutation filtering, and cancelled finished WAAPI patrol legs to prevent zombie animation retention.

### Fixed
- **WCAG AA Dark Tertiary Contrast**: Raised Dark `--dsw-alias-label-tertiary` from `#8E777E` (`4.49:1`) to `#968088` (**`5.06:1`** on `#1A1114`, **`4.99:1`** on `#1B1316`, **`4.72:1`** on `#22181C`).
- **Migration Durability & CSS Hygiene**: Persisted `v14 → v15` migrations immediately on initial load, guarded the legacy `parchmentChibiOpacity === 91` migration sentinel against clobbering explicit user values, removed 5 unused `--fl-*` CSS custom properties, and merged duplicate `${DARK}` blocks in `src/styles.js`.

---

## [0.4.3] - 2026-12-29

### Fixed
- **Top-Center Letterhead Crystal Wing Watermark (Zero Overlap with `载入历史…`)**: Relocated the subtle 7-crystal wing parchment watermark from top-left (`left 28px top 22px`, `92×43px`) to a symmetrical letterhead crest at `center top 14px` (`68×32px`) beneath the top gilded hairline, with a modest `+18px` top breathing inset (`padding-top: 44px`, preserved in `0%` clear mode so `64% ↔ 0%` and `90% ↔ 0%` maintain exact `|ΔH| === 0px`, and preserving `120px` in top-Chibi mode). Eliminates overlap with left-aligned `载入历史…` / status notices and right-aligned first user bubbles.

### Compatibility
- **Backward Compatibility Down to `@deepseek-ai/dsh@0.2.2-rc.5`**:
  - Added `getPreference` / `subscribePreference` to the plugin `themeApi` and introduced `useResolvedTheme(props.useTheme)` in `FlandreBottomBar`, `FlandreSettingsSection`, and `FlandreFloatingTuner`, preserving the native `props.useTheme` hook with zero extra subscriptions on `>=0.2.3-alpha.3` while seamlessly falling back to `ctx.theme.getTheme()` + `ctx.on('theme/change')` on `0.2.2-rc.5` and `0.2.3-alpha.2`.
  - Expanded `engines.dsh` using prerelease-aware semver ranges (`>=0.2.2-rc.5 <0.2.3-0 || >=0.2.3-alpha.2 <0.3.0-0 || >=0.3.0-rc.1 <0.4.0 || >=0.4.0-rc.1 <0.5.0`).

---

## [0.4.2] - 2026-12-28

### Fixed
- **DOM-Welded Pixel Flandre Composer Companion (`dy = 0px`)**: Re-architected `.fl-companion` from a `document.body`-mounted `position: fixed` element (which could detach or drift during multiline input growth, bottom stats capsule toggles, sidebar collapse/resize, or Hero ↔ Active session switches) into a `<span>` element physically welded inside the active composer card / Hero AGY tray (`position: absolute; top: -33px; left: 0`, `-34px` on `1px`-bordered Hero tray). Preserves 0 Hz GPU-compositor WAAPI patrol, Zen View zero-interception (`pointer-events: none`), strict zero-residual disable, and exact bottom toolbar padding (`> div:last-of-type`). Verified across 10 live transitions at exact `0px` vertical drift.

### Performance
- **5× Faster Live Hero MP4 Loading & Instant Day/Night Switching**:
  - Upgraded host `/flandre-media/*.mp4` route ([lib/index.js](./lib/index.js)) with a lazy `mtimeMs + size`-validated in-memory `Buffer` cache (eliminating per-request 64KB stream-pull overhead; cold serve `1,520.5 ms → 66.4 ms`, **22.9× faster**) and `Cache-Control: public, max-age=604800, immutable` for `?v=`-versioned URLs while keeping full HTTP 200/206/304/416/404/405 protocol compliance.
  - Reused the `<video>` element across cover switches (no `key={props.src}` teardown stall) with immediate `pause() + removeAttribute('src') + load()` hardware-decoder release on unmount, early `onLoadedData` reveal (`0.16s` dissolve), and idle `200 OK` HTTP cache pre-warming of the active cover, paired Day/Night twin MP4, and paired 2K static WebP — cutting first Dark → Light network time from `1,482 ms` to **`2.6 ms`** (`fromDisk: true`) and total visible startup from `~2.1 s` to **`~0.4 s`**.

### Docs
- Added the 2×2 showcase gallery of all 4 paired Day/Night 2K Hero character cover artworks directly in `README.md`.

---

## [0.4.1] - 2026-12-28

### Added
- **4 Symmetrical 1080p Soft-Glow Animated Hero Covers & Day/Night Twin Sync**:
  - Added Dark **`夜色甜点书屋`** (`hero-dark-patisserie.mp4` + `hero-dark-patisserie.webp`) paired with Light **`午后甜点书屋`** as the new default Day/Night streetscape twins, alongside **`CRYMACHINA 蓝夜圣殿`** ↔ **`晨光回廊`** sanctuary twins (removed static-only classic Hero cards so all 4 Hero presets are 1080p RIFE-smoothed soft-glow H.264 live covers).
  - Added per-card inline **`动态` / `2K 静态`** toggle in Tuner & Settings and automatic Day/Night twin alignment when switching themes.
- **Hero Live Atmosphere Canvas Layer (`src/atmosphere.js`)**: Scene-matched real-time Canvas effects — `midnight-rain` slant rain & ground puddle ripples (`夜色甜点书屋`), multi-lobed autumn maple & ivy leaves (`午后甜点书屋`), floating blue prism motes (`蓝夜圣殿`), and drifting sunbeams (`晨光回廊`) — auto-pausing cleanly when hidden, in Active Chat, or under `prefers-reduced-motion`.
- **Option A Hero Character Showcase & Cinematic Veil Dissolve**:
  - Bottom-docked liquid-glass composer stage (`heroShowcase`) giving full-height unobstructed framing to Flandre, paired with a top-right **`纯享观景`** Zen View toggle.
  - Crystal-clear `0%` Hero wash transitioning smoothly (`0.74s`) into the Active Chat reading veil when starting or opening a conversation.
- **AGY Slim Double-Shelled Frosted Cradle & SVG-Only Jewel Tinting**:
  - Redesigned the Hero workspace + mode + composer stack into a concentric AGY double-shelled frosted cradle (`::before`-isolated `backdrop-filter: blur(16px)` so floating dropdown popovers are never clipped or trapped).
  - Applied restrained SVG-only jewel tinting: Champagne Gold workspace folder, Scarlet Ruby mode icon, and 4-tier semantic permission shields (Emerald Read-Only / Azure Workspace-Write / Amber Ask-Review / Crimson Full-Access).
- **Streamlined Bottom Bar & B+C Liquid Glass Stats Capsule**: Removed duplicate bottom-bar mode badge and Flandre avatar, upgraded the running spinner to crimson, and unified the bottom stats cluster into a single Liquid Glass capsule with gold diamond dividers.
- **Independent Light Paper Defaults**: Split Light parchment opacity (`columnOpacityLight: 90%`) and soft pastel wash (`wallpaperWashLight: 76%`) from Dark (`64%` / `34%`) with deepened Light ink contrast (`prefsVersion: 14`).

### Performance
- **Eliminated Rapid-Scroll Long Tasks (`12/12` Rounds `0 LT`, `180–223 FPS`)**:
  - Replaced `109` of `113` `:has()` CSS selectors (`-96.5%`) with O(1) `data-fl-*` DOM anchors via `installStyleAnchors` (zero `[data-chat-flow]` subtree observation, with parent-level remount detection across workspace/session switches).
  - Collapsed 16 permission SVG rules into 4 CSS-variable-driven rules and scoped global SVG selectors to panels/settings.
  - Moved the `14px 0 0 14px` AGY left-rounded visual clip off the scrolling `[data-conversation-content]` container onto `.fl-canvas-wallpaper` + `pointer-events: none` border ring, eliminating per-frame non-rectangular HitTest/Paint clipping while keeping `will-change: scroll-position`.
- **Slashed Streaming `RecalcStyle` (`2.75×` → `1.30×`) & Zero-Hz Companion Patrol**:
  - Rewrote the pixel companion patrol loop from 240Hz JS `rAF` `el.style.transform` + 5Hz `getBoundingClientRect()` polling to pure GPU-compositor WAAPI `el.animate(...)` legs (`0` rAF ticks, `0` forced layouts during streaming).
  - Fixed `isAnySessionRunning` to fast-return on DSH store snapshots and exclude held `[data-chat-running][data-holding]` idle indicators.

### Fixed
- **Strict Zero-Residual Theme Disable (`P0-2`)**: Pausing the theme now fully detaches `<style data-dsh-theme-flandre="1">` (keeping static UI controls in a separate zero-host-selector `<style data-dsh-theme-flandre-ui="1">`), removes `.fl-prism-bar` / `.fl-companion` / `.fl-click-splash-host` / all `data-fl-*` anchors, and guards background polling, visibility, and running-whale hooks (`0` attribute/style leaks during both idle and active streaming).
- **Zen View Companion Click-Through (`P2`)**: Defaulted `.fl-companion` to `pointer-events: none` (enabled only when `[data-visible="1"]`), added explicit Zen View CSS override, and fixed `[data-phase="hero"|"active"]` detection so the hidden companion never intercepts clicks in `纯享观景`.
- **Black Cat Blink Ghosting & Mode Dropdown Re-Open**: Eliminated frame ghosting on the Patisserie black cat and ensured `::before` cradle glass never interferes with Mode/Folder/Permission dropdown reopen states.

---

## [0.4.0] - 2026-12-27

### Added
- **Optical Liquid Crystal Glass Sidebar**: Replaced flat tinted sidebar pills with 5-layer zero-readback optical crystal glass (`+ 新会话`, active session rows, active function panels, hover glass glints), paired with a Fluent 2 luminous pure-gold vertical indicator bar (`#F4C96B` Dark / `#D49B2A` Light), warm champagne-gold active panel icons, and live coupling to the `左侧栏毛玻璃胶囊亮度` tuner slider.
- **Visual Gallery Cards in Tuner & Settings**: Upgraded wallpaper and Chibi selectors from plain text pills to `16:10` visual thumbnail cards (`动态` / frosted `跟随首页` / `✓` badges), sticker showcase grids, gold diamond section headers, and modern pill switches inside a roomier `396px` drawer.
- **3-Bat Perspective Flapping Flock**: Replaced the spinning rainbow prism running indicator with a 6-frame GPU-compositor minimalist Scarlet Devil Mansion 3-bat perspective flock (staggered wingbeat phases, zero main-thread repaints, auto-pauses when hidden, freezes cleanly under `prefers-reduced-motion`).
- **Flandre Hollow-Spade Demon-Tail Staff Cursor**: Custom `32×32` vector Lævateinn / clock-hand hollow-spade staff cursor (`-30°` ergonomic tilt, exact `(5, 2)` tip hotspot, semantic preservation over inputs/text/resize handles).
- **Native DSH SVG Theme Harmonization**: Harmonized native DSH empty-state illustrations (`ScheduleEmptyIllustration`), drag-and-drop upload overlay cards, file type icons, plugin marketplace artworks, `ContextMeter` occupancy ring, and champagne-gold workspace folder icons.
- **Seamless Bottom Stats Scrim**: Added edge-to-edge bottom dark/warm feather scrims synchronized across `[data-composer-seat]` and the right scrollbar gutter for crisp stats legibility over animated wallpapers.

### Changed
- **Gilded Serif `Scarlet` Wordmark**: Switched the top-left brand wordmark to classical serif typography (`Palatino Linotype / Palatino / Book Antiqua / Baskerville / Garamond / Georgia`) with metallic gold/garnet foil finish and removed the redundant `红魔馆` pill badge.
- **Decoupled User Image & Text Framing**: Scoped the Scarlet velvet border strictly to `[data-message-bubble]` so uploaded images in `[data-message-attachments]` float independently right-aligned in sleek `14px` gold-rimmed gallery frames without empty outer boxes.
- **Compact Turn-Process Summary Pill**: Redesigned completed turn headers (`已完成，用时 XX ∨`) into compact liquid crystal pills with a leading pure-gold diamond (`◆`), generous padding, and a trailing fading gold hairline; added breathable padding to low-opacity thinking chains and tool rows.
- **Top-Left Crystal Wing Watermark**: Relocated the subtle 7-crystal wing parchment watermark from top-right to top-left (`left 28px top 22px`) so it never overlaps the right-aligned first user message and diagonally balances the bottom-right Chibi companion.
- **1080p High-Refresh-Rate GPU Scroll Optimization**: Promoted transparent `[data-conversation-scroll]` via `will-change: scroll-position`, defaulted `columnBlur` to `0px` (auto-migrated via `prefsVersion: 7`), shrank the Chibi pseudo-element box ~1,000×, and removed per-frame `backdrop-filter` readbacks on sticky composer / sidebar pills — lifting 1080p continuous scroll from `40.3 FPS` to **`157+ FPS`** (exceeding vanilla DSH's `113.6 FPS`) and speeding up long-conversation upward scrolling by **2.4×**.

### Fixed
- **Desktop Pet (`dsh-whale-widget`) Coexistence**: Prevented capture-phase click hijacking over `.fl-tuner-drawer` buttons (`z-index` layering + `dshwv-custmenu` compatibility class with size guards) without modifying `dsh-whale-widget`.
- **Sidebar Nav Alignment & Paint Inset**: Converted DSH's `3px` transparent `border-inline` paint inset into `margin-inline` in wide mode (eliminating the `3px` shadow moat) and unified `插件 / 自动化任务 / 更多` icons onto the exact same vertical axis while preserving collapsed rail `12px` spacing.

---

## [0.3.3] - 2026-12-27

### Fixed
- Removed redundant scroll listener in `effects.js` (`0` scroll long tasks, native-level `26%` scroll CPU).
- Preserved native sticky bottom composer seat and locked the pixel Flandre companion's vertical anchor during scroll and dock changes.

---

## [0.3.2] - 2026-12-27

### Added
- Full compatibility with `@deepseek-ai/dsh` **`0.4.0-rc.1`** alongside `0.3.x`.

### Fixed
- Eliminated GPU `backdrop-filter` explosion (`238 → 2`) and `+2108px` layout jumps when dragging reading-paper opacity toward `0%`.
- Elevated nested `[data-width-handle]` to `z-index: 6` so left/right conversation column width dragging hits cleanly.
- Cleaned up all CSS root variables and attributes on theme disable/dispose.

---

## [0.3.1] - 2026-12-27

### Fixed
- Fixed floating tuner drawer positioning and isolated sidebar Chibi (idle-only) vs parchment Chibi (idle/thinking dual-state).
- Stabilized turn-end collapse transitions to eliminate background flashing.

---

## [0.3.0] - 2026-12-27

### Added
- Initial public npm & GitHub release of `dsh-theme-flandre` (`dsh.client` standard architecture): AGY inset left-rounded canvas, independent Hero & Active Chat wallpaper galleries (60-fps animated blood-moon lake & rose-window hall), dual Chibi companions, die-cut Flandre avatar icon, Gothic ornaments, `shell.bottom` 24px status bar, native Settings section, `pixel-whale` shield with Touhou track quotes, and 0 Hz idle pixel companion.
