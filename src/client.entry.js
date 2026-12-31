/**
 * dsh-theme-flandre — Client plugin entry (v0.3 · Multi-Gallery & Parchment Chibi Edition).
 *
 * Registers:
 *  - Dual-mode `--dsw-*` token overrides on `ctx.theme`
 *  - Independent Hero (character showcase) & Active Chat (blood-moon lake / scenery) wallpaper galleries
 *  - Parchment Chibi Flandre companion on `[data-chat-flow]` (idle tea <-> AI thinking magic) + watermark
 *  - Full-window viewport wallpaper layer + rightbar avoidance + click splash + pixel companion
 *  - Official slots:
 *      - `conversation.hero.frame` (Hero quote pill, optional sticker, and `pixel-whale` shield)
 *      - `shell.bottom` (B1: 24px Scarlet Devil Mansion status bar, priority 10)
 *      - `sidebar.brand.mark`, `sidebar.brand.name`, `conversation.hero.brand.mark` (B2: crystal crest)
 *      - `conversation.input.placeholder` (chain: blank-session Flandre prompt guidance)
 *      - `sidebar.footer.action`, `settings.general.item`, `settings.section` + `settings.section.icon`, `shell.overlay`
 *
 * 100% clean disposal via `ctx.effect`.
 */

import {
  CHAT_DARK_PRESETS,
  CHAT_LIGHT_PRESETS,
  CHIBI_STYLE_PRESETS,
  HERO_DARK_PRESETS,
  HERO_LIGHT_PRESETS,
  PARCHMENT_CHIBI_PRESETS,
  createThemeStore,
} from './config.js'
import {
  BOOT_BOKEH_FILE,
  BOOT_LINEART_FILE,
  BOOT_MEDIA_REV,
  BOOT_SCHEME_HINT_KEY,
} from './boot-shared.js'
import { FLANDRE_TOKEN_OVERRIDES } from './tokens.js'
import { buildStaticThemeCss, buildStaticUiCss } from './styles.js'
import {
  disposeBootSplashPreview,
  installClickSplash,
  installComposerCompanion,
  installPrismBar,
  installRightbarAvoidance,
  installStyleAnchors,
  installViewportWallpaper,
  setPrismStreaming,
  triggerPrismSweep,
} from './effects.js'
import { createUiComponents } from './ui.js'

export const name = 'dsh-theme-flandre'
export const inject = ['theme', 'slots']

const PKG_NAME = 'dsh-theme-flandre'

// Flandre Scarlet iconic Lævateinn / Clock-Hand Hollow-Spade Demon-Tail Staff cursor (32x32 vector, -30deg ergonomic angle, hotspot 5,2)
const FLANDRE_STAFF_CURSOR_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><defs><linearGradient id="fi" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4A1722"/><stop offset="48%" stop-color="#280C12"/><stop offset="100%" stop-color="#140609"/></linearGradient><linearGradient id="fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF9F2"/><stop offset="65%" stop-color="#F5DFC2"/><stop offset="100%" stop-color="#E2BA86"/></linearGradient></defs><g transform="translate(4.8 1.8) rotate(-30) scale(0.94)"><path fill="none" stroke="url(#fr)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" d="M0,0 C0.65,2.7 1.65,4.6 3.05,5.7 C4.35,6.55 5.65,6.1 6.45,5.05 C5.75,6.95 4.2,7.95 2.55,8.2 C6.05,10.25 9.35,14.0 9.15,17.85 C8.98,20.9 6.3,22.75 3.1,22.15 C2.0,21.95 1.38,22.3 1.25,23.2 L1.15,29.6 C1.15,31.3 2.15,32.25 3.45,31.7 C4.1,31.4 4.55,30.75 4.7,29.9 C5.15,31.0 4.95,32.2 4.15,32.95 C4.8,33.05 5.35,32.9 5.85,32.5 C5.1,33.9 3.6,34.7 1.95,34.45 C0.2,34.2 -0.95,32.95 -0.95,30.9 L-1.25,23.2 C-1.38,22.3 -2.0,21.95 -3.1,22.15 C-6.3,22.75 -8.98,20.9 -9.15,17.85 C-9.35,14.0 -6.05,10.25 -2.55,8.2 C-4.2,7.95 -5.75,6.95 -6.45,5.05 C-5.65,6.1 -4.35,6.55 -3.05,5.7 C-1.65,4.6 -0.65,2.7 0,0 Z"/><path fill="url(#fi)" fill-rule="evenodd" d="M0,0 C0.65,2.7 1.65,4.6 3.05,5.7 C4.35,6.55 5.65,6.1 6.45,5.05 C5.75,6.95 4.2,7.95 2.55,8.2 C6.05,10.25 9.35,14.0 9.15,17.85 C8.98,20.9 6.3,22.75 3.1,22.15 C2.0,21.95 1.38,22.3 1.25,23.2 L1.15,29.6 C1.15,31.3 2.15,32.25 3.45,31.7 C4.1,31.4 4.55,30.75 4.7,29.9 C5.15,31.0 4.95,32.2 4.15,32.95 C4.8,33.05 5.35,32.9 5.85,32.5 C5.1,33.9 3.6,34.7 1.95,34.45 C0.2,34.2 -0.95,32.95 -0.95,30.9 L-1.25,23.2 C-1.38,22.3 -2.0,21.95 -3.1,22.15 C-6.3,22.75 -8.98,20.9 -9.15,17.85 C-9.35,14.0 -6.05,10.25 -2.55,8.2 C-4.2,7.95 -5.75,6.95 -6.45,5.05 C-5.65,6.1 -4.35,6.55 -3.05,5.7 C-1.65,4.6 -0.65,2.7 0,0 Z M1.55,13.6 C1.55,12.45 2.85,12.7 4.45,14.15 C6.02,15.58 6.48,17.55 5.62,18.9 C4.75,20.1 2.8,19.95 1.95,18.75 C1.58,18.18 1.55,16.4 1.55,13.6 Z M-1.55,13.6 C-1.55,12.45 -2.85,12.7 -4.45,14.15 C-6.02,15.58 -6.48,17.55 -5.62,18.9 C-4.75,20.1 -2.8,19.95 -1.95,18.75 C-1.58,18.18 -1.55,16.4 -1.55,13.6 Z"/><path fill="none" stroke="#F5E2C8" stroke-opacity="0.8" stroke-width="0.62" d="M1.55,13.6 C1.55,12.45 2.85,12.7 4.45,14.15 C6.02,15.58 6.48,17.55 5.62,18.9 C4.75,20.1 2.8,19.95 1.95,18.75 C1.58,18.18 1.55,16.4 1.55,13.6 Z M-1.55,13.6 C-1.55,12.45 -2.85,12.7 -4.45,14.15 C-6.02,15.58 -6.48,17.55 -5.62,18.9 C-4.75,20.1 -2.8,19.95 -1.95,18.75 C-1.58,18.18 -1.55,16.4 -1.55,13.6 Z"/></g></svg>'
const FLANDRE_STAFF_CURSOR_DATA_URI = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(FLANDRE_STAFF_CURSOR_SVG)}`

function resolveAssetUrl(ctx, fileName) {
  const rel = `plugins/${PKG_NAME}/assets/${fileName}`
  try {
    const resolved = ctx.get?.('modules')?.resolveAsset?.(rel)
    if (typeof resolved === 'string' && resolved) return resolved
  } catch {
    // fallback below
  }
  try {
    if (typeof document !== 'undefined' && document.baseURI) {
      return new URL(rel, document.baseURI).href
    }
  } catch {
    // fallback below
  }
  return rel
}

const MEDIA_REV = '8'

function resolveMediaUrl(fileName, rev = MEDIA_REV) {
  const rel = `flandre-media/${fileName}?v=${rev}`
  try {
    if (typeof document !== 'undefined' && document.baseURI) {
      return new URL(rel, document.baseURI).href
    }
  } catch {
    // fallback below
  }
  return `/${rel}`
}

function isAnySessionRunning(ctx) {
  try {
    const sessions = ctx.get?.('sessions')
    const snap = sessions?.list?.getSnapshot?.()
    if (snap && snap.byId && typeof snap.byId === 'object') {
      for (const entry of Object.values(snap.byId)) {
        if (entry && entry.running === true) return true
      }
      return false
    }
  } catch {
    // fallback to DOM signal
  }
  if (typeof document !== 'undefined') {
    if (document.querySelector('[data-chat-running]:not([data-holding]):not([aria-hidden="true"]), [data-composer-seat] button[aria-label*="Stop"], [data-composer-seat] button[aria-label*="停止"]')) {
      return true
    }
  }
  return false
}

function isBlankSession(ctx, sessionId) {
  try {
    const sessions = ctx.get?.('sessions')
    const snap = sessions?.list?.getSnapshot?.()
    const entry = snap?.byId?.[sessionId]
    if (entry && typeof entry.blank === 'boolean') return entry.blank
  } catch {
    // fallback below
  }
  if (typeof document !== 'undefined') {
    return document.querySelector('[data-phase="hero"]') !== null
  }
  return false
}

function bindConditionalSlot(ctx, store, slotName, shouldMount, registerFn) {
  ctx.slots.inject(slotName, () => {
    let activeDispose = null
    const sync = (cfg) => {
      const want = Boolean(shouldMount(cfg))
      if (want && !activeDispose) {
        activeDispose = registerFn()
      } else if (!want && activeDispose) {
        activeDispose()
        activeDispose = null
      }
    }
    sync(store.getSettings())
    const unsub = store.subscribe(sync)
    return () => {
      unsub()
      if (activeDispose) {
        activeDispose()
        activeDispose = null
      }
    }
  })
}

export function apply(ctx, React) {
  const store = createThemeStore()
  const assetUrl = (file) => resolveAssetUrl(ctx, file)

  const assets = {
    assetUrl,
    mediaUrl: resolveMediaUrl,
    bootLineart: resolveMediaUrl(BOOT_LINEART_FILE, BOOT_MEDIA_REV),
    bootBokeh: resolveMediaUrl(BOOT_BOKEH_FILE, BOOT_MEDIA_REV),
    grainTile: assetUrl('grain.webp'),
    caretIdle: assetUrl('caret-idle.webp'),
    caretRun: assetUrl('caret-run.webp'),
    cursor: assetUrl('cursor.png'),
    sticker: assetUrl('chibi-idle-kazu.webp'),
    fonts: {
      jakarta: assetUrl('font-jakarta.woff2'),
      cormorant: assetUrl('font-cormorant.woff2'),
      cormorantItalic: assetUrl('font-cormorant-italic.woff2'),
      mono: assetUrl('font-jetbrains-mono.woff2'),
    },
    resolveChibi(styleId) {
      const found = CHIBI_STYLE_PRESETS.find((x) => x.id === styleId) || CHIBI_STYLE_PRESETS[0]
      return {
        idle: assetUrl(found.idle),
        think: assetUrl(found.think),
      }
    },
    resolveParchmentChibi(styleId) {
      const found = PARCHMENT_CHIBI_PRESETS.find((x) => x.id === styleId) || PARCHMENT_CHIBI_PRESETS[0]
      return {
        idle: assetUrl(found.idle),
        think: assetUrl(found.think),
      }
    },
  }

  let styleUiEl = null
  let styleEl = null
  if (typeof document !== 'undefined') {
    styleUiEl = document.createElement('style')
    styleUiEl.setAttribute('data-dsh-theme-flandre-ui', '1')
    styleUiEl.textContent = buildStaticUiCss()
    document.head.appendChild(styleUiEl)

    styleEl = document.createElement('style')
    styleEl.setAttribute('data-dsh-theme-flandre', '1')
    styleEl.textContent = buildStaticThemeCss(assets.fonts)
  }

  function syncStyleLayer(enabled) {
    if (!styleEl || typeof document === 'undefined') return
    if (enabled && !styleEl.isConnected) {
      document.head.appendChild(styleEl)
    } else if (!enabled && styleEl.isConnected) {
      styleEl.remove()
    }
  }

  let disposeTokens = null
  function syncTokenLayer(enabled) {
    if (enabled && !disposeTokens) {
      disposeTokens = ctx.theme.overrideTokens(PKG_NAME, FLANDRE_TOKEN_OVERRIDES)
    } else if (!enabled && disposeTokens) {
      disposeTokens()
      disposeTokens = null
    }
  }

  const MANAGED_ATTRS = [
    'data-flandre-theme',
    'data-flandre-scheme',
    'data-flandre-page-hidden',
    'data-flandre-wallpaper',
    'data-flandre-hero-showcase',
    'data-flandre-hero-zen',
    'data-flandre-wp-blur',
    'data-flandre-col-blur',
    'data-flandre-chat-pixel',
    'data-flandre-floating-sidebar',
    'data-flandre-ornaments',
    'data-flandre-ornament-strength',
    'data-flandre-composer-ornaments',
    'data-flandre-parchment-chibi',
    'data-flandre-parchment-watermark',
    'data-flandre-font',
    'data-flandre-ai-running',
    'data-flandre-tuner-open',
    'data-flandre-brand',
    'data-flandre-prism',
    'data-flandre-prism-streaming',
    'data-flandre-prism-sweep',
    'data-flandre-cursor',
    'data-flandre-col-clear',
    'data-flandre-low-col',
    'data-flandre-sidebar-width',
    'data-flandre-col-width',
    'data-flandre-hide-whale',
    'data-flandre-custom-headline',
    'data-flandre-hide-hero-badge',
  ]

  const MANAGED_PROPS = [
    '--fl-hero-wp-dark',
    '--fl-hero-wp-light',
    '--fl-hero-pos-dark',
    '--fl-hero-pos-light',
    '--fl-chat-wp-dark',
    '--fl-chat-wp-dark-still',
    '--fl-chat-wp-light',
    '--fl-chibi-idle',
    '--fl-chibi-think',
    '--fl-parchment-chibi-idle',
    '--fl-parchment-chibi-think',
    '--fl-parchment-chibi-opacity',
    '--fl-grain-tile',
    '--fl-caret-idle',
    '--fl-caret-run',
    '--fl-cursor-url',
    '--fl-wash-opacity',
    '--fl-wallpaper-blur',
    '--fl-wallpaper-scale',
    '--fl-col-opacity',
    '--fl-col-blur',
    '--fl-col-max-width',
    '--fl-sidebar-opacity',
    '--fl-sidebar-width-px',
    '--fl-composer-opacity',
    '--fl-bottom-bar-h',
    '--fl-hero-headline',
    '--fl-hero-badge',
  ]

  // Diff-cache prevents redundant root attribute / CSS-var mutations & style invalidations
  const prevAttrs = Object.create(null)
  const prevProps = Object.create(null)
  const warmedImages = new Map()
  const staticPosterCache = new Map()
  const staticPosterPending = new Set()
  const lifecycleTimers = new Set()
  const lifecycleIdleIds = new Set()
  let activeChatDarkUrl = ''
  let postBootSyncScheduled = false
  let disposed = false

  function isBootSplashActive() {
    return typeof document !== 'undefined'
      && Boolean(document.getElementById('fl-boot-splash') || document.documentElement.hasAttribute('data-fl-boot-active'))
  }

  function scheduleLifecycleTimer(fn, ms) {
    if (disposed || typeof window === 'undefined') return 0
    const id = window.setTimeout(() => {
      lifecycleTimers.delete(id)
      if (!disposed) fn()
    }, ms)
    lifecycleTimers.add(id)
    return id
  }

  function scheduleAfterBoot(fn, delayMs = 200) {
    if (disposed || typeof window === 'undefined') return
    const runWhenReady = () => {
      if (disposed) return
      if (isBootSplashActive()) {
        scheduleLifecycleTimer(runWhenReady, 160)
        return
      }
      if (typeof window.requestIdleCallback === 'function') {
        const idleId = window.requestIdleCallback(() => {
          lifecycleIdleIds.delete(idleId)
          if (!disposed) fn()
        }, { timeout: 1800 })
        lifecycleIdleIds.add(idleId)
      } else {
        scheduleLifecycleTimer(fn, 80)
      }
    }
    scheduleLifecycleTimer(runWhenReady, delayMs)
  }

  function warmImage(url) {
    if (typeof Image === 'undefined' || !url || warmedImages.has(url)) return
    const img = new Image()
    img.decoding = 'async'
    img.src = url
    warmedImages.set(url, img)
  }

  function ensureStaticPoster(url, onReady) {
    if (!url || typeof Image === 'undefined' || typeof document === 'undefined') return
    const cached = staticPosterCache.get(url)
    if (cached) {
      onReady(cached)
      return
    }
    if (staticPosterPending.has(url)) return
    staticPosterPending.add(url)
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      staticPosterPending.delete(url)
      if (disposed) return
      try {
        const w = img.naturalWidth || 0
        const h = img.naturalHeight || 0
        if (w < 16 || h < 16) return
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const g = canvas.getContext('2d')
        if (!g) return
        g.drawImage(img, 0, 0, w, h)
        const finish = (posterUrl) => {
          if (!posterUrl) return
          if (disposed) {
            if (posterUrl.startsWith('blob:')) try { URL.revokeObjectURL(posterUrl) } catch {}
            return
          }
          staticPosterCache.set(url, posterUrl)
          onReady(posterUrl)
        }
        if (typeof canvas.toBlob === 'function' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
          canvas.toBlob((blob) => {
            if (blob) finish(URL.createObjectURL(blob))
          }, 'image/webp', 0.9)
        } else {
          finish(canvas.toDataURL('image/webp', 0.9))
        }
      } catch {
        // fallback cleanly to live animated URL
      }
    }
    img.onerror = () => { staticPosterPending.delete(url) }
    img.src = url
  }

  function setRootAttr(root, key, val) {
    if (prevAttrs[key] === val) return
    prevAttrs[key] = val
    if (val === null) root.removeAttribute(key)
    else root.setAttribute(key, val)
  }

  function setRootProp(root, key, val) {
    if (prevProps[key] === val) return
    prevProps[key] = val
    if (val === null) root.style.removeProperty(key)
    else root.style.setProperty(key, val)
  }

  let prevRunning = false
  function clearRunningWhaleTags() {
    if (typeof document === 'undefined') return
    const tagged = document.querySelectorAll('[data-flandre-running-prism]')
    for (let i = 0; i < tagged.length; i++) {
      tagged[i].removeAttribute('data-flandre-running-prism')
    }
  }

  function syncDocumentState(cfg) {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    const isDark = ctx.theme.getTheme()?.active?.colorScheme === 'dark'

    if (!cfg.enabled) {
      if (prevRunning) {
        prevRunning = false
        store.setAiRunning(false)
        setPrismStreaming(false)
      }
      clearRunningWhaleTags()
      for (const attr of MANAGED_ATTRS) {
        if (prevAttrs[attr] !== null) {
          root.removeAttribute(attr)
          prevAttrs[attr] = null
        }
      }
      for (const prop of MANAGED_PROPS) {
        setRootProp(root, prop, null)
      }
      root.style.removeProperty('--fl-rightbar-offset')
      root.style.removeProperty('--fl-bottom-right-avoid')
      return
    }

    const heroDark = HERO_DARK_PRESETS.find((x) => x.id === cfg.heroDarkWallpaper) || HERO_DARK_PRESETS[0]
    const heroLight = HERO_LIGHT_PRESETS.find((x) => x.id === cfg.heroLightWallpaper) || HERO_LIGHT_PRESETS[0]
    const chatDark = CHAT_DARK_PRESETS.find((x) => x.id === cfg.chatDarkWallpaper) || CHAT_DARK_PRESETS[0]
    const chatLight = CHAT_LIGHT_PRESETS.find((x) => x.id === cfg.chatLightWallpaper) || CHAT_LIGHT_PRESETS[0]
    const chibi = assets.resolveChibi(cfg.chibiStyle)
    const parchmentChibi = assets.resolveParchmentChibi(cfg.parchmentChibiStyle)

    const heroDarkUrl = assetUrl(heroDark.file)
    const heroLightUrl = assetUrl(heroLight.file)
    const chatDarkUrl = chatDark.file ? assetUrl(chatDark.file) : heroDarkUrl
    const chatLightUrl = chatLight.file ? assetUrl(chatLight.file) : heroLightUrl
    const chatPixel = isDark ? Boolean(chatDark.pixel) : Boolean(chatLight.pixel)

    const activeHeroShowcase = isDark ? cfg.heroShowcase : cfg.heroShowcaseLight
    const activeWallpaperBlur = isDark ? cfg.wallpaperBlur : cfg.wallpaperBlurLight
    const activeStrongContrast = isDark ? cfg.strongContrast : cfg.strongContrastLight

    setRootAttr(root, 'data-flandre-theme', '1')
    setRootAttr(root, 'data-flandre-scheme', isDark ? 'dark' : 'light')
    setRootAttr(root, 'data-flandre-page-hidden', document.hidden ? '1' : null)
    setRootAttr(root, 'data-flandre-tuner-open', store.isDrawerOpen() ? '1' : null)
    setRootAttr(root, 'data-flandre-wallpaper', cfg.wallpaperEnabled ? '1' : '0')
    setRootAttr(root, 'data-flandre-hero-showcase', activeHeroShowcase ? '1' : '0')
    setRootAttr(root, 'data-flandre-wp-blur', activeWallpaperBlur > 0 ? '1' : '0')
    setRootAttr(root, 'data-flandre-col-blur', cfg.columnBlur > 0 ? '1' : '0')
    setRootAttr(root, 'data-flandre-chat-pixel', chatPixel ? '1' : '0')
    setRootAttr(root, 'data-flandre-floating-sidebar', cfg.floatingSidebar ? '1' : '0')
    setRootAttr(root, 'data-flandre-ornaments', cfg.showOrnaments ? '1' : '0')
    const activeOrnamentStrength = isDark ? cfg.ornamentStrength : cfg.ornamentStrengthLight
    setRootAttr(root, 'data-flandre-ornament-strength', activeOrnamentStrength || 'medium')
    setRootAttr(root, 'data-flandre-composer-ornaments', cfg.showComposerOrnaments ? '1' : '0')
    setRootAttr(root, 'data-flandre-parchment-chibi', cfg.parchmentChibiMode || 'bottom')
    setRootAttr(root, 'data-flandre-parchment-watermark', cfg.parchmentWatermark ? '1' : '0')
    setRootAttr(root, 'data-flandre-font', cfg.fontPreset || 'editorial')
    setRootAttr(root, 'data-flandre-brand', cfg.useFlandreBrand ? '1' : '0')
    setRootAttr(root, 'data-flandre-prism', cfg.showPrismBar ? '1' : '0')
    setRootAttr(root, 'data-flandre-cursor', cfg.useCustomCursor ? '1' : '0')
    const activeColOpacity = isDark ? cfg.columnOpacity : cfg.columnOpacityLight
    setRootAttr(root, 'data-flandre-col-clear', activeColOpacity === 0 ? '1' : '0')
    setRootAttr(root, 'data-flandre-low-col', activeColOpacity <= 25 ? '1' : '0')
    setRootAttr(root, 'data-flandre-sidebar-width', cfg.sidebarWidth > 0 ? 'custom' : 'auto')
    setRootAttr(root, 'data-flandre-col-width', cfg.columnMaxWidth > 0 ? 'custom' : 'auto')
    setRootAttr(root, 'data-flandre-hide-whale', cfg.hideHomeWhale ? '1' : '0')
    setRootAttr(root, 'data-flandre-custom-headline', cfg.useCustomHeroHeadline ? '1' : '0')
    const activeHeroHeadline = isDark ? cfg.heroHeadline : cfg.heroHeadlineLight
    const activeHeroBadge = isDark ? cfg.heroBadge : cfg.heroBadgeLight
    const badgeTrimmed = (activeHeroBadge || '').trim()
    setRootAttr(root, 'data-flandre-hide-hero-badge', cfg.useCustomHeroHeadline && !badgeTrimmed ? '1' : '0')

    const baseWash = isDark ? cfg.wallpaperWashDark : cfg.wallpaperWashLight
    const finalWash = activeStrongContrast ? Math.min(0.92, baseWash / 100 + 0.42) : baseWash / 100

    setRootProp(root, '--fl-hero-wp-dark', `url("${heroDarkUrl}")`)
    setRootProp(root, '--fl-hero-wp-light', `url("${heroLightUrl}")`)
    setRootProp(root, '--fl-hero-pos-dark', heroDark.pos || 'right center')
    setRootProp(root, '--fl-hero-pos-light', heroLight.pos || 'right center')
    activeChatDarkUrl = chatDarkUrl
    const bootGated = isBootSplashActive()
    if (bootGated) {
      // Gate non-Hero chat wallpaper & parchment Chibi CSS backgrounds until #fl-boot-splash has exited,
      // preventing browsers from fetching/decoding the 680KB animated chat WebP behind visibility:hidden during boot!
      setRootProp(root, '--fl-chat-wp-dark', 'none')
      setRootProp(root, '--fl-chat-wp-dark-still', 'none')
      setRootProp(root, '--fl-chat-wp-light', 'none')
      setRootProp(root, '--fl-parchment-chibi-idle', 'none')
      setRootProp(root, '--fl-parchment-chibi-think', 'none')
      if (!postBootSyncScheduled) {
        postBootSyncScheduled = true
        scheduleAfterBoot(() => {
          postBootSyncScheduled = false
          if (!disposed && store.getSettings().enabled) {
            syncDocumentState(store.getSettings())
          }
        }, 120)
      }
    } else {
      setRootProp(root, '--fl-chat-wp-dark', `url("${chatDarkUrl}")`)
      if (chatDark.id === 'bloodmoon-agy' || chatDark.id === 'hall-agy') {
        const existingPoster = staticPosterCache.get(chatDarkUrl)
        if (existingPoster) {
          setRootProp(root, '--fl-chat-wp-dark-still', `url("${existingPoster}")`)
        } else {
          setRootProp(root, '--fl-chat-wp-dark-still', `url("${chatDarkUrl}")`)
          const targetChatUrl = chatDarkUrl
          scheduleAfterBoot(() => {
            if (disposed || !store.getSettings().enabled || activeChatDarkUrl !== targetChatUrl) return
            ensureStaticPoster(targetChatUrl, (stillUrl) => {
              if (!disposed && store.getSettings().enabled && activeChatDarkUrl === targetChatUrl) {
                setRootProp(document.documentElement, '--fl-chat-wp-dark-still', `url("${stillUrl}")`)
              }
            })
          }, 260)
        }
      } else {
        setRootProp(root, '--fl-chat-wp-dark-still', `url("${chatDarkUrl}")`)
      }
      setRootProp(root, '--fl-chat-wp-light', `url("${chatLightUrl}")`)
      setRootProp(root, '--fl-parchment-chibi-idle', `url("${parchmentChibi.idle}")`)
      setRootProp(root, '--fl-parchment-chibi-think', `url("${parchmentChibi.think}")`)
      // Only warm parchment Chibi poses when enabled, deferred after boot splash so cold start stays smooth
      if (cfg.parchmentChibiMode && cfg.parchmentChibiMode !== 'off') {
        const idleUrl = parchmentChibi.idle
        const thinkUrl = parchmentChibi.think
        scheduleAfterBoot(() => {
          if (disposed || !store.getSettings().enabled) return
          warmImage(idleUrl)
          warmImage(thinkUrl)
        }, 260)
      }
    }
    setRootProp(root, '--fl-chibi-idle', `url("${chibi.idle}")`)
    setRootProp(root, '--fl-chibi-think', `url("${chibi.think}")`)
    const activeParchmentChibiOpacity = isDark ? cfg.parchmentChibiOpacity : cfg.parchmentChibiOpacityLight
    const activeSidebarOpacity = isDark ? cfg.sidebarOpacity : cfg.sidebarOpacityLight
    const activeComposerOpacity = isDark ? cfg.composerOpacity : cfg.composerOpacityLight
    setRootProp(root, '--fl-parchment-chibi-opacity', String(activeParchmentChibiOpacity))
    setRootProp(root, '--fl-grain-tile', `url("${assets.grainTile}")`)
    setRootProp(root, '--fl-caret-idle', `url("${assets.caretIdle}")`)
    setRootProp(root, '--fl-caret-run', `url("${assets.caretRun}")`)
    setRootProp(root, '--fl-cursor-url', `url("${FLANDRE_STAFF_CURSOR_DATA_URI}") 5 2, url("${assets.cursor}") 5 2, auto`)

    setRootProp(root, '--fl-wash-opacity', String(Number(finalWash.toFixed(3))))
    setRootProp(root, '--fl-wallpaper-blur', `${activeWallpaperBlur}px`)
    setRootProp(root, '--fl-wallpaper-scale', activeWallpaperBlur > 0 ? '1.03' : '1')
    setRootProp(root, '--fl-col-opacity', String(activeColOpacity))
    setRootProp(root, '--fl-col-blur', `${cfg.columnBlur}px`)
    setRootProp(root, '--fl-col-max-width', `${cfg.columnMaxWidth}px`)
    setRootProp(root, '--fl-sidebar-opacity', String(activeSidebarOpacity))
    setRootProp(root, '--fl-sidebar-width-px', `${cfg.sidebarWidth || 280}px`)
    setRootProp(root, '--fl-composer-opacity', String(activeComposerOpacity))
    setRootProp(root, '--fl-bottom-bar-h', cfg.showBottomBar ? '24px' : '0px')
    setRootProp(root, '--fl-hero-headline', JSON.stringify(activeHeroHeadline || ''))
    setRootProp(root, '--fl-hero-badge', JSON.stringify(badgeTrimmed))
  }

  const initial = store.getSettings()
  // Wine-red dark mode first on fresh install (applied once without overriding later user mode switches)
  if (store.isFirstInstall() && initial.enabled) {
    try {
      if (ctx.theme.getTheme()?.preference !== 'dark') {
        ctx.theme.setTheme('dark')
      }
    } catch {
      // ignore if host defers theme switch
    }
    store.markInitialized()
  }
  syncStyleLayer(initial.enabled)
  syncTokenLayer(initial.enabled)
  syncDocumentState(initial)
  if (typeof window !== 'undefined' && typeof window.__flandreBootReady === 'function') {
    try { window.__flandreBootReady() } catch {}
  }

  const unsubStore = store.subscribe((cfg) => {
    if (!cfg.enabled) clearSliderPreview()
    if (!cfg.enabled || !cfg.showBootSplash) {
      try { if (typeof localStorage !== 'undefined') localStorage.removeItem(BOOT_SCHEME_HINT_KEY) } catch {}
    }
    syncStyleLayer(cfg.enabled)
    syncTokenLayer(cfg.enabled)
    syncDocumentState(cfg)
  })
  const unsubUi = store.subscribeUi((open) => {
    if (typeof document !== 'undefined') {
      const want = store.getSettings().enabled && open
      setRootAttr(document.documentElement, 'data-flandre-tuner-open', want ? '1' : null)
    }
  })
  const unsubTheme = ctx.on('theme/change', () => {
    try {
      const snap = ctx.theme.getTheme()
      const cfg = store.getSettings()
      if (typeof localStorage !== 'undefined') {
        if (!cfg.enabled || !cfg.showBootSplash || snap?.preference === 'system') {
          localStorage.removeItem(BOOT_SCHEME_HINT_KEY)
        } else {
          const nextScheme = snap?.active?.colorScheme
          if (nextScheme === 'dark' || nextScheme === 'light') {
            localStorage.setItem(BOOT_SCHEME_HINT_KEY, JSON.stringify({ scheme: nextScheme, at: Date.now() }))
          }
        }
      }
    } catch {}
    syncDocumentState(store.getSettings())
  })

  // Track AI running state for companion patrol, prism ambient glow, completion sweep & Chibi dual-state
  // Pauses while tab is hidden or theme disabled, only writes root attrs on actual transition, and tags running whale once (zero :has() in chat flow!)
  function tagRunningWhale() {
    if (typeof document === 'undefined' || !store.getSettings().enabled) return
    const scope = document.querySelector('[data-phase="active"]') || document
    const paths = scope.querySelectorAll('svg path[d^="M8.844 13.742"]')
    for (let i = 0; i < paths.length; i++) {
      const hostSpan = paths[i].closest('span[aria-hidden="true"]')
      if (hostSpan && !hostSpan.hasAttribute('data-flandre-running-prism')) {
        hostSpan.setAttribute('data-flandre-running-prism', '1')
      }
    }
  }

  const onVisibilityChange = () => {
    if (typeof document === 'undefined' || !store.getSettings().enabled) return
    setRootAttr(document.documentElement, 'data-flandre-page-hidden', document.hidden ? '1' : null)
    if (document.hidden) setPrismStreaming(false)
    else if (prevRunning) setPrismStreaming(true)
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', onVisibilityChange)
  }

  const styleAnchors = installStyleAnchors(store)

  const runningPoll = typeof window !== 'undefined'
    ? window.setInterval(() => {
        if (typeof document !== 'undefined' && document.hidden) return
        const cfg = store.getSettings()
        if (!cfg.enabled) {
          if (prevRunning) {
            prevRunning = false
            store.setAiRunning(false)
            setPrismStreaming(false)
          }
          return
        }
        const now = isAnySessionRunning(ctx)
        if (now !== prevRunning) {
          store.setAiRunning(now)
          if (typeof document !== 'undefined') {
            setRootAttr(document.documentElement, 'data-flandre-ai-running', now ? '1' : null)
          }
          setPrismStreaming(now)
          if (prevRunning && !now) {
            triggerPrismSweep()
            scheduleLifecycleTimer(() => { styleAnchors.syncTurnProcess() }, 180)
          }
          prevRunning = now
        }
        if (now && cfg.useFlandreBrand) {
          tagRunningWhale()
        }
      }, 300)
    : 0

  const disposeWallpaper = installViewportWallpaper(store)
  const disposePrismBar = installPrismBar(store)
  const disposeRightbar = installRightbarAvoidance(store)
  const disposeSplash = installClickSplash(store)
  const disposeCompanion = installComposerCompanion(store, () => isAnySessionRunning(ctx))

  // Scoped local-node live preview during pointer slider drags (avoids full-document <html> RecalcStyle cascade!)
  const previewOverrides = new Map() // Element -> Set<propName>
  function setLocalPreviewProp(el, prop, val) {
    if (!el || !el.style) return
    let set = previewOverrides.get(el)
    if (!set) {
      set = new Set()
      previewOverrides.set(el, set)
    }
    set.add(prop)
    el.style.setProperty(prop, val)
  }

  function clearSliderPreview() {
    if (previewOverrides.size === 0) return
    for (const [el, props] of previewOverrides.entries()) {
      if (el && el.style) {
        for (const p of props) el.style.removeProperty(p)
      }
    }
    previewOverrides.clear()
  }

  function previewSlider(key, val) {
    if (disposed || typeof document === 'undefined') return
    const cfg = store.getSettings()
    if (!cfg.enabled) return
    const isDark = ctx.theme.getTheme()?.active?.colorScheme === 'dark'
    const num = Number(val)
    if (!Number.isFinite(num)) return

    if (key === 'wallpaperWashDark' || key === 'wallpaperWashLight') {
      const wp = document.querySelector('.fl-canvas-wallpaper')
      const strong = isDark ? cfg.strongContrast : cfg.strongContrastLight
      const finalWash = strong ? Math.min(0.92, num / 100 + 0.42) : num / 100
      setLocalPreviewProp(wp, '--fl-wash-opacity', String(Number(finalWash.toFixed(3))))
    } else if (key === 'wallpaperBlur' || key === 'wallpaperBlurLight') {
      const wp = document.querySelector('.fl-canvas-wallpaper')
      if (wp) {
        const imgs = wp.querySelectorAll('.fl-wallpaper-img, .fl-wallpaper-video')
        for (let i = 0; i < imgs.length; i++) {
          setLocalPreviewProp(imgs[i], 'filter', num > 0 ? `blur(${num}px)` : 'none')
          setLocalPreviewProp(imgs[i], 'transform', num > 0 ? 'scale(1.03)' : 'scale(1)')
        }
      }
    } else if (key === 'columnOpacity' || key === 'columnOpacityLight') {
      const cols = document.querySelectorAll('[data-phase="active"] [data-chat-flow]:not([data-step-process-content])')
      for (let i = 0; i < cols.length; i++) setLocalPreviewProp(cols[i], '--fl-col-opacity', String(num))
    } else if (key === 'columnBlur') {
      const cols = document.querySelectorAll('[data-phase="active"] [data-chat-flow]:not([data-step-process-content])')
      for (let i = 0; i < cols.length; i++) {
        setLocalPreviewProp(cols[i], '--fl-col-blur', `${num}px`)
        setLocalPreviewProp(cols[i], 'backdrop-filter', num > 0 ? `blur(${num}px)` : 'none')
      }
    } else if (key === 'composerOpacity' || key === 'composerOpacityLight') {
      const seats = document.querySelectorAll('[data-composer-seat]')
      for (let i = 0; i < seats.length; i++) setLocalPreviewProp(seats[i], '--fl-composer-opacity', String(num))
    } else if (key === 'sidebarOpacity' || key === 'sidebarOpacityLight') {
      const sb = document.querySelector('[data-fl-sidebar-col="1"]')
      setLocalPreviewProp(sb, '--fl-sidebar-opacity', String(num))
    } else if (key === 'columnMaxWidth') {
      const content = document.querySelectorAll('[data-conversation-content]')
      for (let i = 0; i < content.length; i++) setLocalPreviewProp(content[i], '--fl-col-max-width', `${num}px`)
    } else if (key === 'parchmentChibiOpacity' || key === 'parchmentChibiOpacityLight') {
      const cols = document.querySelectorAll('[data-chat-flow]')
      for (let i = 0; i < cols.length; i++) setLocalPreviewProp(cols[i], '--fl-parchment-chibi-opacity', String(num))
    }
  }

  const settingsNavTimers = new Set()
  function scheduleNavTimer(fn, ms) {
    if (disposed || typeof window === 'undefined') return 0
    const id = window.setTimeout(() => {
      settingsNavTimers.delete(id)
      if (!disposed) fn()
    }, ms)
    settingsNavTimers.add(id)
    return id
  }

  function openNativeSettings(targetTab) {
    if (disposed) return
    if (targetTab) store.setSettingsTab(targetTab)
    store.setDrawerOpen(false)
    if (typeof document === 'undefined' || typeof window === 'undefined') return

    const focusFlandreSection = () => {
      const modal = document.querySelector('[data-shortcut-modal="settings"]')
      if (!modal) return false
      const navBtns = modal.querySelectorAll('nav button')
      for (let i = 0; i < navBtns.length; i++) {
        const txt = (navBtns[i].textContent || '').trim()
        if (txt.includes('芙兰朵露主题')) {
          navBtns[i].click()
          return true
        }
      }
      return false
    }

    if (focusFlandreSection()) return

    const triggerAccountMenuFallback = () => {
      if (disposed || document.querySelector('[data-shortcut-modal="settings"]')) return
      const btn = document.querySelector('[data-slot="sidebar.settings"] button')
      if (!btn || typeof btn.click !== 'function') return
      btn.click()
      scheduleNavTimer(() => {
        if (document.querySelector('[data-shortcut-modal="settings"]')) return
        const items = document.querySelectorAll('[role="menuitem"], [data-menu-popup] button')
        for (let i = 0; i < items.length; i++) {
          const txt = (items[i].textContent || '').trim()
          if (/^(设置|Settings|Preferences|設定|Paramètres|Einstellungen|Настройки|Configurações|Ajustes)$/i.test(txt) || /设置|Settings/i.test(txt)) {
            items[i].click()
            return
          }
        }
      }, 60)
    }

    // 1. Direct settings trigger button (when settings.launcher isn't occupying sidebar.settings)
    const directBtn = document.querySelector('[data-slot="sidebar.settings"] button[aria-haspopup="dialog"]')
    if (directBtn && typeof directBtn.click === 'function') {
      directBtn.click()
    } else {
      // 2. Dispatch registered settings.open keyboard shortcut (works cleanly on Web even behind AccountMenu)
      scheduleNavTimer(() => {
        if (document.querySelector('[data-shortcut-modal="settings"]')) return
        let dispatched = false
        try {
          const shortcuts = ctx.get?.('shortcuts')
          const catalog = shortcuts?.catalog?.getSnapshot?.()
          const entry = Array.isArray(catalog) ? catalog.find((x) => x && x.id === 'settings.open') : null
          const binding = entry && entry.binding
          if (binding && binding.code) {
            const mods = new Set(Array.isArray(binding.modifiers) ? binding.modifiers : [])
            const isMac = shortcuts?.platform === 'macos'
            const ev = new KeyboardEvent('keydown', {
              code: binding.code,
              key: binding.code === 'Comma' ? ',' : binding.code,
              ctrlKey: mods.has('control') || (mods.has('primary') && !isMac),
              metaKey: mods.has('meta') || (mods.has('primary') && isMac),
              altKey: mods.has('alt'),
              shiftKey: mods.has('shift'),
              bubbles: true,
              cancelable: true,
            })
            window.dispatchEvent(ev)
            dispatched = true
          }
        } catch {}
        // 3. Fallback via AccountMenu popover ("更多" -> "设置") for Desktop native-shortcut mode or custom bindings
        scheduleNavTimer(() => {
          if (!document.querySelector('[data-shortcut-modal="settings"]')) {
            triggerAccountMenuFallback()
          }
        }, dispatched ? 90 : 10)
      }, 25)
    }

    let attempts = 0
    const poll = () => {
      if (focusFlandreSection()) return
      if (++attempts < 20) scheduleNavTimer(poll, 45)
    }
    scheduleNavTimer(poll, 45)
  }

  const ui = createUiComponents(React, store, assets, {
    setTheme: (id) => { ctx.theme.setTheme(id) },
    getScheme: () => (ctx.theme.getTheme()?.active?.colorScheme === 'dark' ? 'dark' : 'light'),
    subscribeScheme: (fn) => ctx.on('theme/change', () => {
      fn(ctx.theme.getTheme()?.active?.colorScheme === 'dark' ? 'dark' : 'light')
    }),
    getPreference: () => (ctx.theme.getTheme()?.preference || 'system'),
    subscribePreference: (fn) => ctx.on('theme/change', () => {
      fn(ctx.theme.getTheme()?.preference || 'system')
    }),
    openNativeSettings,
    previewSlider,
    clearSliderPreview,
  })

  ctx.slots.inject('conversation.hero.frame', () =>
    ctx.slots.register(
      { name: 'conversation.hero.frame', id: 'flandre-hero-frame', order: 10 },
      ui.FlandreHeroFrame,
    ),
  )

  bindConditionalSlot(
    ctx,
    store,
    'conversation.hero.frame',
    (cfg) => cfg.enabled && cfg.hideHomeWhale,
    () =>
      ctx.slots.register(
        { name: 'conversation.hero.frame', id: 'pixel-whale', priority: -10 },
        ui.FlandreWhaleShield,
      ),
  )

  bindConditionalSlot(
    ctx,
    store,
    'shell.bottom',
    (cfg) => cfg.enabled && cfg.showBottomBar,
    () => ctx.slots.register({ name: 'shell.bottom', priority: 10 }, ui.FlandreBottomBar),
  )

  bindConditionalSlot(
    ctx,
    store,
    'sidebar.brand.mark',
    (cfg) => cfg.enabled && cfg.useFlandreBrand,
    () => ctx.slots.register({ name: 'sidebar.brand.mark', priority: -10 }, ui.FlandreBrandMark),
  )

  bindConditionalSlot(
    ctx,
    store,
    'sidebar.brand.name',
    (cfg) => cfg.enabled && cfg.useFlandreBrand,
    () => ctx.slots.register({ name: 'sidebar.brand.name', priority: -10 }, ui.FlandreBrandName),
  )

  bindConditionalSlot(
    ctx,
    store,
    'conversation.hero.brand.mark',
    (cfg) => cfg.enabled && cfg.useFlandreBrand,
    () => ctx.slots.register({ name: 'conversation.hero.brand.mark', priority: -10 }, ui.FlandreBrandMark),
  )

  bindConditionalSlot(
    ctx,
    store,
    'conversation.input.placeholder',
    (cfg) => cfg.enabled && cfg.useCustomPlaceholder,
    () =>
      ctx.slots.register(
        {
          name: 'conversation.input.placeholder',
          priority: 10,
          select: ({ sessionId }) => {
            const cfg = store.getSettings()
            const isDark = ctx.theme.getTheme()?.active?.colorScheme === 'dark'
            const text = isDark ? cfg.customPlaceholder : cfg.customPlaceholderLight
            if (!cfg.enabled || !cfg.useCustomPlaceholder || !text) return null
            return isBlankSession(ctx, sessionId) ? { text } : null
          },
        },
        ui.FlandrePlaceholder,
      ),
  )

  ctx.slots.inject('sidebar.footer.action', () =>
    ctx.slots.register(
      { name: 'sidebar.footer.action', id: 'flandre-sidebar-footer', order: 90 },
      ui.FlandreSidebarFooter,
    ),
  )

  ctx.slots.inject('settings.general.item', () =>
    ctx.slots.register(
      { name: 'settings.general.item', id: 'flandre-theme-settings', order: 12 },
      ui.FlandreSettingsRow,
    ),
  )

  ctx.slots.inject('settings.section', () =>
    ctx.slots.register(
      { name: 'settings.section', id: 'flandre-theme', order: 25, label: '芙兰朵露主题' },
      ui.FlandreSettingsSection,
    ),
  )

  ctx.slots.inject('settings.section.icon', () =>
    ctx.slots.register(
      { name: 'settings.section.icon', id: 'flandre-theme' },
      ui.FlandreSettingsSectionIcon,
    ),
  )

  ctx.slots.inject('settings.section', () =>
    ctx.slots.register(
      { name: 'settings.section', id: 'flandre-ledger', order: 25.1, label: '红魔馆账本' },
      ui.FlandreLedgerSection,
    ),
  )

  ctx.slots.inject('settings.section.icon', () =>
    ctx.slots.register(
      { name: 'settings.section.icon', id: 'flandre-ledger' },
      ui.FlandreLedgerSectionIcon,
    ),
  )

  ctx.slots.inject('shell.overlay', () =>
    ctx.slots.register(
      { name: 'shell.overlay', id: 'flandre-tuner-drawer', order: 80 },
      ui.FlandreFloatingTuner,
    ),
  )

  ctx.effect(() => () => {
    disposed = true
    for (const id of settingsNavTimers) {
      try { window.clearTimeout(id) } catch {}
    }
    settingsNavTimers.clear()
    for (const id of lifecycleTimers) {
      try { window.clearTimeout(id) } catch {}
    }
    lifecycleTimers.clear()
    if (typeof window !== 'undefined' && typeof window.cancelIdleCallback === 'function') {
      for (const idleId of lifecycleIdleIds) {
        try { window.cancelIdleCallback(idleId) } catch {}
      }
    }
    lifecycleIdleIds.clear()
    clearSliderPreview()
    unsubStore()
    unsubUi()
    unsubTheme()
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
    if (runningPoll) window.clearInterval(runningPoll)
    disposeWallpaper()
    disposePrismBar()
    disposeRightbar()
    styleAnchors.dispose()
    warmedImages.clear()
    for (const u of staticPosterCache.values()) {
      if (typeof u === 'string' && u.startsWith('blob:')) {
        try { URL.revokeObjectURL(u) } catch {}
      }
    }
    staticPosterCache.clear()
    staticPosterPending.clear()
    disposeSplash()
    disposeCompanion()
    disposeBootSplashPreview()
    try { if (typeof localStorage !== 'undefined') localStorage.removeItem(BOOT_SCHEME_HINT_KEY) } catch {}
    if (disposeTokens) {
      disposeTokens()
      disposeTokens = null
    }
    clearRunningWhaleTags()
    if (styleEl) {
      styleEl.remove()
      styleEl = null
    }
    if (styleUiEl) {
      styleUiEl.remove()
      styleUiEl = null
    }
    if (typeof document !== 'undefined') {
      const root = document.documentElement
      for (const attr of MANAGED_ATTRS) root.removeAttribute(attr)
      for (const prop of MANAGED_PROPS) root.style.removeProperty(prop)
    }
  }, 'dsh-theme-flandre: cleanup')
}
