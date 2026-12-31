/**
 * dsh-theme-flandre — React UI components (v0.4.6, zero JSX compiler required).
 *
 * 1. FlandreHeroFrame (`conversation.hero.frame` HOC slot):
 *    - Viewport canvas wallpaper, hardware-decoded MP4 live cover, Hero particle layer, Zen View,
 *      centered winged Flandre quote pill, and optional Hero bottom-left chibi sticker
 * 2. FlandreBottomBar (`shell.bottom` single slot, priority 10):
 *    - 24px Scarlet Devil Mansion status bar with top 1px prism line & 3-color jewel diamonds
 * 3. FlandreBrandMark & FlandreBrandName (`sidebar.brand.*` & `conversation.hero.brand.mark`, priority -10):
 *    - Crisp vector 7-color crystal wing crest + "Scarlet" wordmark
 * 4. FlandrePlaceholder (`conversation.input.placeholder` chain slot, inline)
 * 5. FlandreSidebarFooter (`sidebar.footer.action` list slot)
 * 6. FlandreSettingsRow (`settings.general.item` list slot)
 * 7. FlandreSettingsSection (`settings.section` — 4-tab complete configuration center)
 * 8. FlandreFloatingTuner (`shell.overlay` — 3-tab streamlined live tuning studio)
 */

import {
  ATMOSPHERE_PRESETS,
  CHAT_DARK_PRESETS,
  CHAT_LIGHT_PRESETS,
  CHIBI_STYLE_PRESETS,
  DEFAULT_SETTINGS,
  HERO_DARK_PRESETS,
  HERO_HEADLINE_DARK_PRESETS,
  HERO_HEADLINE_LIGHT_PRESETS,
  HERO_LIGHT_PRESETS,
  HERO_QUOTE_DARK_PRESETS,
  HERO_QUOTE_LIGHT_PRESETS,
  PARCHMENT_CHIBI_PRESETS,
  PLACEHOLDER_DARK_PRESETS,
  PLACEHOLDER_LIGHT_PRESETS,
  detectAtmospherePreset,
  getAtmospherePresetPatch,
} from './config.js'
import { mountHeroAtmosphere, resolveAtmosphereScene } from './atmosphere.js'
import { previewBootSplash } from './effects.js'
import { createPanelControls } from './ui-controls.js'
import { createLedgerComponents } from './ledger-ui.js'

export function createUiComponents(React, store, assets, themeApi) {
  const h = React.createElement
  const PLUGIN_VERSION = typeof FLANDRE_VERSION === 'string' && FLANDRE_VERSION ? FLANDRE_VERSION : '0.4.6'
  const {
    PanelIcon,
    FlandreLineCrest,
    SegmentedTabBar,
    AtmospherePresetBar,
    JewelSlider,
    DraftTextInput,
    CompactToggle,
    SegmentedControl,
    VisualGalleryPicker,
  } = createPanelControls(React, assets)

  function useThemeSettings() {
    const [settings, setSettings] = React.useState(() => store.getSettings())
    React.useEffect(() => store.subscribe(setSettings), [])
    return settings
  }

  function useDrawerOpen() {
    const [open, setOpen] = React.useState(() => store.isDrawerOpen())
    React.useEffect(() => store.subscribeUi(setOpen), [])
    return open
  }

  function useSettingsTab() {
    const [tab, setTab] = React.useState(() => store.getSettingsTab())
    React.useEffect(() => store.subscribeSettingsTab(setTab), [])
    return [tab, (next) => { store.setSettingsTab(next) }]
  }

  function useColorScheme() {
    const [scheme, setScheme] = React.useState(() => (themeApi && typeof themeApi.getScheme === 'function' ? themeApi.getScheme() : 'dark'))
    React.useEffect(() => {
      if (!themeApi || typeof themeApi.subscribeScheme !== 'function') return undefined
      return themeApi.subscribeScheme(setScheme)
    }, [])
    return scheme
  }

  function useFallbackTheme() {
    const [fallback, setFallback] = React.useState(() => ({
      scheme: themeApi && typeof themeApi.getScheme === 'function' ? themeApi.getScheme() : 'dark',
      pref: themeApi && typeof themeApi.getPreference === 'function' ? themeApi.getPreference() : 'system',
    }))
    React.useEffect(() => {
      if (!themeApi) return undefined
      const read = () => ({
        scheme: typeof themeApi.getScheme === 'function' ? themeApi.getScheme() : 'dark',
        pref: typeof themeApi.getPreference === 'function' ? themeApi.getPreference() : 'system',
      })
      const sync = () => {
        const next = read()
        setFallback((prev) => (prev.scheme === next.scheme && prev.pref === next.pref ? prev : next))
      }
      sync()
      const unsubScheme = typeof themeApi.subscribeScheme === 'function' ? themeApi.subscribeScheme(sync) : null
      const unsubPref = typeof themeApi.subscribePreference === 'function' ? themeApi.subscribePreference(sync) : null
      return () => {
        if (unsubScheme) unsubScheme()
        if (unsubPref) unsubPref()
      }
    }, [])
    return { isDark: fallback.scheme === 'dark', pref: fallback.pref }
  }

  /* Rules-of-Hooks pure component-level adapter: never conditionally dispatches different Hooks on one fiber */
  function withResolvedTheme(Inner) {
    function HostThemeAdapter(props) {
      const snap = props.useTheme((s) => s)
      const scheme = snap?.active?.colorScheme || (themeApi && typeof themeApi.getScheme === 'function' ? themeApi.getScheme() : 'dark')
      const pref = snap?.preference || (themeApi && typeof themeApi.getPreference === 'function' ? themeApi.getPreference() : 'system')
      return h(Inner, { ...props, resolvedTheme: { isDark: scheme === 'dark', pref } })
    }
    function FallbackThemeAdapter(props) {
      const resolvedTheme = useFallbackTheme()
      return h(Inner, { ...props, resolvedTheme })
    }
    return function ResolvedThemeGate(props) {
      return typeof props.useTheme === 'function'
        ? h(HostThemeAdapter, { ...props, key: 'host-theme' })
        : h(FallbackThemeAdapter, { ...props, key: 'fallback-theme' })
    }
  }

  /* ── Vector 7-Color Crystal Wing Crest SVG (sidebar & Hero brand mark) ── */
  function FlandreBrandMark(props) {
    const size = Number(props.size) || 24
    return h(
      'svg',
      {
        className: 'fl-brand-crest',
        width: size,
        height: size,
        viewBox: '0 0 36 36',
        fill: 'none',
        'aria-hidden': 'true',
      },
      h('path', {
        d: 'M4 13.5C8.5 8.2 13.8 10.6 18 16C22.2 10.6 27.5 8.2 32 13.5',
        stroke: 'currentColor',
        strokeOpacity: 0.72,
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }),
      h('path', { d: 'M7 14L8.7 19.5L7 22.8L5.3 19.5Z', fill: '#38BDF8' }),
      h('path', { d: 'M11.3 13.2L13 18.8L11.3 22.2L9.6 18.8Z', fill: '#52B788' }),
      h('path', { d: 'M15.1 15L16.5 19.8L15.1 22.8L13.7 19.8Z', fill: '#E8B858' }),
      h('path', {
        d: 'M18 10.5L21 16L18 24.5L15 16Z',
        fill: '#E84A5F',
        stroke: '#D8B680',
        strokeWidth: 0.85,
      }),
      h('path', { d: 'M20.9 15L22.3 19.8L20.9 22.8L19.5 19.8Z', fill: '#F28C38' }),
      h('path', { d: 'M24.7 13.2L26.4 18.8L24.7 22.2L23 18.8Z', fill: '#A855F7' }),
      h('path', { d: 'M29 14L30.7 19.5L29 22.8L27.3 19.5Z', fill: '#6FA9D8' }),
      h('circle', { cx: 18, cy: 7.4, r: 1.4, fill: '#D8B680' }),
    )
  }

  function FlandreBrandName() {
    return h(
      'span',
      { className: 'fl-brand-wordmark' },
      h('span', { className: 'fl-brand-title' }, 'Scarlet'),
    )
  }

  /* ── Placeholder Chain Component (inline text only; live-updates across Dark <-> Light) ── */
  function FlandrePlaceholderInner(props) {
    const settings = useThemeSettings()
    const { isDark } = props.resolvedTheme
    const text = isDark ? settings.customPlaceholder : settings.customPlaceholderLight
    return h(React.Fragment, null, text || (props.matched && props.matched.text) || '')
  }
  const FlandrePlaceholder = withResolvedTheme(FlandrePlaceholderInner)

  /* ── Official Home Whale Shield (`conversation.hero.frame`, id: 'pixel-whale', priority -10) ── */
  function FlandreWhaleShield(props) {
    return h(React.Fragment, null, props.children)
  }

  /* ── Hardware-decoded H.264 MP4 Live Wallpaper Layer ── */
  const warmedMediaUrls = new Set()

  function warmMediaUrl(url) {
    if (!url || warmedMediaUrls.has(url) || typeof fetch !== 'function') return
    warmedMediaUrls.add(url)
    fetch(url, { credentials: 'same-origin' })
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .catch(() => { warmedMediaUrls.delete(url) })
  }

  function warmImageUrl(url) {
    if (!url || warmedMediaUrls.has(url) || typeof Image === 'undefined') return
    warmedMediaUrls.add(url)
    const img = new Image()
    img.decoding = 'async'
    img.src = url
  }

  function FlandreHeroVideo(props) {
    const videoRef = React.useRef(null)
    const [readySrc, setReadySrc] = React.useState('')
    const ready = readySrc === props.src
    const [reducedMotion, setReducedMotion] = React.useState(() => {
      try {
        return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      } catch {
        return false
      }
    })

    React.useEffect(() => {
      if (typeof window === 'undefined' || !window.matchMedia) return undefined
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
      const onChange = () => { setReducedMotion(mq.matches) }
      mq.addEventListener?.('change', onChange)
      return () => { mq.removeEventListener?.('change', onChange) }
    }, [])

    React.useEffect(() => {
      const v = videoRef.current
      if (!v || reducedMotion || !props.src) return undefined
      const markReady = () => {
        if (v.readyState >= 2) setReadySrc(props.src)
      }
      const syncPlay = () => {
        if (typeof document !== 'undefined' && document.hidden) {
          try { v.pause() } catch {}
        } else {
          markReady()
          const p = v.play()
          if (p && typeof p.catch === 'function') p.catch(() => {})
        }
      }
      syncPlay()
      if (typeof document === 'undefined') return undefined
      document.addEventListener('visibilitychange', syncPlay)
      return () => {
        document.removeEventListener('visibilitychange', syncPlay)
        try { v.pause() } catch {}
      }
    }, [props.src, reducedMotion])

    React.useEffect(() => () => {
      const v = videoRef.current
      if (!v) return
      try {
        v.pause()
        v.removeAttribute('src')
        v.load()
      } catch {}
    }, [])

    React.useEffect(() => {
      if (!ready || reducedMotion || typeof window === 'undefined') return undefined
      if (typeof document !== 'undefined' && document.hidden) return undefined
      let idleId = 0
      const runWarm = () => {
        if (typeof document !== 'undefined' && document.hidden) return
        if (props.src) warmMediaUrl(props.src)
        if (props.preloadTwinSrc) warmMediaUrl(props.preloadTwinSrc)
        if (props.preloadTwinPoster) warmImageUrl(props.preloadTwinPoster)
      }
      const timer = window.setTimeout(() => {
        if (typeof window.requestIdleCallback === 'function') {
          idleId = window.requestIdleCallback(runWarm, { timeout: 2000 })
        } else {
          runWarm()
        }
      }, 650)
      return () => {
        window.clearTimeout(timer)
        if (idleId && typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleId)
      }
    }, [ready, reducedMotion, props.src, props.preloadTwinSrc, props.preloadTwinPoster])

    if (reducedMotion || !props.src) return null

    return h('video', {
      ref: videoRef,
      className: 'fl-wallpaper-video',
      'data-ready': ready ? '1' : '0',
      style: props.objectPosition ? { objectPosition: props.objectPosition } : undefined,
      src: props.src,
      autoPlay: true,
      loop: true,
      muted: true,
      playsInline: true,
      preload: 'auto',
      disablePictureInPicture: true,
      disableRemotePlayback: true,
      onLoadedData: () => {
        setReadySrc(props.src)
        const v = videoRef.current
        if (v && v.paused && !(typeof document !== 'undefined' && document.hidden)) {
          const p = v.play()
          if (p && typeof p.catch === 'function') p.catch(() => {})
        }
      },
      onPlaying: () => { setReadySrc(props.src) },
      onCanPlay: () => {
        const v = videoRef.current
        if (v && v.paused && !(typeof document !== 'undefined' && document.hidden)) {
          const p = v.play()
          if (p && typeof p.catch === 'function') p.catch(() => {})
        }
      },
      onError: () => { setReadySrc('') },
    })
  }

  /* ── Native Hero Live Atmosphere Particle Canvas ── */
  function FlandreHeroAtmosphereCanvas(props) {
    const canvasRef = React.useRef(null)
    React.useEffect(() => {
      const el = canvasRef.current
      if (!el || !props.scene) return undefined
      return mountHeroAtmosphere(el, props.scene)
    }, [props.scene])
    return h('canvas', {
      ref: canvasRef,
      className: 'fl-wallpaper-atmosphere',
      'data-visible': props.visible ? '1' : '0',
      'aria-hidden': 'true',
    })
  }

  function FlandreHeroAtmosphere(props) {
    const [mounted, setMounted] = React.useState(Boolean(props.active))
    const [visible, setVisible] = React.useState(Boolean(props.active))
    const lastSceneRef = React.useRef(props.scene || '')
    if (props.scene) lastSceneRef.current = props.scene

    React.useEffect(() => {
      if (props.active) {
        setMounted(true)
        if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
          setVisible(true)
          return undefined
        }
        const id = window.requestAnimationFrame(() => { setVisible(true) })
        return () => { window.cancelAnimationFrame(id) }
      }
      setVisible(false)
      if (typeof window === 'undefined') {
        setMounted(false)
        return undefined
      }
      const t = window.setTimeout(() => { setMounted(false) }, 580)
      return () => { window.clearTimeout(t) }
    }, [props.active])

    if (!mounted || !lastSceneRef.current) return null
    return h(FlandreHeroAtmosphereCanvas, { scene: lastSceneRef.current, visible })
  }

  /* ── 1. conversation.hero.frame ── */
  function FlandreHeroFrame(props) {
    const settings = useThemeSettings()
    const scheme = useColorScheme()
    const isHero = Boolean(props.hero)
    const [zenView, setZenView] = React.useState(false)

    React.useEffect(() => {
      if (!isHero && zenView) setZenView(false)
    }, [isHero, zenView])

    React.useEffect(() => {
      if (typeof document === 'undefined') return undefined
      const active = Boolean(settings.enabled && isHero && zenView)
      if (active) document.documentElement.setAttribute('data-flandre-hero-zen', '1')
      else document.documentElement.removeAttribute('data-flandre-hero-zen')
      if (typeof window !== 'undefined') window.dispatchEvent(new Event('resize'))
      return () => {
        document.documentElement.removeAttribute('data-flandre-hero-zen')
      }
    }, [settings.enabled, isHero, zenView])

    React.useEffect(() => {
      if (!zenView || !isHero || typeof document === 'undefined') return undefined
      const onKey = (ev) => {
        if (ev.key === 'Escape') setZenView(false)
      }
      document.addEventListener('keydown', onKey)
      return () => { document.removeEventListener('keydown', onKey) }
    }, [zenView, isHero])

    if (!settings.enabled) {
      return h(React.Fragment, null, props.children)
    }

    const isDark = scheme === 'dark'
    const heroPreset = (isDark ? HERO_DARK_PRESETS : HERO_LIGHT_PRESETS)
      .find((x) => x.id === (isDark ? settings.heroDarkWallpaper : settings.heroLightWallpaper))
      || (isDark ? HERO_DARK_PRESETS[0] : HERO_LIGHT_PRESETS[0])
    const chatPreset = (isDark ? CHAT_DARK_PRESETS : CHAT_LIGHT_PRESETS)
      .find((x) => x.id === (isDark ? settings.chatDarkWallpaper : settings.chatLightWallpaper))
      || (isDark ? CHAT_DARK_PRESETS[0] : CHAT_LIGHT_PRESETS[0])
    const wantsHeroAnimated = isDark ? settings.heroDarkAnimated : settings.heroLightAnimated
    const showHeroVideo = Boolean(
      settings.wallpaperEnabled
      && wantsHeroAnimated
      && heroPreset.videoFile
      && (isHero || !chatPreset.file),
    )
    const activeAtmosphere = isDark ? settings.showHeroAtmosphere : settings.showHeroAtmosphereLight
    const showAtmosphere = Boolean(settings.wallpaperEnabled && isHero && activeAtmosphere)
    const atmosphereScene = showAtmosphere ? resolveAtmosphereScene(isDark, heroPreset.id) : ''

    const twinPreset = (isDark ? HERO_LIGHT_PRESETS : HERO_DARK_PRESETS)
      .find((x) => x.id === (isDark ? heroPreset.pairLight : heroPreset.pairDark))
    const twinVideoSrc = isHero && twinPreset?.videoFile && (isDark ? settings.heroLightAnimated : settings.heroDarkAnimated)
      ? assets.mediaUrl(twinPreset.videoFile)
      : ''
    const twinPosterSrc = isHero && twinPreset?.file ? assets.assetUrl(twinPreset.file) : ''

    return h(
      React.Fragment,
      null,
      settings.wallpaperEnabled
        ? h(
            'div',
            {
              className: 'fl-canvas-wallpaper',
              'aria-hidden': 'true',
              'data-mode': isHero ? 'hero' : 'active',
            },
            h('div', { className: 'fl-wallpaper-img fl-wallpaper-hero' }),
            h('div', { className: 'fl-wallpaper-img fl-wallpaper-chat' }),
            showHeroVideo
              ? h(FlandreHeroVideo, {
                  src: assets.mediaUrl(heroPreset.videoFile),
                  preloadTwinSrc: twinVideoSrc,
                  preloadTwinPoster: twinPosterSrc,
                  objectPosition: isHero ? (heroPreset.pos || 'right center') : 'center center',
                })
              : null,
            h(FlandreHeroAtmosphere, { active: showAtmosphere, scene: atmosphereScene }),
            h('div', { className: 'fl-wallpaper-wash' }),
            h('div', { className: 'fl-wallpaper-vignette' }),
          )
        : null,
      isHero && settings.wallpaperEnabled
        ? h(
            'button',
            {
              type: 'button',
              className: 'fl-hero-zen-btn',
              'data-active': zenView ? '1' : '0',
              title: zenView ? '退出纯享观景（Esc）' : '纯享观景模式 · 隐藏输入框欣赏动态封面',
              onClick: () => { setZenView((v) => !v) },
            },
            h(
              'svg',
              {
                width: 14,
                height: 14,
                viewBox: '0 0 24 24',
                fill: 'none',
                stroke: 'currentColor',
                strokeWidth: 1.9,
                strokeLinecap: 'round',
                strokeLinejoin: 'round',
                'aria-hidden': 'true',
              },
              zenView
                ? h(
                    React.Fragment,
                    null,
                    h('path', { d: 'M17.94 17.94A10.07 10.07 0 0 1 12 20c-6.2 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94' }),
                    h('path', { d: 'M9.9 4.24A9.12 9.12 0 0 1 12 4c6.2 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19' }),
                    h('line', { x1: 2, y1: 2, x2: 22, y2: 22 }),
                  )
                : h(
                    React.Fragment,
                    null,
                    h('path', { d: 'M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z' }),
                    h('circle', { cx: 12, cy: 12, r: 2.8 }),
                  ),
            ),
            h('span', null, zenView ? '退出观景' : '纯享观景'),
          )
        : null,
      isHero && settings.showHeroQuote && (isDark ? settings.heroQuote : settings.heroQuoteLight)
        ? h(
            'div',
            { className: 'fl-hero-quote-wrap', 'data-flandre-hero-quote': '1' },
            h(
              'div',
              { className: 'fl-hero-quote-pill' },
              h('span', { className: 'fl-quote-diamond', 'aria-hidden': 'true' }),
              h('span', { className: 'fl-hero-quote-text' }, isDark ? settings.heroQuote : settings.heroQuoteLight),
              h('span', { className: 'fl-quote-diamond', 'aria-hidden': 'true' }),
            ),
          )
        : null,
      isHero && settings.showStickerHero
        ? h(
            'div',
            { className: 'fl-hero-sticker', 'aria-hidden': 'true' },
            h('img', {
              src: assets.resolveChibi(settings.chibiStyle).idle,
              alt: '',
              draggable: false,
            }),
          )
        : null,
      props.children,
    )
  }

  /* ── 2. shell.bottom (24px Scarlet Devil Mansion Status Bar) ── */
  function FlandreBottomBarInner(props) {
    const settings = useThemeSettings()
    const drawerOpen = useDrawerOpen()
    const { isDark } = props.resolvedTheme

    const activeOrnStrength = isDark ? settings.ornamentStrength : settings.ornamentStrengthLight
    const strengthLabel = !settings.showOrnaments
      ? '花纹·关'
      : activeOrnStrength === 'subtle'
        ? '花纹·轻'
        : activeOrnStrength === 'rich'
          ? '花纹·浓'
          : '花纹·中'

    const colOpacity = isDark ? settings.columnOpacity : settings.columnOpacityLight

    return h(
      'div',
      { className: 'fl-bottom-bar', 'data-flandre-bottom-bar': '1' },
      h(
        'div',
        { className: 'fl-bottom-group' },
        h(
          'button',
          {
            type: 'button',
            className: 'fl-bottom-btn',
            title: '快速切换 0% 全透 / 恢复阅读纸',
            onClick: () => { store.toggleClearPaper(isDark) },
          },
          colOpacity === 0 ? '阅读纸 0% 全透' : `阅读纸 ${colOpacity}%`,
        ),
        h('span', { className: 'fl-jewel-sep', 'data-jewel': '2', 'aria-hidden': 'true' }),
        h('span', { className: 'fl-bottom-item' }, strengthLabel),
      ),
      h(
        'div',
        { className: 'fl-bottom-group' },
        h(
          'button',
          {
            type: 'button',
            className: 'fl-bottom-btn',
            title: '一键切换暗/浅双态',
            onClick: () => { themeApi.setTheme(isDark ? 'light' : 'dark') },
          },
          isDark ? '切浅色' : '切暗色',
        ),
        h('span', { className: 'fl-jewel-sep', 'data-jewel': '3', 'aria-hidden': 'true' }),
        h(
          'button',
          {
            type: 'button',
            className: 'fl-bottom-btn',
            'data-active': drawerOpen ? '1' : '0',
            onClick: () => { store.toggleDrawer() },
          },
          drawerOpen ? '收起调音' : '实时调音',
        ),
      ),
    )
  }

  /* ── 3. sidebar.footer.action ── */
  function FlandreSidebarFooter(props) {
    const settings = useThemeSettings()
    const drawerOpen = useDrawerOpen()
    const wide = Boolean(props.wide)
    const chibi = assets.resolveChibi(settings.chibiStyle)

    return h(
      'div',
      { className: 'fl-sidebar-footer-stack' },
      wide && settings.enabled && settings.showStickerSidebar
        ? h(
            'div',
            { className: 'fl-sidebar-sticker', 'aria-hidden': 'true' },
            h('img', { src: chibi.idle, alt: '', draggable: false }),
          )
        : null,
      h(
        'button',
        {
          type: 'button',
          className: 'fl-sidebar-trigger',
          'data-wide': wide ? '1' : '0',
          'data-active': drawerOpen ? '1' : '0',
          title: '芙兰朵露主题调音',
          'aria-label': '芙兰朵露主题调音',
          onClick: () => { store.toggleDrawer() },
        },
        h(FlandreLineCrest, { size: wide ? 18 : 20, className: 'fl-line-crest fl-trigger-crest' }),
        wide ? h('span', { className: 'fl-trigger-label' }, '芙兰朵露主题') : null,
        wide
          ? h('span', { className: 'fl-trigger-badge' }, settings.enabled ? '红魔馆' : '已暂停')
          : null,
      ),
    )
  }

  /* ── 4. settings.general.item ── */
  function FlandreSettingsRow() {
    const settings = useThemeSettings()

    return h(
      'div',
      { className: 'fl-settings-row' },
      h(
        'div',
        { className: 'fl-settings-info' },
        h(
          'div',
          { className: 'fl-settings-title' },
          h(FlandreLineCrest, { size: 18, className: 'fl-line-crest' }),
          h('span', null, '芙兰朵露 · 红魔馆主题'),
        ),
        h(
          'div',
          { className: 'fl-settings-desc' },
          '双态壁纸、通透阅读纸、红魔馆细饰与芙兰伴读定制',
        ),
      ),
      h(
        'div',
        { className: 'fl-settings-actions' },
        h(
          'button',
          {
            type: 'button',
            className: 'fl-btn-subtle',
            onClick: () => { store.updateSettings({ enabled: !settings.enabled }) },
          },
          settings.enabled ? '暂停' : '启用',
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'fl-mode-btn',
            'data-active': '1',
            onClick: () => {
              if (typeof document !== 'undefined') {
                const modal = document.querySelector('[data-shortcut-modal="settings"]')
                if (modal) {
                  const closeBtn = Array.from(modal.querySelectorAll('button')).find((b) =>
                    /^(关闭|Close)$/i.test((b.textContent || '').trim()),
                  )
                  if (closeBtn) closeBtn.click()
                }
              }
              store.setDrawerOpen(true)
            },
          },
          '实时调音',
        ),
      ),
    )
  }

  /* ── Shared Panel Tab Content Renderers (single source of truth for Drawer & Settings) ── */
  const SCHEME_OPTIONS = [
    { id: 'dark', label: '绯夜暗色', icon: 'moon' },
    { id: 'light', label: '羊皮浅色', icon: 'sun' },
    { id: 'system', label: '跟随系统', icon: 'monitor' },
  ]

  const DRAWER_TABS = [
    { id: 'gallery', label: '画廊', icon: 'gallery' },
    { id: 'surface', label: '质感', icon: 'surface' },
    { id: 'detail', label: '细饰', icon: 'detail' },
  ]

  const SETTINGS_TABS = [
    { id: 'gallery', label: '画廊', icon: 'gallery' },
    { id: 'surface', label: '质感', icon: 'surface' },
    { id: 'copy', label: '文案', icon: 'copy' },
    { id: 'detail', label: '细饰', icon: 'detail' },
  ]

  function applyAtmospherePreset(presetId, isDark) {
    const patch = getAtmospherePresetPatch(presetId, isDark)
    if (patch) {
      store.setLastPreset(isDark, presetId)
      store.updateSettings(patch)
    }
  }

  function renderPausedBanner() {
    return h(
      'div',
      { className: 'fl-paused-banner' },
      h('span', { className: 'fl-paused-text' }, '主题已暂停，当前展示原生外观'),
      h(
        'button',
        {
          type: 'button',
          className: 'fl-chip-btn',
          'data-active': '1',
          onClick: () => { store.updateSettings({ enabled: true }) },
        },
        '立即启用',
      ),
    )
  }

  function renderGalleryTab(ctxArgs) {
    const { settings, isDark, layout } = ctxArgs
    const isSettings = layout === 'settings'
    const idPrefix = isSettings ? 'fl-settings' : 'fl-drawer'
    const cardCls = isSettings ? 'fl-native-card' : 'fl-tuner-card'
    const schemeTag = isDark ? '暗色' : '浅色'
    const heroShowcaseKey = isDark ? 'heroShowcase' : 'heroShowcaseLight'
    const heroShowcaseVal = isDark ? settings.heroShowcase : settings.heroShowcaseLight
    const heroAtmoKey = isDark ? 'showHeroAtmosphere' : 'showHeroAtmosphereLight'
    const heroAtmoVal = isDark ? settings.showHeroAtmosphere : settings.showHeroAtmosphereLight
    const chibiOpacityKey = isDark ? 'parchmentChibiOpacity' : 'parchmentChibiOpacityLight'
    const chibiOpacityValue = isDark ? settings.parchmentChibiOpacity : settings.parchmentChibiOpacityLight
    const chibiDefault = isDark ? DEFAULT_SETTINGS.parchmentChibiOpacity : DEFAULT_SETTINGS.parchmentChibiOpacityLight
    const heroPresets = isDark ? HERO_DARK_PRESETS : HERO_LIGHT_PRESETS
    const heroValue = isDark ? settings.heroDarkWallpaper : settings.heroLightWallpaper
    const heroAnimated = isDark ? settings.heroDarkAnimated : settings.heroLightAnimated
    const chatPresets = isDark ? CHAT_DARK_PRESETS : CHAT_LIGHT_PRESETS
    const chatValue = isDark ? settings.chatDarkWallpaper : settings.chatLightWallpaper
    const activeHeroPreset = heroPresets.find((x) => x.id === heroValue) || heroPresets[0]

    return h(
      'div',
      {
        className: 'fl-tab-panel',
        role: 'tabpanel',
        id: `${idPrefix}-panel-gallery`,
        'aria-labelledby': `${idPrefix}-tab-gallery`,
      },
      // Card 1: Wallpaper Scene
      h(
        'div',
        { className: cardCls },
        h(
          'div',
          { className: 'fl-card-head' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, `壁纸画廊 · ${schemeTag}`)),
          h(
            'label',
            { className: 'fl-mini-switch', title: '开关全窗口双态壁纸' },
            h('span', null, settings.wallpaperEnabled ? '开启' : '关闭'),
            h('input', {
              type: 'checkbox',
              checked: Boolean(settings.wallpaperEnabled),
              onChange: (ev) => { store.updateSettings({ wallpaperEnabled: ev.target.checked }) },
            }),
          ),
        ),
        settings.wallpaperEnabled
          ? h(
              React.Fragment,
              null,
              h(VisualGalleryPicker, {
                kind: 'wallpaper',
                label: '首页人物封面',
                tooltip: '深浅双子壁纸自动联动配对',
                items: heroPresets,
                value: heroValue,
                animated: heroAnimated,
                onChange: (id) => {
                  if (isDark) {
                    const found = HERO_DARK_PRESETS.find((x) => x.id === id)
                    store.updateSettings({
                      heroDarkWallpaper: id,
                      ...(found?.pairLight ? { heroLightWallpaper: found.pairLight } : {}),
                      wallpaperEnabled: true,
                    })
                  } else {
                    const found = HERO_LIGHT_PRESETS.find((x) => x.id === id)
                    store.updateSettings({
                      heroLightWallpaper: id,
                      ...(found?.pairDark ? { heroDarkWallpaper: found.pairDark } : {}),
                      wallpaperEnabled: true,
                    })
                  }
                },
                onAnimatedChange: (next) => {
                  store.updateSettings(
                    isDark
                      ? { heroDarkAnimated: next, wallpaperEnabled: true }
                      : { heroLightAnimated: next, wallpaperEnabled: true },
                  )
                },
              }),
              h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
              h(VisualGalleryPicker, {
                kind: 'wallpaper',
                label: '对话纯景背景',
                items: chatPresets,
                fallbackFile: activeHeroPreset.file,
                value: chatValue,
                onChange: (id) => {
                  store.updateSettings(
                    isDark
                      ? { chatDarkWallpaper: id, wallpaperEnabled: true }
                      : { chatLightWallpaper: id, wallpaperEnabled: true },
                  )
                },
              }),
              h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
              h(
                'div',
                { className: isSettings ? 'fl-toggle-grid-2' : 'fl-toggle-stack' },
                h(CompactToggle, {
                  label: '首页人物橱窗',
                  tooltip: '下沉并轻雾化首页输入框，完整展现中央人物主舞台',
                  checked: heroShowcaseVal,
                  onChange: (v) => { store.updateSettings({ [heroShowcaseKey]: v }) },
                }),
                h(CompactToggle, {
                  label: '首页氛围粒子',
                  tooltip: '按当前封面呈现夜雨、晨光、飘叶或星尘，进入对话自动休眠',
                  checked: heroAtmoVal,
                  onChange: (v) => { store.updateSettings({ [heroAtmoKey]: v }) },
                }),
              ),
            )
          : h('div', { className: 'fl-empty-hint' }, '已关闭壁纸层，打开右上开关即可选用首页与对话场景'),
      ),

      // Card 2: Chibi Companion & Parchment Stickers
      h(
        'div',
        { className: cardCls },
        h(
          'div',
          { className: 'fl-card-head' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, 'Q 版伴读与贴纸')),
        ),
        h(SegmentedControl, {
          label: '对话羊皮纸伴读',
          items: [
            { id: 'off', label: '关闭' },
            { id: 'bottom', label: '底角伴读' },
            { id: 'top', label: '顶角信纸' },
          ],
          value: settings.parchmentChibiMode,
          onChange: (id) => { store.updateSettings({ parchmentChibiMode: id }) },
        }),
        settings.parchmentChibiMode !== 'off'
          ? h(
              React.Fragment,
              null,
              h(VisualGalleryPicker, {
                kind: 'chibi',
                label: '羊皮纸伴读造型',
                items: PARCHMENT_CHIBI_PRESETS,
                value: settings.parchmentChibiStyle,
                onChange: (id) => { store.updateSettings({ parchmentChibiStyle: id }) },
              }),
              h(JewelSlider, {
                label: '伴读立绘不透明度',
                formatValue: (v) => `${v}%`,
                min: 25,
                max: 100,
                value: chibiOpacityValue,
                resetValue: chibiDefault,
                canReset: chibiOpacityValue !== chibiDefault,
                onPreview: (v) => { themeApi?.previewSlider?.(chibiOpacityKey, v) },
                onClearPreview: () => { themeApi?.clearSliderPreview?.() },
                onReset: () => { store.updateSettings({ [chibiOpacityKey]: chibiDefault }) },
                onChange: (v) => { store.updateSettings({ [chibiOpacityKey]: v }) },
              }),
            )
          : null,
        h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
        h(CompactToggle, {
          label: '侧栏左下 Q 版贴纸',
          tooltip: '默认关闭以保持一镜一主角；开启后可在下方任选侧栏伴读造型',
          checked: settings.showStickerSidebar,
          onChange: (v) => { store.updateSettings({ showStickerSidebar: v }) },
        }),
        settings.showStickerSidebar
          ? h(VisualGalleryPicker, {
              kind: 'chibi',
              label: '左侧栏贴纸造型',
              items: CHIBI_STYLE_PRESETS,
              value: settings.chibiStyle,
              onChange: (id) => { store.updateSettings({ chibiStyle: id }) },
            })
          : null,
        h(CompactToggle, {
          label: '水晶翼信纸水印',
          tooltip: '在对话顶部浮现极淡的七彩水晶翼信笺徽记',
          checked: settings.parchmentWatermark,
          onChange: (v) => { store.updateSettings({ parchmentWatermark: v }) },
        }),
      ),
    )
  }

  function renderSurfaceTab(ctxArgs) {
    const { settings, isDark, layout } = ctxArgs
    const isSettings = layout === 'settings'
    const idPrefix = isSettings ? 'fl-settings' : 'fl-drawer'
    const cardCls = isSettings ? 'fl-native-card' : 'fl-tuner-card'
    const schemeTag = isDark ? '暗色' : '浅色'

    const anchorPresetId = detectAtmospherePreset(settings, isDark) || store.getLastPreset(isDark) || 'balanced'
    const anchorPreset = ATMOSPHERE_PRESETS.find((x) => x.id === anchorPresetId) || ATMOSPHERE_PRESETS[1]
    const anchorPatch = getAtmospherePresetPatch(anchorPresetId, isDark) || {}
    const presetResetTitle = anchorPresetId === 'balanced' ? '恢复默认' : `恢复至「${anchorPreset.label}」预设值`

    const colKey = isDark ? 'columnOpacity' : 'columnOpacityLight'
    const colVal = isDark ? settings.columnOpacity : settings.columnOpacityLight
    const colTarget = anchorPatch[colKey] ?? (isDark ? DEFAULT_SETTINGS.columnOpacity : DEFAULT_SETTINGS.columnOpacityLight)

    const washKey = isDark ? 'wallpaperWashDark' : 'wallpaperWashLight'
    const washVal = isDark ? settings.wallpaperWashDark : settings.wallpaperWashLight
    const washTarget = anchorPatch[washKey] ?? (isDark ? DEFAULT_SETTINGS.wallpaperWashDark : DEFAULT_SETTINGS.wallpaperWashLight)

    const wpBlurKey = isDark ? 'wallpaperBlur' : 'wallpaperBlurLight'
    const wpBlurVal = isDark ? settings.wallpaperBlur : settings.wallpaperBlurLight
    const wpBlurTarget = anchorPatch[wpBlurKey] ?? (isDark ? DEFAULT_SETTINGS.wallpaperBlur : DEFAULT_SETTINGS.wallpaperBlurLight)

    const colBlurTarget = anchorPatch.columnBlur ?? DEFAULT_SETTINGS.columnBlur

    const contrastKey = isDark ? 'strongContrast' : 'strongContrastLight'
    const contrastVal = isDark ? settings.strongContrast : settings.strongContrastLight

    const composerKey = isDark ? 'composerOpacity' : 'composerOpacityLight'
    const composerVal = isDark ? settings.composerOpacity : settings.composerOpacityLight
    const composerTarget = anchorPatch[composerKey] ?? (isDark ? DEFAULT_SETTINGS.composerOpacity : DEFAULT_SETTINGS.composerOpacityLight)

    const sidebarKey = isDark ? 'sidebarOpacity' : 'sidebarOpacityLight'
    const sidebarVal = isDark ? settings.sidebarOpacity : settings.sidebarOpacityLight
    const sidebarTarget = anchorPatch[sidebarKey] ?? (isDark ? DEFAULT_SETTINGS.sidebarOpacity : DEFAULT_SETTINGS.sidebarOpacityLight)

    const onClearPreview = () => { themeApi?.clearSliderPreview?.() }

    return h(
      'div',
      {
        className: 'fl-tab-panel',
        role: 'tabpanel',
        id: `${idPrefix}-panel-surface`,
        'aria-labelledby': `${idPrefix}-tab-surface`,
      },
      // Card 1: Reading Paper & Depth
      h(
        'div',
        { className: cardCls },
        h(
          'div',
          { className: 'fl-card-head' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, `纸面与景深 · ${schemeTag}`)),
        ),
        h(
          'div',
          { className: isSettings ? 'fl-native-grid' : 'fl-slider-stack' },
          h(JewelSlider, {
            label: '阅读纸不透明度',
            tooltip: '0% 为全透赏景，代码块与表格自动保留清晰底衬',
            formatValue: (v) => (v === 0 ? '全透' : `${v}%`),
            min: 0,
            max: 100,
            value: colVal,
            resetValue: colTarget,
            canReset: colVal !== colTarget,
            resetTitle: presetResetTitle,
            onPreview: (v) => { themeApi?.previewSlider?.(colKey, v) },
            onClearPreview,
            onReset: () => { store.updateSettings({ [colKey]: colTarget }) },
            onChange: (v) => { store.updateSettings({ [colKey]: v }) },
          }),
          h(JewelSlider, {
            label: '壁纸遮罩浓度',
            formatValue: (v) => `${v}%`,
            min: 0,
            max: 95,
            value: washVal,
            resetValue: washTarget,
            canReset: washVal !== washTarget,
            resetTitle: presetResetTitle,
            onPreview: (v) => { themeApi?.previewSlider?.(washKey, v) },
            onClearPreview,
            onReset: () => { store.updateSettings({ [washKey]: washTarget }) },
            onChange: (v) => { store.updateSettings({ [washKey]: v }) },
          }),
          h(JewelSlider, {
            label: '壁纸柔焦模糊',
            formatValue: (v) => `${v}px`,
            min: 0,
            max: 16,
            value: wpBlurVal,
            resetValue: wpBlurTarget,
            canReset: wpBlurVal !== wpBlurTarget,
            resetTitle: presetResetTitle,
            onPreview: (v) => { themeApi?.previewSlider?.(wpBlurKey, v) },
            onClearPreview,
            onReset: () => { store.updateSettings({ [wpBlurKey]: wpBlurTarget }) },
            onChange: (v) => { store.updateSettings({ [wpBlurKey]: v }) },
          }),
          h(JewelSlider, {
            label: '阅读纸毛玻璃',
            tooltip: '保持 0px 可在长对话中获得最丝滑滚动帧率',
            formatValue: (v) => `${v}px`,
            min: 0,
            max: 20,
            value: settings.columnBlur,
            resetValue: colBlurTarget,
            canReset: settings.columnBlur !== colBlurTarget,
            resetTitle: presetResetTitle,
            onPreview: (v) => { themeApi?.previewSlider?.('columnBlur', v) },
            onClearPreview,
            onReset: () => { store.updateSettings({ columnBlur: colBlurTarget }) },
            onChange: (v) => { store.updateSettings({ columnBlur: v }) },
          }),
        ),
      ),

      // Card 2: Floating Containers & Layout Widths
      h(
        'div',
        { className: cardCls },
        h(
          'div',
          { className: 'fl-card-head' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, '容器质感与列宽')),
        ),
        h(
          'div',
          { className: isSettings ? 'fl-native-grid' : 'fl-slider-stack' },
          h(JewelSlider, {
            label: '输入框不透明度',
            formatValue: (v) => `${v}%`,
            min: 20,
            max: 100,
            value: composerVal,
            resetValue: composerTarget,
            canReset: composerVal !== composerTarget,
            resetTitle: presetResetTitle,
            onPreview: (v) => { themeApi?.previewSlider?.(composerKey, v) },
            onClearPreview,
            onReset: () => { store.updateSettings({ [composerKey]: composerTarget }) },
            onChange: (v) => { store.updateSettings({ [composerKey]: v }) },
          }),
          h(JewelSlider, {
            label: '侧栏胶囊亮度',
            formatValue: (v) => `${v}%`,
            min: 20,
            max: 100,
            value: sidebarVal,
            resetValue: sidebarTarget,
            canReset: sidebarVal !== sidebarTarget,
            resetTitle: presetResetTitle,
            onPreview: (v) => { themeApi?.previewSlider?.(sidebarKey, v) },
            onClearPreview,
            onReset: () => { store.updateSettings({ [sidebarKey]: sidebarTarget }) },
            onChange: (v) => { store.updateSettings({ [sidebarKey]: v }) },
          }),
          h(JewelSlider, {
            label: '对话列最大宽度',
            tooltip: '也支持直接拖拽对话区左右边缘调整',
            formatValue: (v) => (v === 0 ? '默认' : `${v}px`),
            min: 640,
            max: 1280,
            step: 10,
            value: settings.columnMaxWidth === 0 ? DEFAULT_SETTINGS.columnMaxWidth : settings.columnMaxWidth,
            resetValue: DEFAULT_SETTINGS.columnMaxWidth,
            canReset: settings.columnMaxWidth !== DEFAULT_SETTINGS.columnMaxWidth,
            resetTitle: `恢复 ${DEFAULT_SETTINGS.columnMaxWidth}px`,
            onPreview: (v) => { themeApi?.previewSlider?.('columnMaxWidth', v) },
            onClearPreview,
            onReset: () => { store.updateSettings({ columnMaxWidth: DEFAULT_SETTINGS.columnMaxWidth }) },
            onChange: (v) => { store.updateSettings({ columnMaxWidth: v }) },
          }),
          h(JewelSlider, {
            label: '左侧栏宽度',
            tooltip: '恢复自动后可自由拖拽侧栏边缘',
            formatValue: (v) => (settings.sidebarWidth === 0 && v === 280 ? '自动' : `${v}px`),
            min: 220,
            max: 400,
            step: 4,
            value: settings.sidebarWidth === 0 ? 280 : settings.sidebarWidth,
            resetValue: 280,
            canReset: settings.sidebarWidth !== 0,
            resetTitle: '恢复自由拖拽宽度',
            onReset: () => { store.updateSettings({ sidebarWidth: 0 }) },
            onChange: (v) => { store.updateSettings({ sidebarWidth: v }) },
          }),
        ),
        h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
        h(
          'div',
          { className: isSettings ? 'fl-toggle-grid-2' : 'fl-toggle-stack' },
          h(CompactToggle, {
            label: '内嵌圆角画布',
            tooltip: '三边栏无缝环绕对话区，左侧圆角、右侧平整贴合',
            checked: settings.floatingSidebar,
            onChange: (v) => { store.updateSettings({ floatingSidebar: v }) },
          }),
          h(CompactToggle, {
            label: '护眼高对比',
            tooltip: '在对话背景上叠加柔和深幕，减轻长文阅读疲劳',
            checked: contrastVal,
            onChange: (v) => { store.updateSettings({ [contrastKey]: v }) },
          }),
        ),
      ),
    )
  }

  function renderCopyTab(ctxArgs) {
    const { settings, isDark } = ctxArgs
    const schemeTag = isDark ? '暗色' : '浅色'
    const headlineKey = isDark ? 'heroHeadline' : 'heroHeadlineLight'
    const badgeKey = isDark ? 'heroBadge' : 'heroBadgeLight'
    const headlineValue = isDark ? settings.heroHeadline : settings.heroHeadlineLight
    const badgeValue = isDark ? settings.heroBadge : settings.heroBadgeLight
    const headlinePresets = isDark ? HERO_HEADLINE_DARK_PRESETS : HERO_HEADLINE_LIGHT_PRESETS

    const quoteKey = isDark ? 'heroQuote' : 'heroQuoteLight'
    const quoteValue = isDark ? settings.heroQuote : settings.heroQuoteLight
    const quotePresets = isDark ? HERO_QUOTE_DARK_PRESETS : HERO_QUOTE_LIGHT_PRESETS

    const placeholderKey = isDark ? 'customPlaceholder' : 'customPlaceholderLight'
    const placeholderValue = isDark ? settings.customPlaceholder : settings.customPlaceholderLight
    const placeholderPresets = isDark ? PLACEHOLDER_DARK_PRESETS : PLACEHOLDER_LIGHT_PRESETS

    return h(
      'div',
      {
        className: 'fl-tab-panel',
        role: 'tabpanel',
        id: 'fl-settings-panel-copy',
        'aria-labelledby': 'fl-settings-tab-copy',
      },
      // Card 1: Boot Splash Screen
      h(
        'div',
        { className: 'fl-native-card' },
        h(
          'div',
          { className: 'fl-card-head' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, '启动加载屏')),
        ),
        h(CompactToggle, {
          label: '芙兰朵露线稿启动页',
          tooltip: '以右侧芙兰线稿、红魔馆时计七晶与实时进度条替代默认网页启动动画',
          checked: settings.showBootSplash,
          onChange: (v) => { store.updateSettings({ showBootSplash: v }) },
        }),
        settings.showBootSplash
          ? h(
              'div',
              { className: 'fl-action-row' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'fl-chip-btn fl-chip-with-icon',
                  onClick: () => { previewBootSplash(isDark, assets.bootLineart, assets.bootBokeh) },
                },
                h(PanelIcon, { name: 'play', size: 11 }),
                h('span', null, `预览${schemeTag}启动页`),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'fl-chip-btn fl-chip-with-icon',
                  onClick: () => { previewBootSplash(!isDark, assets.bootLineart, assets.bootBokeh) },
                },
                h(PanelIcon, { name: 'play', size: 11 }),
                h('span', null, `预览${isDark ? '浅色' : '暗色'}启动页`),
              ),
            )
          : null,
      ),

      // Card 2: Hero Headline & Badge
      h(
        'div',
        { className: 'fl-native-card' },
        h(
          'div',
          { className: 'fl-card-head' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, `首页主标语 · ${schemeTag}`)),
          h('span', { className: 'fl-scope-tag' }, '深浅独立保存'),
        ),
        h(CompactToggle, {
          label: '自定义首页标语与徽章',
          tooltip: '右上角徽章留空即可隐藏',
          checked: settings.useCustomHeroHeadline,
          onChange: (v) => { store.updateSettings({ useCustomHeroHeadline: v }) },
        }),
        settings.useCustomHeroHeadline
          ? h(
              React.Fragment,
              null,
              h(
                'div',
                { className: 'fl-input-row-2' },
                h(
                  'div',
                  { className: 'fl-field-col' },
                  h('label', { className: 'fl-field-label', htmlFor: 'fl-copy-headline' }, '主标语'),
                  h(DraftTextInput, {
                    id: 'fl-copy-headline',
                    maxLength: 64,
                    value: headlineValue,
                    fallbackValue: isDark ? DEFAULT_SETTINGS.heroHeadline : DEFAULT_SETTINGS.heroHeadlineLight,
                    ariaLabel: `${schemeTag}首页主标语`,
                    placeholder: isDark ? '主标语（如 U.N. Owen Was Her?）' : '主标语（如 魔法少女たちの百年祭）',
                    onCommit: (v) => { store.updateSettings({ [headlineKey]: v }) },
                  }),
                ),
                h(
                  'div',
                  { className: 'fl-field-col' },
                  h('label', { className: 'fl-field-label', htmlFor: 'fl-copy-badge' }, '右上角徽章'),
                  h(DraftTextInput, {
                    id: 'fl-copy-badge',
                    maxLength: 24,
                    allowEmpty: true,
                    value: badgeValue,
                    ariaLabel: `${schemeTag}首页右上角徽章（留空隐藏）`,
                    placeholder: '留空即隐藏',
                    onCommit: (v) => { store.updateSettings({ [badgeKey]: v }) },
                  }),
                ),
              ),
              h(
                'div',
                { className: 'fl-chip-row' },
                headlinePresets.map((item, idx) =>
                  h(
                    'button',
                    {
                      key: idx,
                      type: 'button',
                      className: 'fl-chip-btn',
                      'data-active': headlineValue === item.headline && badgeValue === item.badge ? '1' : '0',
                      onClick: () => {
                        store.updateSettings({
                          [headlineKey]: item.headline,
                          [badgeKey]: item.badge,
                          useCustomHeroHeadline: true,
                        })
                      },
                    },
                    item.label,
                  ),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'fl-chip-btn',
                    'data-active': badgeValue === '' ? '1' : '0',
                    onClick: () => { store.updateSettings({ [badgeKey]: '' }) },
                  },
                  '无徽章',
                ),
              ),
            )
          : null,
      ),

      // Card 3: Quote Pill & Input Placeholder
      h(
        'div',
        { className: 'fl-native-card' },
        h(
          'div',
          { className: 'fl-card-head' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, `寄语与输入引导 · ${schemeTag}`)),
        ),
        h(CompactToggle, {
          label: '双翼寄语胶囊',
          checked: settings.showHeroQuote,
          onChange: (v) => { store.updateSettings({ showHeroQuote: v }) },
        }),
        settings.showHeroQuote
          ? h(
              React.Fragment,
              null,
              h(DraftTextInput, {
                maxLength: 80,
                value: quoteValue,
                fallbackValue: isDark ? DEFAULT_SETTINGS.heroQuote : DEFAULT_SETTINGS.heroQuoteLight,
                ariaLabel: `${schemeTag}首页双翼寄语`,
                placeholder: `输入一句${schemeTag}首页欢迎语…`,
                onCommit: (v) => { store.updateSettings({ [quoteKey]: v }) },
              }),
              h(
                'div',
                { className: 'fl-chip-row' },
                quotePresets.map((q, idx) =>
                  h(
                    'button',
                    {
                      key: idx,
                      type: 'button',
                      className: 'fl-chip-btn',
                      'data-active': quoteValue === q ? '1' : '0',
                      onClick: () => { store.updateSettings({ [quoteKey]: q, showHeroQuote: true }) },
                    },
                    `寄语 ${idx + 1}`,
                  ),
                ),
              ),
            )
          : null,
        h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
        h(CompactToggle, {
          label: '空白会话输入引导语',
          checked: settings.useCustomPlaceholder,
          onChange: (v) => { store.updateSettings({ useCustomPlaceholder: v }) },
        }),
        settings.useCustomPlaceholder
          ? h(
              React.Fragment,
              null,
              h(DraftTextInput, {
                maxLength: 80,
                value: placeholderValue,
                fallbackValue: isDark ? DEFAULT_SETTINGS.customPlaceholder : DEFAULT_SETTINGS.customPlaceholderLight,
                ariaLabel: `${schemeTag}空白会话输入引导语`,
                placeholder: `输入${schemeTag}空白会话占位提示…`,
                onCommit: (v) => { store.updateSettings({ [placeholderKey]: v }) },
              }),
              h(
                'div',
                { className: 'fl-chip-row' },
                placeholderPresets.map((p, idx) =>
                  h(
                    'button',
                    {
                      key: idx,
                      type: 'button',
                      className: 'fl-chip-btn',
                      'data-active': placeholderValue === p ? '1' : '0',
                      onClick: () => { store.updateSettings({ [placeholderKey]: p, useCustomPlaceholder: true }) },
                    },
                    `引导 ${idx + 1}`,
                  ),
                ),
              ),
            )
          : null,
      ),
    )
  }

  function renderDetailTab(ctxArgs) {
    const { settings, isDark, layout } = ctxArgs
    const isSettings = layout === 'settings'
    const idPrefix = isSettings ? 'fl-settings' : 'fl-drawer'
    const cardCls = isSettings ? 'fl-native-card' : 'fl-tuner-card'
    const ornStrengthKey = isDark ? 'ornamentStrength' : 'ornamentStrengthLight'
    const ornStrengthValue = isDark ? settings.ornamentStrength : settings.ornamentStrengthLight

    return h(
      'div',
      {
        className: 'fl-tab-panel',
        role: 'tabpanel',
        id: `${idPrefix}-panel-detail`,
        'aria-labelledby': `${idPrefix}-tab-detail`,
      },
      // Card 1: Typography & Scarlet Ornaments
      h(
        'div',
        { className: cardCls },
        h(
          'div',
          { className: 'fl-card-head' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, '字体与哥特细饰')),
        ),
        h(SegmentedControl, {
          label: '字体排版',
          tooltip: '优先尊重 DSH 原生自定义字体设置',
          items: [
            { id: 'editorial', label: '现代无衬线' },
            { id: 'literary', label: '羊皮全衬线' },
            { id: 'native', label: '系统原生' },
          ],
          value: settings.fontPreset,
          onChange: (id) => { store.updateSettings({ fontPreset: id }) },
        }),
        h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
        h(CompactToggle, {
          label: '哥特暗纹与角花',
          tooltip: '点缀侧栏、对话羊皮纸、Markdown 正文与设置窗口',
          checked: settings.showOrnaments,
          onChange: (v) => { store.updateSettings({ showOrnaments: v }) },
        }),
        settings.showOrnaments
          ? h(
              React.Fragment,
              null,
              h(SegmentedControl, {
                label: `花纹浓度（${isDark ? '暗色' : '浅色'}）`,
                items: [
                  { id: 'subtle', label: '轻 · 含蓄' },
                  { id: 'medium', label: '中 · 平衡' },
                  { id: 'rich', label: '浓 · 华丽' },
                ],
                value: ornStrengthValue,
                onChange: (id) => { store.updateSettings({ [ornStrengthKey]: id }) },
              }),
              h(CompactToggle, {
                label: '输入框四角微花',
                checked: settings.showComposerOrnaments,
                onChange: (v) => { store.updateSettings({ showComposerOrnaments: v }) },
              }),
            )
          : null,
        h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
        h(CompactToggle, {
          label: '顶部七彩棱镜边',
          tooltip: 'AI 输出时呈现柔和微光，完成时轻拂扫光',
          checked: settings.showPrismBar,
          onChange: (v) => { store.updateSettings({ showPrismBar: v }) },
        }),
      ),

      // Card 2: Scarlet Accents & Companions
      h(
        'div',
        { className: cardCls },
        h(
          'div',
          { className: 'fl-card-head' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, '界面挂件与彩蛋')),
        ),
        h(
          'div',
          { className: isSettings ? 'fl-toggle-grid-2' : 'fl-toggle-stack' },
          h(CompactToggle, {
            label: '红魔馆状态底栏',
            tooltip: '24px 纤细底栏，快捷切透度与明暗态，自动礼让调试器',
            checked: settings.showBottomBar,
            onChange: (v) => { store.updateSettings({ showBottomBar: v }) },
          }),
          h(CompactToggle, {
            label: '七彩水晶翼徽标',
            tooltip: '替换侧栏与首页品牌徽记，关闭立即恢复官方小鲸鱼',
            checked: settings.useFlandreBrand,
            onChange: (v) => { store.updateSettings({ useFlandreBrand: v }) },
          }),
          h(CompactToggle, {
            label: '隐藏首页跃起鲸鱼',
            tooltip: '屏蔽点击首页空白处触发的官方小鲸鱼彩蛋',
            checked: settings.hideHomeWhale,
            onChange: (v) => { store.updateSettings({ hideHomeWhale: v }) },
          }),
          h(CompactToggle, {
            label: '侧栏左下 Q 版贴纸',
            tooltip: '默认关闭以保持一镜一主角，可自由开启',
            checked: settings.showStickerSidebar,
            onChange: (v) => { store.updateSettings({ showStickerSidebar: v }) },
          }),
          h(CompactToggle, {
            label: '首页左下 Q 版贴纸',
            tooltip: '在首页画布左下角叠加 Q 版伴读立绘',
            checked: settings.showStickerHero,
            onChange: (v) => { store.updateSettings({ showStickerHero: v }) },
          }),
        ),
        h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
        h(SegmentedControl, {
          label: '像素伴行小人',
          tooltip: '默认仅在对话页栖息于输入框上沿，让首页大立绘独美；也可设为全局同屏或关闭',
          items: [
            { id: 'off', label: '关闭' },
            { id: 'chat', label: '仅对话页' },
            { id: 'all', label: '首页 + 对话' },
          ],
          value: settings.companionMode || (settings.showCompanion ? 'chat' : 'off'),
          onChange: (id) => { store.updateSettings({ companionMode: id, showCompanion: id !== 'off' }) },
        }),
      ),

      // Card 3: Interactions & Cursor
      h(
        'div',
        { className: cardCls },
        h(
          'div',
          { className: 'fl-card-head' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, '交互与指针')),
        ),
        h(SegmentedControl, {
          label: '点击酒滴粒子',
          items: [
            { id: 'off', label: '关闭' },
            { id: 'blank', label: '仅空白处' },
            { id: 'all', label: '全局' },
          ],
          value: settings.clickSplashMode,
          onChange: (id) => { store.updateSettings({ clickSplashMode: id }) },
        }),
        h(CompactToggle, {
          label: '黑桃手杖指针',
          tooltip: '输入、代码区与拖拽句柄自动保留系统语义光标',
          checked: settings.useCustomCursor,
          onChange: (v) => { store.updateSettings({ useCustomCursor: v }) },
        }),
      ),

      // Drawer-only quick bridge for Boot Splash & Copy editing (lives in Settings -> 文案 tab)
      !isSettings
        ? h(
            'div',
            { className: cardCls },
            h(
              'div',
              { className: 'fl-card-head' },
              h('div', { className: 'fl-tuner-section-title' }, h('span', null, '启动屏与首页文案')),
              settings.showBootSplash
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'fl-chip-btn fl-chip-with-icon',
                      onClick: () => { previewBootSplash(isDark, assets.bootLineart, assets.bootBokeh) },
                    },
                    h(PanelIcon, { name: 'play', size: 10.5 }),
                    h('span', null, '预览启动页'),
                  )
                : null,
            ),
            h(CompactToggle, {
              label: '芙兰线稿启动页',
              tooltip: '网页端启动时显示红魔馆线稿与真实进度条',
              checked: settings.showBootSplash,
              onChange: (v) => { store.updateSettings({ showBootSplash: v }) },
            }),
            h(
              'button',
              {
                type: 'button',
                className: 'fl-nav-link-row',
                onClick: () => {
                  if (themeApi && typeof themeApi.openNativeSettings === 'function') {
                    themeApi.openNativeSettings('copy')
                  }
                },
              },
              h(
                'span',
                { className: 'fl-nav-link-copy' },
                h(PanelIcon, { name: 'copy', size: 13.5 }),
                h('span', null, '编辑首页标语、寄语与输入引导'),
              ),
              h(PanelIcon, { name: 'arrow-right', size: 13.5 }),
            ),
          )
        : h(ConfigBackupCard, { cardCls }),
    )
  }

  function ConfigBackupCard(props) {
    const [copied, setCopied] = React.useState(false)
    const [importOpen, setImportOpen] = React.useState(false)
    const [draft, setDraft] = React.useState('')
    const [status, setStatus] = React.useState(null)
    const copyTimerRef = React.useRef(0)

    React.useEffect(() => () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }, [])

    function handleCopy() {
      const text = store.exportSettingsJson()
      const finish = () => {
        setCopied(true)
        setStatus({ ok: true, msg: '已复制全部深浅主题配置到剪贴板' })
        if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
        copyTimerRef.current = window.setTimeout(() => {
          copyTimerRef.current = 0
          setCopied(false)
        }, 2000)
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).then(finish).catch(() => {
          try {
            const ta = document.createElement('textarea')
            ta.value = text
            ta.setAttribute('readonly', '')
            ta.style.position = 'fixed'
            ta.style.opacity = '0'
            document.body.appendChild(ta)
            ta.select()
            document.execCommand('copy')
            ta.remove()
            finish()
          } catch {
            setStatus({ ok: false, msg: '浏览器拦截了剪贴板写入，请重试' })
          }
        })
      } else {
        setStatus({ ok: false, msg: '当前环境不支持自动写入剪贴板' })
      }
    }

    function handleImport() {
      const res = store.importSettingsJson(draft)
      if (!res.ok) {
        setStatus({ ok: false, msg: res.error })
        return
      }
      setStatus({ ok: true, msg: `已导入 ${res.matchedCount} 项配置并立即生效` })
      setDraft('')
      setImportOpen(false)
    }

    return h(
      'div',
      { className: props.cardCls },
      h(
        'div',
        { className: 'fl-card-head' },
        h(
          'div',
          { className: 'fl-tuner-section-title' },
          h('span', null, '配置备份与迁移'),
          h('span', { className: 'fl-info-dot', title: '以纯 JSON 复制当前全部明暗与文案参数，方便换机迁移或分享', 'aria-label': '配置备份说明' }, '?'),
        ),
        h(
          'div',
          { className: 'fl-json-tools' },
          h(
            'button',
            {
              type: 'button',
              className: 'fl-btn-subtle fl-btn-with-icon',
              onClick: handleCopy,
            },
            h(PanelIcon, { name: copied ? 'check' : 'copy-json', size: 12.5 }),
            h('span', null, copied ? '已复制' : '复制配置 JSON'),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'fl-btn-subtle fl-btn-with-icon',
              'aria-expanded': importOpen ? 'true' : 'false',
              onClick: () => {
                setImportOpen((v) => !v)
                setStatus(null)
              },
            },
            h(PanelIcon, { name: 'import-json', size: 12.5 }),
            h('span', null, importOpen ? '收起导入' : '导入配置 JSON'),
          ),
        ),
      ),
      importOpen
        ? h(
            'div',
            { className: 'fl-json-import-box' },
            h('textarea', {
              className: 'fl-json-textarea',
              rows: 4,
              value: draft,
              'aria-label': '粘贴配置 JSON',
              placeholder: '在此粘贴导出的 dsh-theme-flandre JSON 配置...',
              onChange: (ev) => { setDraft(ev.target.value) },
            }),
            h(
              'div',
              { className: 'fl-json-import-actions' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'fl-btn-subtle',
                  onClick: () => {
                    setImportOpen(false)
                    setDraft('')
                    setStatus(null)
                  },
                },
                '取消',
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'fl-mode-btn',
                  'data-active': '1',
                  onClick: handleImport,
                },
                '应用导入',
              ),
            ),
          )
        : null,
      status
        ? h(
            'div',
            {
              className: 'fl-json-status',
              'data-state': status.ok ? 'ok' : 'error',
              role: 'status',
            },
            status.msg,
          )
        : null,
    )
  }

  /* ── 5. Dedicated Native Settings Section (`settings.section` + `settings.section.icon`) ── */
  function FlandreSettingsSectionIcon(props) {
    return h(FlandreLineCrest, { size: Number(props.size) || 16, className: 'fl-line-crest' })
  }

  function FlandreSettingsSectionInner(props) {
    const settings = useThemeSettings()
    const { isDark, pref } = props.resolvedTheme
    const [activeTab, setActiveTab] = useSettingsTab()
    const activePresetId = detectAtmospherePreset(settings, isDark)
    const schemeLabel = isDark ? '绯夜暗色' : '羊皮浅色'

    return h(
      'div',
      { className: 'fl-native-section dshwv-custmenu', 'data-flandre-settings-section': '1' },
      // Compact Hero Status Header
      h(
        'div',
        { className: 'fl-native-hero-banner' },
        h(
          'div',
          { className: 'fl-native-banner-left' },
          h(FlandreBrandMark, { size: 32 }),
          h(
            'div',
            { className: 'fl-native-banner-copy' },
            h(
              'div',
              { className: 'fl-native-banner-title-row' },
              h('span', { className: 'fl-native-banner-title' }, '芙兰朵露 · 红魔馆'),
              h('span', { className: 'fl-ver-pill' }, `v${PLUGIN_VERSION}`),
            ),
            h(
              'div',
              { className: 'fl-native-banner-sub' },
              `当前编辑：${schemeLabel} · 深浅配置独立保存`,
            ),
          ),
        ),
        h(
          'div',
          { className: 'fl-native-head-actions' },
          h(
            'button',
            {
              type: 'button',
              className: 'fl-btn-subtle fl-btn-with-icon',
              title: '恢复全部默认参数',
              onClick: () => { store.resetSettings() },
            },
            h(PanelIcon, { name: 'reset', size: 12.5 }),
            h('span', null, '恢复默认'),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'fl-mode-btn fl-btn-with-icon',
              'data-active': '1',
              onClick: () => {
                if (typeof props.close === 'function') props.close()
                store.setDrawerOpen(true)
              },
            },
            h(PanelIcon, { name: 'sliders', size: 12.5 }),
            h('span', null, '悬浮调音'),
          ),
          h(
            'label',
            { className: 'fl-power-pill', title: settings.enabled ? '暂停芙兰朵露主题' : '启用芙兰朵露主题' },
            h('input', {
              type: 'checkbox',
              'aria-label': '启用芙兰朵露主题',
              checked: Boolean(settings.enabled),
              onChange: (ev) => { store.updateSettings({ enabled: ev.target.checked }) },
            }),
          ),
        ),
      ),

      !settings.enabled ? renderPausedBanner() : null,

      // Unified Scheme + One-Click Atmosphere Presets Toolbar (spacious 2-row deck, zero crowding)
      h(
        'div',
        { className: 'fl-native-deck' },
        h(
          'div',
          { className: 'fl-deck-row-inline' },
          h('span', { className: 'fl-deck-label' }, '明暗外观'),
          h(SegmentedControl, {
            inline: true,
            ariaLabel: '切换暗色、浅色或跟随系统',
            items: SCHEME_OPTIONS,
            value: pref,
            onChange: (id) => { themeApi.setTheme(id) },
          }),
        ),
        h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
        h(
          'div',
          { className: 'fl-deck-col' },
          h('span', { className: 'fl-deck-label' }, `一键氛围预设 · ${isDark ? '暗色' : '浅色'}`),
          h(AtmospherePresetBar, {
            activeId: activePresetId,
            onSelect: (id) => { applyAtmospherePreset(id, isDark) },
          }),
        ),
      ),

      // 4-Tab Navigation Bar
      h(SegmentedTabBar, {
        idPrefix: 'fl-settings',
        ariaLabel: '芙兰朵露主题设置分区',
        items: SETTINGS_TABS,
        value: activeTab,
        onChange: setActiveTab,
      }),

      // Active Tab Panel
      activeTab === 'gallery'
        ? renderGalleryTab({ settings, isDark, layout: 'settings' })
        : activeTab === 'surface'
          ? renderSurfaceTab({ settings, isDark, layout: 'settings' })
          : activeTab === 'copy'
            ? renderCopyTab({ settings, isDark, layout: 'settings' })
            : renderDetailTab({ settings, isDark, layout: 'settings' }),
    )
  }

  /* ── 6. shell.overlay (Floating Live Tuner Drawer) ── */
  function FlandreFloatingTunerInner(props) {
    const settings = useThemeSettings()
    const open = useDrawerOpen()
    const { isDark, pref } = props.resolvedTheme
    const [activeTab, setActiveTab] = React.useState('gallery')
    const [rendered, setRendered] = React.useState(open)
    const [closing, setClosing] = React.useState(false)

    React.useEffect(() => {
      if (open) {
        setRendered(true)
        setClosing(false)
        return undefined
      }
      if (!rendered) return undefined
      const reduced =
        typeof window !== 'undefined'
        && typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        setRendered(false)
        setClosing(false)
        return undefined
      }
      setClosing(true)
      const timer = window.setTimeout(() => {
        setRendered(false)
        setClosing(false)
      }, 210)
      return () => { window.clearTimeout(timer) }
    }, [open, rendered])

    React.useEffect(() => {
      if (!open) return undefined
      const onKey = (ev) => {
        if (ev.key !== 'Escape') return
        if (typeof document !== 'undefined' && document.getElementById('fl-boot-preview')) return
        ev.stopPropagation()
        store.setDrawerOpen(false)
      }
      window.addEventListener('keydown', onKey, true)
      return () => { window.removeEventListener('keydown', onKey, true) }
    }, [open])

    if (!rendered) return null

    const activePresetId = detectAtmospherePreset(settings, isDark)

    return h(
      'aside',
      {
        className: 'fl-tuner-drawer dshwv-custmenu',
        'data-closing': closing ? '1' : '0',
        role: 'complementary',
        'aria-label': '芙兰朵露主题实时调音面板',
      },
      // Compact Header
      h(
        'div',
        { className: 'fl-tuner-head' },
        h(
          'div',
          { className: 'fl-tuner-title-group' },
          h(FlandreLineCrest, { size: 22, className: 'fl-line-crest fl-tuner-crest' }),
          h(
            'div',
            { className: 'fl-tuner-title-col' },
            h(
              'div',
              { className: 'fl-tuner-title-row' },
              h('span', { className: 'fl-tuner-title' }, '红魔馆调音'),
              h('span', { className: 'fl-ver-pill' }, `v${PLUGIN_VERSION}`),
            ),
            h(
              'div',
              { className: 'fl-tuner-sub' },
              !settings.enabled
                ? (isDark ? '绯夜暗色 · 已暂停' : '羊皮浅色 · 已暂停')
                : (isDark ? '绯夜暗色 · 实时生效' : '羊皮浅色 · 实时生效'),
            ),
          ),
        ),
        h(
          'div',
          { className: 'fl-tuner-head-right' },
          h(
            'label',
            { className: 'fl-power-pill', title: settings.enabled ? '暂停主题' : '启用主题' },
            h('input', {
              type: 'checkbox',
              'aria-label': '启用芙兰朵露主题',
              checked: Boolean(settings.enabled),
              onChange: (ev) => { store.updateSettings({ enabled: ev.target.checked }) },
            }),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'fl-tuner-close',
              'aria-label': '关闭调音面板',
              onClick: () => { store.setDrawerOpen(false) },
            },
            '×',
          ),
        ),
      ),

      // Pinned Quick Chrome: Scheme Switch + Atmosphere Presets + 3 Live Tabs
      h(
        'div',
        { className: 'fl-tuner-chrome' },
        !settings.enabled ? renderPausedBanner() : null,
        h(SegmentedControl, {
          ariaLabel: '切换明暗模式',
          items: SCHEME_OPTIONS,
          value: pref,
          onChange: (id) => { themeApi.setTheme(id) },
        }),
        h(AtmospherePresetBar, {
          compact: true,
          activeId: activePresetId,
          onSelect: (id) => { applyAtmospherePreset(id, isDark) },
        }),
        h(SegmentedTabBar, {
          idPrefix: 'fl-drawer',
          ariaLabel: '调音分区',
          items: DRAWER_TABS,
          value: activeTab,
          onChange: setActiveTab,
        }),
      ),

      // Scrollable Active Tab Body
      h(
        'div',
        { className: 'fl-tuner-body' },
        activeTab === 'gallery'
          ? renderGalleryTab({ settings, isDark, layout: 'drawer' })
          : activeTab === 'surface'
            ? renderSurfaceTab({ settings, isDark, layout: 'drawer' })
            : renderDetailTab({ settings, isDark, layout: 'drawer' }),
      ),

      // Clean Footer
      h(
        'div',
        { className: 'fl-tuner-foot' },
        h(
          'button',
          {
            type: 'button',
            className: 'fl-btn-subtle fl-btn-with-icon',
            title: '恢复全部默认参数',
            onClick: () => { store.resetSettings() },
          },
          h(PanelIcon, { name: 'reset', size: 12 }),
          h('span', null, '重置'),
        ),
        h(
          'div',
          { className: 'fl-tuner-foot-right' },
          h(
            'button',
            {
              type: 'button',
              className: 'fl-btn-subtle fl-btn-with-icon',
              onClick: () => {
                if (themeApi && typeof themeApi.openNativeSettings === 'function') {
                  themeApi.openNativeSettings(activeTab)
                }
              },
            },
            h(PanelIcon, { name: 'settings', size: 12 }),
            h('span', null, '完整设置'),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'fl-mode-btn',
              'data-active': '1',
              onClick: () => { store.setDrawerOpen(false) },
            },
            '完成',
          ),
        ),
      ),
    )
  }

  const FlandreBottomBar = withResolvedTheme(FlandreBottomBarInner)
  const FlandreSettingsSection = withResolvedTheme(FlandreSettingsSectionInner)
  const FlandreFloatingTuner = withResolvedTheme(FlandreFloatingTunerInner)
  const { FlandreLedgerSection, FlandreLedgerSectionIcon } = createLedgerComponents(React, assets, withResolvedTheme)

  return {
    FlandreBrandMark,
    FlandreBrandName,
    FlandrePlaceholder,
    FlandreWhaleShield,
    FlandreHeroFrame,
    FlandreBottomBar,
    FlandreSidebarFooter,
    FlandreSettingsRow,
    FlandreSettingsSection,
    FlandreSettingsSectionIcon,
    FlandreLedgerSection,
    FlandreLedgerSectionIcon,
    FlandreFloatingTuner,
  }
}
