/**
 * dsh-theme-flandre — Settings store & persistence (v0.3).
 *
 * Manages:
 *  - Independent Hero (character showcase) & Active Chat (blood-moon lake / scenery) wallpaper galleries
 *  - Parchment Chibi Flandre companion (idle tea <-> AI thinking magic dual-state) & style switcher
 *  - Antigravity floating layout, 0-100% surface opacity, Gothic ornaments, native DSH slots, and live tuner state
 */

export const STORAGE_KEY = 'dsh.theme.flandre.v1'
const PRESET_ANCHOR_KEY = 'dsh.theme.flandre.presetAnchor.v1'
const LAYOUT_WIDTHS_KEY = 'dsh.layout.widths'
const CHAT_CONTENT_WIDTH_KEY = 'dsh.conversation.contentWidth'

export const HERO_DARK_PRESETS = [
  {
    id: 'patisserie',
    pairLight: 'patisserie',
    label: '夜色甜点书屋（默认）',
    file: 'hero-dark-patisserie.webp',
    videoFile: 'hero-dark-patisserie.mp4',
    pos: '46% 36%',
  },
  {
    id: 'crymachina',
    pairLight: 'colonnade',
    label: 'CRYMACHINA 蓝夜圣殿',
    file: 'hero-dark-crymachina.webp',
    videoFile: 'hero-dark-crymachina.mp4',
    pos: 'right center',
  },
]

export const HERO_LIGHT_PRESETS = [
  {
    id: 'patisserie',
    pairDark: 'patisserie',
    label: '午后甜点书屋（默认）',
    file: 'hero-light-patisserie.webp',
    videoFile: 'hero-light-patisserie.mp4',
    pos: '46% 36%',
  },
  {
    id: 'colonnade',
    pairDark: 'crymachina',
    label: '晨光回廊',
    file: 'hero-light-colonnade.webp',
    videoFile: 'hero-light-colonnade.mp4',
    pos: '76% 34%',
  },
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

export const HERO_HEADLINE_DARK_PRESETS = [
  { label: 'U.N. Owen', headline: 'U.N. Owen Was Her?', badge: '495 Years' },
  { label: '亡き王女', headline: 'Septette for the Dead Princess', badge: 'Nocturne' },
  { label: '绯夜红魔馆', headline: '绯夜红魔馆', badge: 'Scarlet' },
  { label: '蓝夜圣殿', headline: 'Scarlet Sanctuary', badge: 'Midnight' },
]

export const HERO_HEADLINE_LIGHT_PRESETS = [
  { label: '百年祭', headline: '魔法少女たちの百年祭', badge: 'Afternoon Tea' },
  { label: 'U.N. Owen', headline: 'U.N. Owen Was Her?', badge: 'Scarlet Tea' },
  { label: '午后书屋', headline: '午后红魔馆', badge: 'Patisserie' },
  { label: '晨光回廊', headline: 'Sunlit Colonnade', badge: 'Daylight' },
]

export const HERO_QUOTE_DARK_PRESETS = [
  '「细雨漫过红魔馆的夜，今晚想一起玩些什么？」',
  '「来玩吧，今晚的红魔馆只属于我们。」',
  '「七彩的羽翼，为你映亮这一刻的夜色。」',
  '「不许熬夜偷懒哦，芙兰会一直在旁边看着的。」',
]

export const HERO_QUOTE_LIGHT_PRESETS = [
  '「四百九十五年的午后，今天想一起玩些什么？」',
  '「午后茶会开始啦，今天有什么好玩的主意？」',
  '「阳光落进回廊的这一刻，灵感也亮起来了。」',
  '「不许偷懒哦，芙兰会陪你把今天写完的。」',
]

export const PLACEHOLDER_DARK_PRESETS = [
  '雨夜的红魔馆里想和芙兰玩什么呢？描述想法，或输入 / 指令、@ 引用文件…',
  '在红魔馆地下室写下你的灵感，/ 指令、@ 文件或对话…',
  '七彩水晶点亮夜色了，今晚想一起构建什么？',
]

export const PLACEHOLDER_LIGHT_PRESETS = [
  '午后茶会开始了，想和芙兰一起构建什么？输入 / 指令、@ 引用文件…',
  '在阳光回廊写下你的想法，/ 指令、@ 文件或对话…',
  '四百九十五年的午后开始了，今天想和芙兰玩点什么？',
]

export const ATMOSPHERE_PRESETS = Object.freeze([
  {
    id: 'scenic',
    label: '通透赏景',
    desc: '轻透赏画',
    dark: {
      wallpaperEnabled: true,
      heroShowcase: true,
      showHeroAtmosphere: true,
      strongContrast: false,
      columnOpacity: 24,
      columnBlur: 0,
      wallpaperWashDark: 16,
      wallpaperBlur: 0,
      composerOpacity: 72,
      sidebarOpacity: 68,
      showOrnaments: true,
      ornamentStrength: 'medium',
    },
    light: {
      wallpaperEnabled: true,
      heroShowcaseLight: true,
      showHeroAtmosphereLight: true,
      strongContrastLight: false,
      columnOpacityLight: 48,
      columnBlur: 0,
      wallpaperWashLight: 54,
      wallpaperBlurLight: 0,
      composerOpacityLight: 78,
      sidebarOpacityLight: 74,
      showOrnaments: true,
      ornamentStrengthLight: 'medium',
    },
  },
  {
    id: 'balanced',
    label: '平衡日常',
    desc: '默认均衡',
    dark: {
      wallpaperEnabled: true,
      heroShowcase: true,
      showHeroAtmosphere: true,
      strongContrast: false,
      columnOpacity: 64,
      columnBlur: 0,
      wallpaperWashDark: 34,
      wallpaperBlur: 0,
      composerOpacity: 84,
      sidebarOpacity: 78,
      showOrnaments: true,
      ornamentStrength: 'medium',
    },
    light: {
      wallpaperEnabled: true,
      heroShowcaseLight: true,
      showHeroAtmosphereLight: true,
      strongContrastLight: false,
      columnOpacityLight: 90,
      columnBlur: 0,
      wallpaperWashLight: 76,
      wallpaperBlurLight: 0,
      composerOpacityLight: 88,
      sidebarOpacityLight: 84,
      showOrnaments: true,
      ornamentStrengthLight: 'medium',
    },
  },
  {
    id: 'focus',
    label: '专注长文',
    desc: '沉稳护眼',
    dark: {
      wallpaperEnabled: true,
      heroShowcase: false,
      showHeroAtmosphere: false,
      strongContrast: true,
      columnOpacity: 92,
      columnBlur: 0,
      wallpaperWashDark: 58,
      wallpaperBlur: 6,
      composerOpacity: 94,
      sidebarOpacity: 90,
      showOrnaments: true,
      ornamentStrength: 'subtle',
    },
    light: {
      wallpaperEnabled: true,
      heroShowcaseLight: false,
      showHeroAtmosphereLight: false,
      strongContrastLight: true,
      columnOpacityLight: 96,
      columnBlur: 0,
      wallpaperWashLight: 86,
      wallpaperBlurLight: 4,
      composerOpacityLight: 94,
      sidebarOpacityLight: 92,
      showOrnaments: true,
      ornamentStrengthLight: 'subtle',
    },
  },
])

export function getAtmospherePresetPatch(presetId, isDark) {
  const preset = ATMOSPHERE_PRESETS.find((x) => x.id === presetId)
  if (!preset) return null
  return isDark ? { ...preset.dark } : { ...preset.light }
}

export function detectAtmospherePreset(settings, isDark) {
  if (!settings || typeof settings !== 'object') return ''
  for (let i = 0; i < ATMOSPHERE_PRESETS.length; i++) {
    const preset = ATMOSPHERE_PRESETS[i]
    const patch = isDark ? preset.dark : preset.light
    const keys = Object.keys(patch)
    let matched = true
    for (let j = 0; j < keys.length; j++) {
      const k = keys[j]
      if (settings[k] !== patch[k]) {
        matched = false
        break
      }
    }
    if (matched) return preset.id
  }
  return ''
}

const LEGACY_V14_QUOTE = '「四百九十五年的午后，今天想一起玩些什么？」'
const LEGACY_V14_PLACEHOLDER = '要和芙兰一起玩什么呢？描述想法，或输入 / 调用指令、@ 引用文件…'

const VALID_HERO_DARK = new Set(HERO_DARK_PRESETS.map((x) => x.id))
const VALID_HERO_LIGHT = new Set(HERO_LIGHT_PRESETS.map((x) => x.id))
const VALID_CHAT_DARK = new Set(CHAT_DARK_PRESETS.map((x) => x.id))
const VALID_CHAT_LIGHT = new Set(CHAT_LIGHT_PRESETS.map((x) => x.id))
const VALID_CHIBI = new Set(CHIBI_STYLE_PRESETS.map((x) => x.id))
const VALID_PARCHMENT_CHIBI = new Set(PARCHMENT_CHIBI_PRESETS.map((x) => x.id))

export const DEFAULT_SETTINGS = Object.freeze({
  prefsVersion: 16,
  enabled: true,
  // Wallpaper galleries (Hero character spotlight vs Active Chat blood-moon lake)
  wallpaperEnabled: true,
  heroShowcase: true,
  heroShowcaseLight: true,
  heroDarkWallpaper: 'patisserie',
  heroDarkAnimated: true,
  heroLightWallpaper: 'patisserie',
  heroLightAnimated: true,
  chatDarkWallpaper: 'bloodmoon-agy',
  chatLightWallpaper: 'hall-agy',
  floatingSidebar: true,
  wallpaperWashDark: 34,
  wallpaperWashLight: 76,
  wallpaperBlur: 0,
  wallpaperBlurLight: 0,
  strongContrast: false,
  strongContrastLight: false,
  // Translucent surfaces (0-100%; Dark & Light surfaces stored independently)
  columnOpacity: 64,
  columnOpacityLight: 90,
  columnBlur: 0,
  columnMaxWidth: 780,
  sidebarOpacity: 78,
  sidebarOpacityLight: 84,
  sidebarWidth: 0,
  composerOpacity: 84,
  composerOpacityLight: 88,
  // Hero custom quote, headline & blank-session placeholder (Dark & Light independent)
  hideHomeWhale: true,
  useCustomHeroHeadline: true,
  heroHeadline: HERO_HEADLINE_DARK_PRESETS[0].headline,
  heroBadge: HERO_HEADLINE_DARK_PRESETS[0].badge,
  heroHeadlineLight: HERO_HEADLINE_LIGHT_PRESETS[0].headline,
  heroBadgeLight: HERO_HEADLINE_LIGHT_PRESETS[0].badge,
  showHeroQuote: true,
  heroQuote: HERO_QUOTE_DARK_PRESETS[0],
  heroQuoteLight: HERO_QUOTE_LIGHT_PRESETS[0],
  useCustomPlaceholder: true,
  customPlaceholder: PLACEHOLDER_DARK_PRESETS[0],
  customPlaceholderLight: PLACEHOLDER_LIGHT_PRESETS[0],
  // Native DSH slots (B1 + B2) & Boot loading screen
  showBootSplash: true,
  showBottomBar: true,
  useFlandreBrand: true,
  // Parchment Chibi & Left Sidebar Chibi Styles (independent poses, idle <-> AI thinking magic)
  chibiStyle: 'chibi-kazu',
  parchmentChibiStyle: 'books-kazu',
  parchmentChibiMode: 'off',      // 'off' | 'bottom' | 'top' (v0.4.7 default: One Scene, One Protagonist)
  parchmentChibiOpacity: 90,      // 25 - 100% (Dark)
  parchmentChibiOpacityLight: 94, // 25 - 100% (Light)
  parchmentWatermark: true,
  // Flandre signature decorations & interactions
  fontPreset: 'editorial', // 'editorial' (modern sans in chat + classical serif on Hero/brand) | 'literary' (serif reading in chat) | 'native' (DSH default)
  showHeroAtmosphere: true,
  showHeroAtmosphereLight: true,
  showPrismBar: true,
  showOrnaments: true,
  ornamentStrength: 'medium',      // 'subtle' | 'medium' | 'rich' (Dark)
  ornamentStrengthLight: 'medium', // 'subtle' | 'medium' | 'rich' (Light)
  showComposerOrnaments: true,
  showStickerSidebar: false,       // v0.4.7 default: crisp monochrome sidebar, freely toggleable
  showStickerHero: false,
  showCompanion: true,             // kept synced with companionMode !== 'off' for backward compatibility
  companionMode: 'chat',           // 'off' | 'chat' (Active Chat only) | 'all' (Hero + Active Chat)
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

  let companionMode = d.companionMode
  if (src.companionMode === 'off' || src.companionMode === 'chat' || src.companionMode === 'all') {
    companionMode = src.companionMode
  } else if (typeof src.showCompanion === 'boolean') {
    companionMode = src.showCompanion ? d.companionMode : 'off'
  }
  const showCompanion = companionMode !== 'off'

  return {
    prefsVersion: d.prefsVersion,
    enabled: typeof src.enabled === 'boolean' ? src.enabled : d.enabled,
    wallpaperEnabled: typeof src.wallpaperEnabled === 'boolean' ? src.wallpaperEnabled : d.wallpaperEnabled,
    heroShowcase: typeof src.heroShowcase === 'boolean' ? src.heroShowcase : d.heroShowcase,
    heroShowcaseLight: typeof src.heroShowcaseLight === 'boolean'
      ? src.heroShowcaseLight
      : (typeof src.heroShowcase === 'boolean' ? src.heroShowcase : d.heroShowcaseLight),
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
    wallpaperBlurLight: src.wallpaperBlurLight != null
      ? clampNum(src.wallpaperBlurLight, 0, 16, d.wallpaperBlurLight)
      : clampNum(src.wallpaperBlur, 0, 16, d.wallpaperBlurLight),
    strongContrast: typeof src.strongContrast === 'boolean' ? src.strongContrast : d.strongContrast,
    strongContrastLight: typeof src.strongContrastLight === 'boolean'
      ? src.strongContrastLight
      : (typeof src.strongContrast === 'boolean' ? src.strongContrast : d.strongContrastLight),
    columnOpacity: clampNum(src.columnOpacity, 0, 100, d.columnOpacity),
    columnOpacityLight: clampNum(src.columnOpacityLight, 0, 100, d.columnOpacityLight),
    columnBlur: clampNum(src.columnBlur, 0, 20, d.columnBlur),
    columnMaxWidth: src.columnMaxWidth === 0 ? 0 : clampNum(src.columnMaxWidth, 640, 1280, d.columnMaxWidth),
    sidebarOpacity: clampNum(src.sidebarOpacity, 20, 100, d.sidebarOpacity),
    sidebarOpacityLight: clampNum(src.sidebarOpacityLight, 20, 100, d.sidebarOpacityLight),
    sidebarWidth: src.sidebarWidth === 0 ? 0 : clampNum(src.sidebarWidth, 220, 400, d.sidebarWidth),
    composerOpacity: clampNum(src.composerOpacity, 20, 100, d.composerOpacity),
    composerOpacityLight: clampNum(src.composerOpacityLight, 20, 100, d.composerOpacityLight),
    hideHomeWhale: typeof src.hideHomeWhale === 'boolean' ? src.hideHomeWhale : d.hideHomeWhale,
    useCustomHeroHeadline:
      typeof src.useCustomHeroHeadline === 'boolean' ? src.useCustomHeroHeadline : d.useCustomHeroHeadline,
    heroHeadline: typeof src.heroHeadline === 'string' && src.heroHeadline.trim() !== ''
      ? src.heroHeadline.slice(0, 64)
      : d.heroHeadline,
    heroBadge: typeof src.heroBadge === 'string'
      ? src.heroBadge.slice(0, 24)
      : d.heroBadge,
    heroHeadlineLight: typeof src.heroHeadlineLight === 'string' && src.heroHeadlineLight.trim() !== ''
      ? src.heroHeadlineLight.slice(0, 64)
      : d.heroHeadlineLight,
    heroBadgeLight: typeof src.heroBadgeLight === 'string'
      ? src.heroBadgeLight.slice(0, 24)
      : d.heroBadgeLight,
    showHeroQuote: typeof src.showHeroQuote === 'boolean' ? src.showHeroQuote : d.showHeroQuote,
    heroQuote: typeof src.heroQuote === 'string' && src.heroQuote.trim() !== ''
      ? src.heroQuote.slice(0, 80)
      : d.heroQuote,
    heroQuoteLight: typeof src.heroQuoteLight === 'string' && src.heroQuoteLight.trim() !== ''
      ? src.heroQuoteLight.slice(0, 80)
      : d.heroQuoteLight,
    useCustomPlaceholder: typeof src.useCustomPlaceholder === 'boolean' ? src.useCustomPlaceholder : d.useCustomPlaceholder,
    customPlaceholder: typeof src.customPlaceholder === 'string' && src.customPlaceholder.trim() !== ''
      ? src.customPlaceholder.slice(0, 80)
      : d.customPlaceholder,
    customPlaceholderLight: typeof src.customPlaceholderLight === 'string' && src.customPlaceholderLight.trim() !== ''
      ? src.customPlaceholderLight.slice(0, 80)
      : d.customPlaceholderLight,
    showBootSplash: typeof src.showBootSplash === 'boolean' ? src.showBootSplash : d.showBootSplash,
    showBottomBar: typeof src.showBottomBar === 'boolean' ? src.showBottomBar : d.showBottomBar,
    useFlandreBrand: typeof src.useFlandreBrand === 'boolean' ? src.useFlandreBrand : d.useFlandreBrand,
    chibiStyle: VALID_CHIBI.has(src.chibiStyle) ? src.chibiStyle : d.chibiStyle,
    parchmentChibiStyle: VALID_PARCHMENT_CHIBI.has(src.parchmentChibiStyle) ? src.parchmentChibiStyle : d.parchmentChibiStyle,
    parchmentChibiMode:
      src.parchmentChibiMode === 'off' || src.parchmentChibiMode === 'bottom' || src.parchmentChibiMode === 'top'
        ? src.parchmentChibiMode
        : d.parchmentChibiMode,
    parchmentChibiOpacity: clampNum(src.parchmentChibiOpacity, 25, 100, d.parchmentChibiOpacity),
    parchmentChibiOpacityLight: clampNum(src.parchmentChibiOpacityLight, 25, 100, d.parchmentChibiOpacityLight),
    parchmentWatermark: typeof src.parchmentWatermark === 'boolean' ? src.parchmentWatermark : d.parchmentWatermark,
    fontPreset:
      src.fontPreset === 'editorial' || src.fontPreset === 'literary' || src.fontPreset === 'native'
        ? src.fontPreset
        : d.fontPreset,
    showHeroAtmosphere: typeof src.showHeroAtmosphere === 'boolean' ? src.showHeroAtmosphere : d.showHeroAtmosphere,
    showHeroAtmosphereLight: typeof src.showHeroAtmosphereLight === 'boolean'
      ? src.showHeroAtmosphereLight
      : (typeof src.showHeroAtmosphere === 'boolean' ? src.showHeroAtmosphere : d.showHeroAtmosphereLight),
    showPrismBar: typeof src.showPrismBar === 'boolean' ? src.showPrismBar : d.showPrismBar,
    showOrnaments: typeof src.showOrnaments === 'boolean' ? src.showOrnaments : d.showOrnaments,
    ornamentStrength:
      src.ornamentStrength === 'subtle' || src.ornamentStrength === 'medium' || src.ornamentStrength === 'rich'
        ? src.ornamentStrength
        : d.ornamentStrength,
    ornamentStrengthLight:
      src.ornamentStrengthLight === 'subtle' || src.ornamentStrengthLight === 'medium' || src.ornamentStrengthLight === 'rich'
        ? src.ornamentStrengthLight
        : d.ornamentStrengthLight,
    showComposerOrnaments:
      typeof src.showComposerOrnaments === 'boolean' ? src.showComposerOrnaments : d.showComposerOrnaments,
    showStickerSidebar: typeof src.showStickerSidebar === 'boolean' ? src.showStickerSidebar : d.showStickerSidebar,
    showStickerHero: typeof src.showStickerHero === 'boolean' ? src.showStickerHero : d.showStickerHero,
    showCompanion,
    companionMode,
    clickSplashMode: splashMode,
    useCustomCursor: typeof src.useCustomCursor === 'boolean' ? src.useCustomCursor : d.useCustomCursor,
  }
}

export function createThemeStore() {
  let state = { ...DEFAULT_SETTINGS }
  let isFirstInstall = true
  let migrated = false
  let drawerOpen = false
  let settingsTab = 'gallery'
  let aiRunning = false
  let lastPresetDark = 'balanced'
  let lastPresetLight = 'balanced'
  let lastNonZeroColOpacityDark = DEFAULT_SETTINGS.columnOpacity
  let lastNonZeroColOpacityLight = DEFAULT_SETTINGS.columnOpacityLight
  const listeners = new Set()
  const uiListeners = new Set()
  const settingsTabListeners = new Set()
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
        if (ver < 11 && parsed.wallpaperWashLight === 30) {
          // Upgrade legacy 30% light chat wash to 76% high-key pastel wash (Scheme 3) so text stays crisp even at 0% paper
          parsed.wallpaperWashLight = DEFAULT_SETTINGS.wallpaperWashLight
        }
        if (ver < 14) {
          // Promote paired Patisserie & Bookshop (Midnight Rain <-> Afternoon Sun) as aligned Day/Night default
          parsed.heroDarkWallpaper = DEFAULT_SETTINGS.heroDarkWallpaper
          parsed.heroLightWallpaper = DEFAULT_SETTINGS.heroLightWallpaper
        }
        if (ver < 15) {
          // Split Dark / Light copy & surface defaults while strictly preserving user-customized values
          if (parsed.heroQuote === LEGACY_V14_QUOTE) {
            parsed.heroQuote = DEFAULT_SETTINGS.heroQuote
          }
          if (parsed.heroQuoteLight == null) {
            parsed.heroQuoteLight = DEFAULT_SETTINGS.heroQuoteLight
          }
          if (parsed.customPlaceholder === LEGACY_V14_PLACEHOLDER) {
            parsed.customPlaceholder = DEFAULT_SETTINGS.customPlaceholder
          }
          if (parsed.customPlaceholderLight == null) {
            parsed.customPlaceholderLight = DEFAULT_SETTINGS.customPlaceholderLight
          }
          if (parsed.heroHeadlineLight == null) {
            parsed.heroHeadlineLight = DEFAULT_SETTINGS.heroHeadlineLight
          }
          if (parsed.heroBadgeLight == null) {
            parsed.heroBadgeLight = DEFAULT_SETTINGS.heroBadgeLight
          }
          if (parsed.composerOpacityLight == null) {
            parsed.composerOpacityLight = DEFAULT_SETTINGS.composerOpacityLight
          }
          if (parsed.sidebarOpacityLight == null) {
            parsed.sidebarOpacityLight = DEFAULT_SETTINGS.sidebarOpacityLight
          }
          if (parsed.ornamentStrengthLight == null) {
            parsed.ornamentStrengthLight = parsed.ornamentStrength || DEFAULT_SETTINGS.ornamentStrengthLight
          }
          if (parsed.parchmentChibiOpacity === 91 && parsed.parchmentChibiOpacityLight == null) {
            parsed.parchmentChibiOpacity = DEFAULT_SETTINGS.parchmentChibiOpacity
          }
          if (parsed.parchmentChibiOpacityLight == null) {
            parsed.parchmentChibiOpacityLight = DEFAULT_SETTINGS.parchmentChibiOpacityLight
          }
        }
        if (ver < 16) {
          // v0.4.7 "One Scene, One Protagonist" gentle default upgrade:
          // migrate only untouched stock v15 defaults; strictly preserve any custom user Chibi or companion choices.
          if (parsed.companionMode == null) {
            parsed.companionMode = parsed.showCompanion === false ? 'off' : 'chat'
          }
          if (parsed.showStickerSidebar === true && (!parsed.chibiStyle || parsed.chibiStyle === 'chibi-kazu')) {
            parsed.showStickerSidebar = false
          }
          if (parsed.parchmentChibiMode === 'bottom' && (!parsed.parchmentChibiStyle || parsed.parchmentChibiStyle === 'books-kazu')) {
            parsed.parchmentChibiMode = 'off'
          }
        }
        if (ver < DEFAULT_SETTINGS.prefsVersion) {
          migrated = true
        }
        parsed.prefsVersion = DEFAULT_SETTINGS.prefsVersion
      }
      state = sanitizeSettings(parsed)
    }
    if (state.columnOpacity > 0) lastNonZeroColOpacityDark = state.columnOpacity
    if (state.columnOpacityLight > 0) lastNonZeroColOpacityLight = state.columnOpacityLight
    let savedAnchors = null
    try {
      const rawAnchor = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(PRESET_ANCHOR_KEY) : null
      if (rawAnchor) savedAnchors = JSON.parse(rawAnchor)
    } catch {
      savedAnchors = null
    }
    const validAnchor = (v) => (v === 'scenic' || v === 'balanced' || v === 'focus' ? v : null)
    lastPresetDark = detectAtmospherePreset(state, true) || validAnchor(savedAnchors?.dark) || 'balanced'
    lastPresetLight = detectAtmospherePreset(state, false) || validAnchor(savedAnchors?.light) || 'balanced'
  } catch {
    state = { ...DEFAULT_SETTINGS }
  }

  function persistPresetAnchors() {
    try {
      if (typeof sessionStorage === 'undefined') return
      if (!state.enabled) {
        sessionStorage.removeItem(PRESET_ANCHOR_KEY)
        return
      }
      sessionStorage.setItem(PRESET_ANCHOR_KEY, JSON.stringify({ dark: lastPresetDark, light: lastPresetLight }))
    } catch {
      // ignore
    }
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

  if (migrated) {
    persist()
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

  function emitSettingsTab() {
    for (const fn of settingsTabListeners) {
      try { fn(settingsTab) } catch { /* isolate */ }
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
      const merged = { ...state, ...partial }
      if (partial && 'showCompanion' in partial && !('companionMode' in partial)) {
        merged.companionMode = partial.showCompanion ? (state.companionMode !== 'off' ? state.companionMode : 'chat') : 'off'
      }
      const next = sanitizeSettings(merged)
      if (next.columnOpacity > 0) lastNonZeroColOpacityDark = next.columnOpacity
      if (next.columnOpacityLight > 0) lastNonZeroColOpacityLight = next.columnOpacityLight
      const matchedDark = detectAtmospherePreset(next, true)
      const matchedLight = detectAtmospherePreset(next, false)
      if (matchedDark) lastPresetDark = matchedDark
      if (matchedLight) lastPresetLight = matchedLight
      state = next
      persistPresetAnchors()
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
      lastPresetDark = 'balanced'
      lastPresetLight = 'balanced'
      try { if (typeof localStorage !== 'undefined') localStorage.removeItem('dsh.theme.flandre.bootScheme') } catch {}
      try { if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(PRESET_ANCHOR_KEY) } catch {}
      persist()
      emit()
      return state
    },
    exportSettingsJson() {
      return JSON.stringify(
        {
          format: 'dsh-theme-flandre-config',
          prefsVersion: state.prefsVersion,
          settings: { ...state },
        },
        null,
        2,
      )
    },
    importSettingsJson(rawText) {
      if (typeof rawText !== 'string' || !rawText.trim()) {
        return { ok: false, error: '请先粘贴配置 JSON 文本' }
      }
      let parsed
      try {
        parsed = JSON.parse(rawText)
      } catch {
        return { ok: false, error: 'JSON 格式无效，请检查是否完整复制' }
      }
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { ok: false, error: '配置根节点须为 JSON 对象' }
      }
      const payload =
        parsed.format === 'dsh-theme-flandre-config' && parsed.settings && typeof parsed.settings === 'object' && !Array.isArray(parsed.settings)
          ? parsed.settings
          : parsed
      const knownKeys = Object.keys(DEFAULT_SETTINGS)
      const matchedCount = knownKeys.filter((k) => k in payload).length
      if (matchedCount === 0) {
        return { ok: false, error: '未识别到有效的芙兰朵露主题配置字段' }
      }
      const next = sanitizeSettings({ ...DEFAULT_SETTINGS, ...payload })
      if (next.columnOpacity > 0) lastNonZeroColOpacityDark = next.columnOpacity
      if (next.columnOpacityLight > 0) lastNonZeroColOpacityLight = next.columnOpacityLight
      lastPresetDark = detectAtmospherePreset(next, true) || 'balanced'
      lastPresetLight = detectAtmospherePreset(next, false) || 'balanced'
      state = next
      persistPresetAnchors()
      persist()
      emit()
      return { ok: true, state, matchedCount }
    },
    getLastPreset(isDark = true) {
      return isDark ? lastPresetDark : lastPresetLight
    },
    setLastPreset(isDark, presetId) {
      if (presetId !== 'scenic' && presetId !== 'balanced' && presetId !== 'focus') return
      if (isDark) lastPresetDark = presetId
      else lastPresetLight = presetId
      persistPresetAnchors()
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
    getSettingsTab: () => settingsTab,
    setSettingsTab(tab) {
      const next = tab === 'gallery' || tab === 'surface' || tab === 'copy' || tab === 'detail' ? tab : 'gallery'
      if (next === settingsTab) return
      settingsTab = next
      emitSettingsTab()
    },
    subscribeSettingsTab(fn) {
      settingsTabListeners.add(fn)
      return () => { settingsTabListeners.delete(fn) }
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
