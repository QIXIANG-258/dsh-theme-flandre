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
import { FLANDRE_TOKEN_OVERRIDES } from './tokens.js'
import { buildStaticThemeCss } from './styles.js'
import {
  installClickSplash,
  installComposerCompanion,
  installPrismBar,
  installRightbarAvoidance,
  installViewportWallpaper,
  setPrismStreaming,
  triggerPrismSweep,
} from './effects.js'
import { createUiComponents } from './ui.js'

export const name = 'dsh-theme-flandre'
export const inject = ['theme', 'slots']

const PKG_NAME = 'dsh-theme-flandre'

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

function isAnySessionRunning(ctx) {
  try {
    const sessions = ctx.get?.('sessions')
    const snap = sessions?.list?.getSnapshot?.()
    if (snap && snap.byId && typeof snap.byId === 'object') {
      for (const entry of Object.values(snap.byId)) {
        if (entry && entry.running === true) return true
      }
    }
  } catch {
    // fallback to DOM signal
  }
  if (typeof document !== 'undefined') {
    if (document.querySelector('[data-chat-running], [data-composer-seat] button[aria-label*="Stop"], [data-composer-seat] button[aria-label*="停止"]')) {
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
    avatarIcon: assetUrl('flandre-avatar.webp'),
    grainTile: assetUrl('grain.webp'),
    caretIdle: assetUrl('caret-idle.webp'),
    caretRun: assetUrl('caret-run.webp'),
    cursor: assetUrl('cursor.png'),
    sticker: assetUrl('chibi-idle-kazu.webp'),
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

  let styleEl = null
  if (typeof document !== 'undefined') {
    styleEl = document.createElement('style')
    styleEl.setAttribute('data-dsh-theme-flandre', '1')
    styleEl.textContent = buildStaticThemeCss()
    document.head.appendChild(styleEl)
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
    'data-flandre-wp-blur',
    'data-flandre-col-blur',
    'data-flandre-chat-pixel',
    'data-flandre-floating-sidebar',
    'data-flandre-ornaments',
    'data-flandre-ornament-strength',
    'data-flandre-composer-ornaments',
    'data-flandre-parchment-chibi',
    'data-flandre-parchment-watermark',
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
    '--fl-chat-wp-dark',
    '--fl-chat-wp-light',
    '--fl-chibi-idle',
    '--fl-chibi-think',
    '--fl-parchment-chibi-idle',
    '--fl-parchment-chibi-think',
    '--fl-parchment-chibi-opacity',
    '--fl-avatar-icon',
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

  function warmImage(url) {
    if (typeof Image === 'undefined' || !url || warmedImages.has(url)) return
    const img = new Image()
    img.decoding = 'async'
    img.src = url
    warmedImages.set(url, img)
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

  function syncDocumentState(cfg) {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    const isDark = ctx.theme.getTheme()?.active?.colorScheme === 'dark'

    if (!cfg.enabled) {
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

    setRootAttr(root, 'data-flandre-theme', '1')
    setRootAttr(root, 'data-flandre-scheme', isDark ? 'dark' : 'light')
    setRootAttr(root, 'data-flandre-wallpaper', cfg.wallpaperEnabled ? '1' : '0')
    setRootAttr(root, 'data-flandre-wp-blur', cfg.wallpaperBlur > 0 ? '1' : '0')
    setRootAttr(root, 'data-flandre-col-blur', cfg.columnBlur > 0 ? '1' : '0')
    setRootAttr(root, 'data-flandre-chat-pixel', chatPixel ? '1' : '0')
    setRootAttr(root, 'data-flandre-floating-sidebar', cfg.floatingSidebar ? '1' : '0')
    setRootAttr(root, 'data-flandre-ornaments', cfg.showOrnaments ? '1' : '0')
    setRootAttr(root, 'data-flandre-ornament-strength', cfg.ornamentStrength || 'medium')
    setRootAttr(root, 'data-flandre-composer-ornaments', cfg.showComposerOrnaments ? '1' : '0')
    setRootAttr(root, 'data-flandre-parchment-chibi', cfg.parchmentChibiMode || 'bottom')
    setRootAttr(root, 'data-flandre-parchment-watermark', cfg.parchmentWatermark ? '1' : '0')
    setRootAttr(root, 'data-flandre-brand', cfg.useFlandreBrand ? '1' : '0')
    setRootAttr(root, 'data-flandre-prism', cfg.showPrismBar ? '1' : '0')
    setRootAttr(root, 'data-flandre-cursor', cfg.useCustomCursor ? '1' : '0')
    setRootAttr(root, 'data-flandre-col-clear', cfg.columnOpacity === 0 ? '1' : '0')
    setRootAttr(root, 'data-flandre-low-col', cfg.columnOpacity <= 25 ? '1' : '0')
    setRootAttr(root, 'data-flandre-sidebar-width', cfg.sidebarWidth > 0 ? 'custom' : 'auto')
    setRootAttr(root, 'data-flandre-col-width', cfg.columnMaxWidth > 0 ? 'custom' : 'auto')
    setRootAttr(root, 'data-flandre-hide-whale', cfg.hideHomeWhale ? '1' : '0')
    setRootAttr(root, 'data-flandre-custom-headline', cfg.useCustomHeroHeadline ? '1' : '0')
    const badgeTrimmed = (cfg.heroBadge || '').trim()
    setRootAttr(root, 'data-flandre-hide-hero-badge', cfg.useCustomHeroHeadline && !badgeTrimmed ? '1' : '0')

    const baseWash = isDark ? cfg.wallpaperWashDark : cfg.wallpaperWashLight
    const finalWash = cfg.strongContrast ? Math.min(0.92, baseWash / 100 + 0.42) : baseWash / 100

    setRootProp(root, '--fl-hero-wp-dark', `url("${heroDarkUrl}")`)
    setRootProp(root, '--fl-hero-wp-light', `url("${heroLightUrl}")`)
    setRootProp(root, '--fl-chat-wp-dark', `url("${chatDarkUrl}")`)
    setRootProp(root, '--fl-chat-wp-light', `url("${chatLightUrl}")`)
    setRootProp(root, '--fl-chibi-idle', `url("${chibi.idle}")`)
    setRootProp(root, '--fl-chibi-think', `url("${chibi.think}")`)
    setRootProp(root, '--fl-parchment-chibi-idle', `url("${parchmentChibi.idle}")`)
    setRootProp(root, '--fl-parchment-chibi-think', `url("${parchmentChibi.think}")`)
    // Keep both parchment Chibi poses decoded in memory so idle <-> think swap never flashes blank after long tasks
    warmImage(parchmentChibi.idle)
    warmImage(parchmentChibi.think)
    setRootProp(root, '--fl-parchment-chibi-opacity', String(cfg.parchmentChibiOpacity))
    setRootProp(root, '--fl-avatar-icon', `url("${assets.avatarIcon}")`)
    setRootProp(root, '--fl-grain-tile', `url("${assets.grainTile}")`)
    setRootProp(root, '--fl-caret-idle', `url("${assets.caretIdle}")`)
    setRootProp(root, '--fl-caret-run', `url("${assets.caretRun}")`)
    setRootProp(root, '--fl-cursor-url', `url("${assets.cursor}") 4 4, auto`)

    setRootProp(root, '--fl-wash-opacity', String(Number(finalWash.toFixed(3))))
    setRootProp(root, '--fl-wallpaper-blur', `${cfg.wallpaperBlur}px`)
    setRootProp(root, '--fl-wallpaper-scale', cfg.wallpaperBlur > 0 ? '1.03' : '1')
    setRootProp(root, '--fl-col-opacity', String(cfg.columnOpacity))
    setRootProp(root, '--fl-col-blur', `${cfg.columnBlur}px`)
    setRootProp(root, '--fl-col-max-width', `${cfg.columnMaxWidth}px`)
    setRootProp(root, '--fl-sidebar-opacity', String(cfg.sidebarOpacity))
    setRootProp(root, '--fl-sidebar-width-px', `${cfg.sidebarWidth || 280}px`)
    setRootProp(root, '--fl-composer-opacity', String(cfg.composerOpacity))
    setRootProp(root, '--fl-bottom-bar-h', cfg.showBottomBar ? '24px' : '0px')
    setRootProp(root, '--fl-hero-headline', JSON.stringify(cfg.heroHeadline || ''))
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
  syncTokenLayer(initial.enabled)
  syncDocumentState(initial)

  const unsubStore = store.subscribe((cfg) => {
    syncTokenLayer(cfg.enabled)
    syncDocumentState(cfg)
  })
  const unsubUi = store.subscribeUi((open) => {
    if (typeof document !== 'undefined') {
      setRootAttr(document.documentElement, 'data-flandre-tuner-open', open ? '1' : null)
    }
  })
  const unsubTheme = ctx.on('theme/change', () => {
    syncDocumentState(store.getSettings())
  })

  // Track AI running state for companion patrol, prism ambient glow, completion sweep & Chibi dual-state
  // Pauses while tab is hidden, only writes root attrs on actual transition, and tags running whale once (zero :has() in chat flow!)
  let prevRunning = false
  function tagRunningWhale() {
    if (typeof document === 'undefined') return
    const flow = document.querySelector('[data-chat-flow]:not([data-step-process-content])')
    if (!flow) return
    const pathEl = flow.querySelector('svg path[d^="M8.844 13.742"]')
    const hostSpan = pathEl?.closest('span[aria-hidden="true"]')
    if (hostSpan && !hostSpan.hasAttribute('data-flandre-running-prism')) {
      hostSpan.setAttribute('data-flandre-running-prism', '1')
    }
  }

  const onVisibilityChange = () => {
    if (typeof document === 'undefined') return
    setRootAttr(document.documentElement, 'data-flandre-page-hidden', document.hidden ? '1' : null)
    if (document.hidden) setPrismStreaming(false)
    else if (prevRunning) setPrismStreaming(true)
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', onVisibilityChange)
  }

  const runningPoll = typeof window !== 'undefined'
    ? window.setInterval(() => {
        if (typeof document !== 'undefined' && document.hidden) return
        const now = isAnySessionRunning(ctx)
        if (now !== prevRunning) {
          store.setAiRunning(now)
          if (typeof document !== 'undefined') {
            setRootAttr(document.documentElement, 'data-flandre-ai-running', now ? '1' : null)
          }
          setPrismStreaming(now)
          if (prevRunning && !now) {
            triggerPrismSweep()
          }
          prevRunning = now
        }
        if (now && store.getSettings().useFlandreBrand) {
          tagRunningWhale()
        }
      }, 450)
    : 0

  const disposeWallpaper = installViewportWallpaper(store)
  const disposePrismBar = installPrismBar(store)
  const disposeRightbar = installRightbarAvoidance(store)
  const disposeSplash = installClickSplash(store)
  const disposeCompanion = installComposerCompanion(store, () => isAnySessionRunning(ctx))

  const ui = createUiComponents(React, store, assets, {
    setTheme: (id) => { ctx.theme.setTheme(id) },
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
            if (!cfg.enabled || !cfg.useCustomPlaceholder || !cfg.customPlaceholder) return null
            return isBlankSession(ctx, sessionId) ? { text: cfg.customPlaceholder } : null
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

  ctx.slots.inject('shell.overlay', () =>
    ctx.slots.register(
      { name: 'shell.overlay', id: 'flandre-tuner-drawer', order: 80 },
      ui.FlandreFloatingTuner,
    ),
  )

  ctx.effect(() => () => {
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
    warmedImages.clear()
    disposeSplash()
    disposeCompanion()
    if (disposeTokens) {
      disposeTokens()
      disposeTokens = null
    }
    if (styleEl) {
      styleEl.remove()
      styleEl = null
    }
    if (typeof document !== 'undefined') {
      const root = document.documentElement
      for (const attr of MANAGED_ATTRS) root.removeAttribute(attr)
      for (const prop of MANAGED_PROPS) root.style.removeProperty(prop)
    }
  }, 'dsh-theme-flandre: cleanup')
}
