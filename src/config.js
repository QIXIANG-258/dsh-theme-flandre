/**
 * dsh-theme-flandre — Settings store & persistence (v0.3).
 *
 * Manages:
 *  - Independent Hero (character showcase) & Active Chat (blood-moon lake / scenery) wallpaper galleries
 *  - Parchment Chibi Flandre companion (idle tea <-> AI thinking magic dual-state) & style switcher
 *  - Antigravity floating layout, 0-100% surface opacity, Gothic ornaments, native DSH slots, and live tuner state
 */

export const STORAGE_KEY = 'dsh.theme.flandre.v1'
const LAYOUT_WIDTHS_KEY = 'dsh.layout.widths'
const CHAT_CONTENT_WIDTH_KEY = 'dsh.conversation.contentWidth'

export const HERO_DARK_PRESETS = [
  {
    id: 'crymachina',
    label: 'CRYMACHINA 蓝夜圣殿',
    file: 'hero-dark-crymachina.webp',
    videoFile: 'hero-dark-crymachina.mp4',
    pos: 'right center',
  },
  {
    id: 'patisserie',
    label: '夜色甜点书屋',
    file: 'hero-dark-patisserie.webp',
    videoFile: 'hero-dark-patisserie.mp4',
    pos: '46% 36%',
  },
  { id: 'classic', label: '经典 · 露台夜湖', file: 'wallpaper-dark.webp', pos: 'right center', wide: true, sub: '经典 2K 静态插画' },
]

export const HERO_LIGHT_PRESETS = [
  {
    id: 'colonnade',
    label: '晨光回廊（默认）',
    file: 'hero-light-colonnade.webp',
    videoFile: 'hero-light-colonnade.mp4',
    pos: '76% 34%',
  },
  {
    id: 'patisserie',
    label: '午后甜点书屋',
    file: 'hero-light-patisserie.webp',
    videoFile: 'hero-light-patisserie.mp4',
    pos: '46% 36%',
  },
  { id: 'classic', label: '经典 · 雾湖白玫瑰', file: 'wallpaper-light.webp', pos: 'right center', wide: true, sub: '经典 2K 静态插画' },
]

export const CHAT_DARK_PRESETS = [
  { id: 'bloodmoon-agy', label: '血月雾湖 · AGY 动态', file: 'chat-dark-bloodmoon-agy.webp', pixel: false },
  { id: 'hall-agy', label: '玫瑰窗大殿 · AGY 动态', file: 'chat-dark-hall-agy.webp', pixel: false },
  { id: 'same-as-hero', label: '跟随首页人物壁纸', file: null, pixel: false },
]

export const CHAT_LIGHT_PRESETS = [
  { id: 'hall-agy', label: '玫瑰窗大殿 · AGY 经典', file: 'chat-light-hall-agy.webp', pixel: false },
  { id: 'same-as-hero', label: '跟随首页人物壁纸', file: null, pixel: false },
]

export const CHIBI_STYLE_PRESETS = [
  { id: 'chibi-kazu', label: '捧茶端坐 · Kazutake（默认）', idle: 'chibi-idle-kazu.webp', think: 'chibi-think-kazu.webp' },
  { id: 'books-kazu', label: '抱书仰望 · Kazutake', idle: 'chibi-parchment-books.webp', think: 'chibi-think-kazu.webp' },
  { id: 'classic', label: '经典二头身贴纸', idle: 'sticker.webp', think: 'sticker.webp' },
]

export const PARCHMENT_CHIBI_PRESETS = [
  { id: 'books-kazu', label: '抱书仰望 · 端立低翼（默认）', idle: 'chibi-parchment-books.webp', think: 'chibi-think-kazu.webp' },
  { id: 'books-stand-kazu', label: '抱书右倾 · 俏皮侧身', idle: 'chibi-parchment-books-stand.webp', think: 'chibi-think-kazu.webp' },
  { id: 'chibi-kazu', label: '捧茶端坐 · Kazutake', idle: 'chibi-idle-kazu.webp', think: 'chibi-think-kazu.webp' },
  { id: 'classic', label: '经典二头身贴纸', idle: 'sticker.webp', think: 'sticker.webp' },
]

export const HERO_HEADLINE_PRESETS = [
  { label: 'U.N. Owen', headline: 'U.N. Owen Was Her?', badge: '495 Years' },
  { label: '亡き王女', headline: 'Septette for the Dead Princess', badge: 'Scarlet' },
  { label: '百年祭', headline: '魔法少女たちの百年祭', badge: '红魔馆' },
  { label: '绯夜红魔馆', headline: '绯夜红魔馆', badge: 'Scarlet' },
]

export const HERO_QUOTE_PRESETS = [
  '「四百九十五年的午后，今天想一起玩些什么？」',
  '「来玩吧，今晚的红魔馆只属于我们。」',
  '「七彩的羽翼，为你映亮这一刻的灵感。」',
  '「不许偷懒哦，芙兰会一直在旁边看着的。」',
]

export const PLACEHOLDER_PRESETS = [
  '要和芙兰一起玩什么呢？描述想法，或输入 / 调用指令、@ 引用文件…',
  '在红魔馆地下室写下你的灵感，/ 指令、@ 文件或对话…',
  '四百九十五年的午后开始了，今天想一起构建什么？',
]

const VALID_HERO_DARK = new Set(HERO_DARK_PRESETS.map((x) => x.id))
const VALID_HERO_LIGHT = new Set(HERO_LIGHT_PRESETS.map((x) => x.id))
const VALID_CHAT_DARK = new Set(CHAT_DARK_PRESETS.map((x) => x.id))
const VALID_CHAT_LIGHT = new Set(CHAT_LIGHT_PRESETS.map((x) => x.id))
const VALID_CHIBI = new Set(CHIBI_STYLE_PRESETS.map((x) => x.id))
const VALID_PARCHMENT_CHIBI = new Set(PARCHMENT_CHIBI_PRESETS.map((x) => x.id))

export const DEFAULT_SETTINGS = Object.freeze({
  prefsVersion: 13,
  enabled: true,
  // Wallpaper galleries (Hero character spotlight vs Active Chat blood-moon lake)
  wallpaperEnabled: true,
  heroShowcase: true,
  heroDarkWallpaper: 'crymachina',
  heroDarkAnimated: true,
  heroLightWallpaper: 'colonnade',
  heroLightAnimated: true,
  chatDarkWallpaper: 'bloodmoon-agy',
  chatLightWallpaper: 'hall-agy',
  floatingSidebar: true,
  wallpaperWashDark: 34,
  wallpaperWashLight: 76,
  wallpaperBlur: 0,
  strongContrast: false,
  // Translucent surfaces (0-100%; Dark & Light parchment opacity stored independently)
  columnOpacity: 64,
  columnOpacityLight: 90,
  columnBlur: 0,
  columnMaxWidth: 780,
  sidebarOpacity: 78,
  sidebarWidth: 0,
  composerOpacity: 84,
  // Hero custom quote, headline & blank-session placeholder
  hideHomeWhale: true,
  useCustomHeroHeadline: true,
  heroHeadline: HERO_HEADLINE_PRESETS[0].headline,
  heroBadge: HERO_HEADLINE_PRESETS[0].badge,
  showHeroQuote: true,
  heroQuote: HERO_QUOTE_PRESETS[0],
  useCustomPlaceholder: true,
  customPlaceholder: PLACEHOLDER_PRESETS[0],
  // Native DSH slots (B1 + B2)
  showBottomBar: true,
  useFlandreBrand: true,
  // Parchment Chibi & Left Sidebar Chibi Styles (independent poses, idle <-> AI thinking magic)
  chibiStyle: 'chibi-kazu',
  parchmentChibiStyle: 'books-kazu',
  parchmentChibiMode: 'bottom', // 'off' | 'bottom' | 'top'
  parchmentChibiOpacity: 91,    // 25 - 100%
  parchmentWatermark: true,
  // Flandre signature decorations & interactions
  showHeroAtmosphere: true,
  showPrismBar: true,
  showOrnaments: true,
  ornamentStrength: 'medium', // 'subtle' | 'medium' | 'rich'
  showComposerOrnaments: true,
  showStickerSidebar: true,
  showStickerHero: false,
  showCompanion: true,
  clickSplashMode: 'blank', // 'off' | 'blank' | 'all'
  useCustomCursor: true,
})

function clampNum(value, min, max, fallback) {
  const n = Number(value)
  if (!Number.isFinite(n)) return fallback
  return Math.max(min, Math.min(max, Math.round(n)))
}

export function sanitizeSettings(raw) {
  const src = raw && typeof raw === 'object' ? raw : {}
  const d = DEFAULT_SETTINGS

  let splashMode = d.clickSplashMode
  if (src.clickSplashMode === 'off' || src.clickSplashMode === 'blank' || src.clickSplashMode === 'all') {
    splashMode = src.clickSplashMode
  } else if (typeof src.enableClickSplash === 'boolean') {
    splashMode = src.enableClickSplash ? 'blank' : 'off'
  }

  return {
    prefsVersion: d.prefsVersion,
    enabled: typeof src.enabled === 'boolean' ? src.enabled : d.enabled,
    wallpaperEnabled: typeof src.wallpaperEnabled === 'boolean' ? src.wallpaperEnabled : d.wallpaperEnabled,
    heroShowcase: typeof src.heroShowcase === 'boolean' ? src.heroShowcase : d.heroShowcase,
    heroDarkWallpaper: VALID_HERO_DARK.has(src.heroDarkWallpaper) ? src.heroDarkWallpaper : d.heroDarkWallpaper,
    heroDarkAnimated: typeof src.heroDarkAnimated === 'boolean' ? src.heroDarkAnimated : d.heroDarkAnimated,
    heroLightWallpaper: VALID_HERO_LIGHT.has(src.heroLightWallpaper) ? src.heroLightWallpaper : d.heroLightWallpaper,
    heroLightAnimated: typeof src.heroLightAnimated === 'boolean' ? src.heroLightAnimated : d.heroLightAnimated,
    chatDarkWallpaper: VALID_CHAT_DARK.has(src.chatDarkWallpaper) ? src.chatDarkWallpaper : d.chatDarkWallpaper,
    chatLightWallpaper: VALID_CHAT_LIGHT.has(src.chatLightWallpaper) ? src.chatLightWallpaper : d.chatLightWallpaper,
    floatingSidebar: typeof src.floatingSidebar === 'boolean' ? src.floatingSidebar : d.floatingSidebar,
    wallpaperWashDark: clampNum(src.wallpaperWashDark, 0, 95, d.wallpaperWashDark),
    wallpaperWashLight: clampNum(src.wallpaperWashLight, 0, 95, d.wallpaperWashLight),
    wallpaperBlur: clampNum(src.wallpaperBlur, 0, 16, d.wallpaperBlur),
    strongContrast: typeof src.strongContrast === 'boolean' ? src.strongContrast : d.strongContrast,
    columnOpacity: clampNum(src.columnOpacity, 0, 100, d.columnOpacity),
    columnOpacityLight: clampNum(src.columnOpacityLight, 0, 100, d.columnOpacityLight),
    columnBlur: clampNum(src.columnBlur, 0, 20, d.columnBlur),
    columnMaxWidth: src.columnMaxWidth === 0 ? 0 : clampNum(src.columnMaxWidth, 640, 1280, d.columnMaxWidth),
    sidebarOpacity: clampNum(src.sidebarOpacity, 0, 100, d.sidebarOpacity),
    sidebarWidth: src.sidebarWidth === 0 ? 0 : clampNum(src.sidebarWidth, 220, 400, d.sidebarWidth),
    composerOpacity: clampNum(src.composerOpacity, 20, 100, d.composerOpacity),
    hideHomeWhale: typeof src.hideHomeWhale === 'boolean' ? src.hideHomeWhale : d.hideHomeWhale,
    useCustomHeroHeadline:
      typeof src.useCustomHeroHeadline === 'boolean' ? src.useCustomHeroHeadline : d.useCustomHeroHeadline,
    heroHeadline: typeof src.heroHeadline === 'string' && src.heroHeadline.trim() !== ''
      ? src.heroHeadline.slice(0, 64)
      : d.heroHeadline,
    heroBadge: typeof src.heroBadge === 'string'
      ? src.heroBadge.slice(0, 24)
      : d.heroBadge,
    showHeroQuote: typeof src.showHeroQuote === 'boolean' ? src.showHeroQuote : d.showHeroQuote,
    heroQuote: typeof src.heroQuote === 'string' && src.heroQuote.trim() !== ''
      ? src.heroQuote.slice(0, 80)
      : d.heroQuote,
    useCustomPlaceholder: typeof src.useCustomPlaceholder === 'boolean' ? src.useCustomPlaceholder : d.useCustomPlaceholder,
    customPlaceholder: typeof src.customPlaceholder === 'string' && src.customPlaceholder.trim() !== ''
      ? src.customPlaceholder.slice(0, 80)
      : d.customPlaceholder,
    showBottomBar: typeof src.showBottomBar === 'boolean' ? src.showBottomBar : d.showBottomBar,
    useFlandreBrand: typeof src.useFlandreBrand === 'boolean' ? src.useFlandreBrand : d.useFlandreBrand,
    chibiStyle: VALID_CHIBI.has(src.chibiStyle) ? src.chibiStyle : d.chibiStyle,
    parchmentChibiStyle: VALID_PARCHMENT_CHIBI.has(src.parchmentChibiStyle) ? src.parchmentChibiStyle : d.parchmentChibiStyle,
    parchmentChibiMode:
      src.parchmentChibiMode === 'off' || src.parchmentChibiMode === 'bottom' || src.parchmentChibiMode === 'top'
        ? src.parchmentChibiMode
        : d.parchmentChibiMode,
    parchmentChibiOpacity: clampNum(src.parchmentChibiOpacity, 25, 100, d.parchmentChibiOpacity),
    parchmentWatermark: typeof src.parchmentWatermark === 'boolean' ? src.parchmentWatermark : d.parchmentWatermark,
    showHeroAtmosphere: typeof src.showHeroAtmosphere === 'boolean' ? src.showHeroAtmosphere : d.showHeroAtmosphere,
    showPrismBar: typeof src.showPrismBar === 'boolean' ? src.showPrismBar : d.showPrismBar,
    showOrnaments: typeof src.showOrnaments === 'boolean' ? src.showOrnaments : d.showOrnaments,
    ornamentStrength:
      src.ornamentStrength === 'subtle' || src.ornamentStrength === 'medium' || src.ornamentStrength === 'rich'
        ? src.ornamentStrength
        : d.ornamentStrength,
    showComposerOrnaments:
      typeof src.showComposerOrnaments === 'boolean' ? src.showComposerOrnaments : d.showComposerOrnaments,
    showStickerSidebar: typeof src.showStickerSidebar === 'boolean' ? src.showStickerSidebar : d.showStickerSidebar,
    showStickerHero: typeof src.showStickerHero === 'boolean' ? src.showStickerHero : d.showStickerHero,
    showCompanion: typeof src.showCompanion === 'boolean' ? src.showCompanion : d.showCompanion,
    clickSplashMode: splashMode,
    useCustomCursor: typeof src.useCustomCursor === 'boolean' ? src.useCustomCursor : d.useCustomCursor,
  }
}

export function createThemeStore() {
  let state = { ...DEFAULT_SETTINGS }
  let isFirstInstall = true
  let drawerOpen = false
  let aiRunning = false
  let lastNonZeroColOpacityDark = DEFAULT_SETTINGS.columnOpacity
  let lastNonZeroColOpacityLight = DEFAULT_SETTINGS.columnOpacityLight
  const listeners = new Set()
  const uiListeners = new Set()
  const runListeners = new Set()

  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
    if (saved) {
      isFirstInstall = false
      const parsed = JSON.parse(saved)
      // Upgrade earlier saved profiles cleanly once while preserving custom sliders
      if (parsed && typeof parsed === 'object') {
        const ver = Number(parsed.prefsVersion || 0)
        if (ver < 3) {
          parsed.heroDarkWallpaper = DEFAULT_SETTINGS.heroDarkWallpaper
          parsed.heroLightWallpaper = DEFAULT_SETTINGS.heroLightWallpaper
          parsed.chatDarkWallpaper = DEFAULT_SETTINGS.chatDarkWallpaper
        }
        if (ver < 4) {
          parsed.parchmentChibiStyle = DEFAULT_SETTINGS.parchmentChibiStyle
        }
        if (ver < 5) {
          parsed.columnOpacity = DEFAULT_SETTINGS.columnOpacity
          parsed.columnBlur = DEFAULT_SETTINGS.columnBlur
          parsed.parchmentChibiOpacity = DEFAULT_SETTINGS.parchmentChibiOpacity
        }
        if (ver < 6) {
          if (!VALID_CHAT_LIGHT.has(parsed.chatLightWallpaper)) {
            parsed.chatLightWallpaper = DEFAULT_SETTINGS.chatLightWallpaper
          }
        }
        if (ver < 7 && parsed.columnBlur === 3) {
          // Upgrade legacy 3px default column blur to 0px so long conversations scroll 2.4x faster without backdrop-filter lag
          parsed.columnBlur = 0
        }
        if (ver < 8 && parsed.heroLightWallpaper === 'classic') {
          // Upgrade legacy single-option light hero wallpaper to the new Patisserie & Bookshop cover
          parsed.heroLightWallpaper = DEFAULT_SETTINGS.heroLightWallpaper
        }
        if (ver < 11 && parsed.wallpaperWashLight === 30) {
          // Upgrade legacy 30% light chat wash to 76% high-key pastel wash (Scheme 3) so text stays crisp even at 0% paper
          parsed.wallpaperWashLight = DEFAULT_SETTINGS.wallpaperWashLight
        }
        if (ver < 12 && (parsed.heroLightWallpaper === 'patisserie' || parsed.heroLightWallpaper === 'classic')) {
          // Promote new Sunlit Colonnade (0.65x H.264 optical-flow live cover) as Light Hero default
          parsed.heroLightWallpaper = DEFAULT_SETTINGS.heroLightWallpaper
        }
        parsed.prefsVersion = DEFAULT_SETTINGS.prefsVersion
      }
      state = sanitizeSettings(parsed)
    }
    if (state.columnOpacity > 0) lastNonZeroColOpacityDark = state.columnOpacity
    if (state.columnOpacityLight > 0) lastNonZeroColOpacityLight = state.columnOpacityLight
  } catch {
    state = { ...DEFAULT_SETTINGS }
  }

  function persist() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      }
    } catch {
      // ignore
    }
  }

  function syncDshSidebarPreference(widthPx) {
    if (!widthPx || widthPx < 220) return
    try {
      if (typeof localStorage === 'undefined') return
      const raw = localStorage.getItem(LAYOUT_WIDTHS_KEY)
      const parsed = raw ? JSON.parse(raw) : {}
      if (parsed && typeof parsed === 'object') {
        parsed.sidebar = Math.max(264, Math.min(420, widthPx))
        localStorage.setItem(LAYOUT_WIDTHS_KEY, JSON.stringify(parsed))
      }
    } catch {
      // ignore
    }
  }

  function emit() {
    for (const fn of listeners) {
      try { fn(state) } catch { /* isolate */ }
    }
  }

  function emitUi() {
    for (const fn of uiListeners) {
      try { fn(drawerOpen) } catch { /* isolate */ }
    }
  }

  function emitRun() {
    for (const fn of runListeners) {
      try { fn(aiRunning) } catch { /* isolate */ }
    }
  }

  return {
    isFirstInstall: () => isFirstInstall,
    markInitialized() {
      isFirstInstall = false
      persist()
    },
    getSettings: () => state,
    updateSettings(partial) {
      const next = sanitizeSettings({ ...state, ...partial })
      if (next.columnOpacity > 0) lastNonZeroColOpacityDark = next.columnOpacity
      if (next.columnOpacityLight > 0) lastNonZeroColOpacityLight = next.columnOpacityLight
      state = next
      if (partial && 'sidebarWidth' in partial && next.sidebarWidth > 0) {
        syncDshSidebarPreference(next.sidebarWidth)
      }
      if (partial && 'columnMaxWidth' in partial) {
        // Clear any prior native drag width so slider changes take immediate visual effect;
        // subsequent native edge drags still override via --dsh-chat-user-width cleanly.
        try { localStorage.removeItem(CHAT_CONTENT_WIDTH_KEY) } catch {}
        if (typeof document !== 'undefined') {
          for (const el of document.querySelectorAll('[data-conversation-content]')) {
            el.style.removeProperty('--dsh-chat-user-width')
          }
        }
      }
      persist()
      emit()
      return state
    },
    toggleClearPaper(isDark = true) {
      if (isDark) {
        const target = state.columnOpacity === 0 ? (lastNonZeroColOpacityDark || DEFAULT_SETTINGS.columnOpacity) : 0
        return this.updateSettings({ columnOpacity: target })
      }
      const target = state.columnOpacityLight === 0 ? (lastNonZeroColOpacityLight || DEFAULT_SETTINGS.columnOpacityLight) : 0
      return this.updateSettings({ columnOpacityLight: target })
    },
    resetSettings() {
      state = { ...DEFAULT_SETTINGS }
      lastNonZeroColOpacityDark = DEFAULT_SETTINGS.columnOpacity
      lastNonZeroColOpacityLight = DEFAULT_SETTINGS.columnOpacityLight
      persist()
      emit()
      return state
    },
    subscribe(fn) {
      listeners.add(fn)
      return () => { listeners.delete(fn) }
    },
    isDrawerOpen: () => drawerOpen,
    setDrawerOpen(open) {
      const next = Boolean(open)
      if (next === drawerOpen) return
      drawerOpen = next
      emitUi()
    },
    toggleDrawer() {
      drawerOpen = !drawerOpen
      emitUi()
    },
    subscribeUi(fn) {
      uiListeners.add(fn)
      return () => { uiListeners.delete(fn) }
    },
    isAiRunning: () => aiRunning,
    setAiRunning(running) {
      const next = Boolean(running)
      if (next === aiRunning) return
      aiRunning = next
      emitRun()
    },
    subscribeRunning(fn) {
      runListeners.add(fn)
      return () => { runListeners.delete(fn) }
    },
  }
}
