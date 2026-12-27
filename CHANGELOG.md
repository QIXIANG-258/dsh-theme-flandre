# Changelog

All notable changes to `dsh-theme-flandre` are documented in this file.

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
