/**
 * dsh-theme-flandre — React UI components (v0.4.5, zero JSX compiler required).
 *
 * 1. FlandreHeroFrame (`conversation.hero.frame` HOC slot):
 *    - Centered winged frosted Flandre quote pill on Hero
 *    - Optional Hero bottom-left chibi sticker (zero collision with bottom-right whale)
 * 2. FlandreBottomBar (`shell.bottom` single slot, priority 10 — B1):
 *    - 24px Scarlet Devil Mansion status bar with top 1px prism line & 3-color jewel diamonds
 * 3. FlandreBrandMark & FlandreBrandName (`sidebar.brand.*` & `conversation.hero.brand.mark`, priority -10 — B2):
 *    - Crisp vector 7-color crystal wing crest + "Scarlet Mansion" wordmark (toggleable back to whale)
 * 4. FlandrePlaceholder (`conversation.input.placeholder` chain slot, inline):
 *    - Blank-session Flandre prompt guidance
 * 5. FlandreSidebarFooter (`sidebar.footer.action` list slot)
 * 6. FlandreSettingsRow (`settings.general.item` list slot)
 * 7. FlandreFloatingTuner (`shell.overlay` list slot)
 */

import {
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
} from './config.js'
import { mountHeroAtmosphere, resolveAtmosphereScene } from './atmosphere.js'
import { previewBootSplash } from './effects.js'

export function createUiComponents(React, store, assets, themeApi) {
  const h = React.createElement
  const PLUGIN_VERSION = typeof FLANDRE_VERSION === 'string' && FLANDRE_VERSION ? FLANDRE_VERSION : '0.4.5'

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

  function useAiRunning() {
    const [running, setRunning] = React.useState(() => store.isAiRunning())
    React.useEffect(() => store.subscribeRunning(setRunning), [])
    return running
  }

  function useColorScheme() {
    const [scheme, setScheme] = React.useState(() => (themeApi && typeof themeApi.getScheme === 'function' ? themeApi.getScheme() : 'dark'))
    React.useEffect(() => {
      if (!themeApi || typeof themeApi.subscribeScheme !== 'function') return undefined
      return themeApi.subscribeScheme(setScheme)
    }, [])
    return scheme
  }

  function useResolvedTheme(useThemeProp) {
    const hasHook = typeof useThemeProp === 'function'
    const snap = hasHook ? useThemeProp((s) => s) : null
    const [fallback, setFallback] = React.useState(() => ({
      scheme: themeApi && typeof themeApi.getScheme === 'function' ? themeApi.getScheme() : 'dark',
      pref: themeApi && typeof themeApi.getPreference === 'function' ? themeApi.getPreference() : 'system',
    }))
    React.useEffect(() => {
      if (hasHook || !themeApi) return undefined
      const read = () => ({
        scheme: typeof themeApi.getScheme === 'function' ? themeApi.getScheme() : 'dark',
        pref: typeof themeApi.getPreference === 'function' ? themeApi.getPreference() : 'system',
      })
      const sync = () => {
        const next = read()
        setFallback((prev) => (prev.scheme === next.scheme && prev.pref === next.pref ? prev : next))
      }
      sync()
      if (typeof themeApi.subscribeScheme === 'function') {
        return themeApi.subscribeScheme(sync)
      }
      if (typeof themeApi.subscribePreference === 'function') {
        return themeApi.subscribePreference(sync)
      }
      return undefined
    }, [hasHook])
    const scheme = snap?.active?.colorScheme || fallback.scheme
    const pref = snap?.preference || fallback.pref
    return { isDark: scheme === 'dark', pref }
  }

  function shortLabel(label, compact) {
    let out = String(label || '')
      .replace(/（默认）/g, '')
      .replace(/\s*·\s*AGY\s*动态/g, '')
      .replace(/\s*·\s*AGY\s*经典/g, '')
      .replace(/^经典\s*·\s*/g, '')
      .trim()
    if (compact) {
      out = out
        .replace(/\s*·\s*Kazutake/gi, '')
        .replace(/贴纸$/g, '')
        .trim()
    }
    return out
  }

  function VisualGalleryPicker(props) {
    const kind = props.kind || 'wallpaper' // 'wallpaper' | 'chibi'
    const items = props.items || []
    const cols = items.length === 1 ? '1' : (kind === 'chibi' && items.length === 3 ? '3' : '2')
    const compactCaption = cols === '3'
    const selectedItem = items.find((x) => x.id === props.value) || null
    const selectedSupportsMotion =
      kind === 'wallpaper'
      && Boolean(selectedItem && (selectedItem.videoFile || selectedItem.animatedFile))
      && typeof props.onAnimatedChange === 'function'

    return h(
      'div',
      { className: 'fl-strength-block fl-gallery-block' },
      h(
        'div',
        { className: 'fl-slider-head' },
        h('span', null, props.label),
        props.currentLabel ? h('strong', null, props.currentLabel) : null,
      ),
      h(
        'div',
        {
          className: 'fl-visual-grid',
          'data-kind': kind,
          'data-cols': cols,
        },
        items.map((item) => {
          const active = props.value === item.id
          const isFollow = kind === 'wallpaper' && !item.file
          const isWideCard = (isFollow || Boolean(item.wide)) && items.length > 1 && items.length % 2 === 1
          const supportsMotion = kind === 'wallpaper' && Boolean(item.videoFile || item.animatedFile)
          const isAnimated = kind === 'wallpaper' && /动态/.test(item.label || '')
          const isDefault = /默认/.test(item.label || '')
          const thumbFile = kind === 'chibi' ? item.idle : (item.file || props.fallbackFile)
          const thumbUrl = thumbFile ? assets.assetUrl(thumbFile) : ''

          let badgeEl = null
          if (supportsMotion) {
            if (active) {
              badgeEl = h(
                'span',
                { className: props.animated ? 'fl-vcard-badge' : 'fl-vcard-badge fl-vcard-badge-soft' },
                props.animated ? '动态' : '静态',
              )
            } else {
              badgeEl = h('span', { className: 'fl-vcard-badge fl-vcard-badge-soft' }, '动 / 静')
            }
          } else if (isAnimated) {
            badgeEl = h('span', { className: 'fl-vcard-badge' }, '动态')
          }

          return h(
            'button',
            {
              key: item.id,
              type: 'button',
              className: 'fl-visual-card',
              'data-kind': kind,
              'data-active': active ? '1' : '0',
              'data-follow': isFollow ? '1' : '0',
              'data-wide': isWideCard ? '1' : '0',
              title: item.label,
              onClick: () => { props.onChange(item.id) },
            },
            kind === 'wallpaper'
              ? h(
                  'div',
                  { className: 'fl-vcard-thumb' },
                  thumbUrl
                    ? h('img', {
                        src: thumbUrl,
                        alt: '',
                        loading: 'lazy',
                        decoding: 'async',
                        draggable: false,
                      })
                    : null,
                  isFollow
                    ? h(
                        'span',
                        { className: 'fl-vcard-follow-mask', 'aria-hidden': 'true' },
                        h('span', { className: 'fl-vcard-follow-pill' }, '跟随首页'),
                      )
                    : null,
                  badgeEl,
                  active && !isWideCard
                    ? h('span', { className: 'fl-vcard-check', 'aria-hidden': 'true' }, '✓')
                    : null,
                )
              : h(
                  'div',
                  { className: 'fl-vcard-chibi-stage' },
                  thumbUrl
                    ? h('img', {
                        src: thumbUrl,
                        alt: '',
                        loading: 'lazy',
                        decoding: 'async',
                        draggable: false,
                      })
                    : null,
                  isDefault && !active
                    ? h('span', { className: 'fl-vcard-badge fl-vcard-badge-soft' }, '默认')
                    : null,
                  active
                    ? h('span', { className: 'fl-vcard-check', 'aria-hidden': 'true' }, '✓')
                    : null,
                ),
            isWideCard
              ? h(
                  'span',
                  { className: 'fl-vcard-wide-meta' },
                  h('span', { className: 'fl-vcard-caption' }, shortLabel(item.label, false)),
                  h('span', { className: 'fl-vcard-sub' }, item.sub || '与当前首页所选壁纸自动同步'),
                )
              : h('span', { className: 'fl-vcard-caption' }, shortLabel(item.label, compactCaption)),
            isWideCard && active
              ? h('span', { className: 'fl-vcard-check fl-vcard-check-inline', 'aria-hidden': 'true' }, '✓')
              : null,
          )
        }),
      ),
      selectedSupportsMotion
        ? h(
            'div',
            { className: 'fl-vcard-motion-bar' },
            h(
              'span',
              { className: 'fl-vcard-motion-label' },
              h('span', { className: 'fl-vcard-motion-diamond', 'aria-hidden': 'true' }),
              h('span', null, '当前封面形态'),
            ),
            h(
              'div',
              { className: 'fl-vcard-motion-seg', role: 'group', 'aria-label': '切换动态或静态封面' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'fl-vcard-motion-btn',
                  'data-active': props.animated ? '1' : '0',
                  onClick: () => { props.onAnimatedChange(true) },
                },
                '动态',
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'fl-vcard-motion-btn',
                  'data-active': props.animated ? '0' : '1',
                  onClick: () => { props.onAnimatedChange(false) },
                },
                '2K 静态',
              ),
            ),
          )
        : null,
    )
  }

  function ChipPicker(props) {
    return h(
      'div',
      { className: 'fl-strength-block' },
      h(
        'div',
        { className: 'fl-slider-head' },
        h('span', null, props.label),
        props.currentLabel ? h('strong', null, props.currentLabel) : null,
      ),
      h(
        'div',
        { className: 'fl-chip-row' },
        props.items.map((item) =>
          h(
            'button',
            {
              key: item.id,
              type: 'button',
              className: 'fl-chip-btn',
              'data-active': props.value === item.id ? '1' : '0',
              onClick: () => { props.onChange(item.id) },
            },
            item.label,
          ),
        ),
      ),
    )
  }

  /* ── B2. Vector 7-Color Crystal Wing Crest SVG (sidebar & Hero brand mark) ── */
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
      // Delicate dark gothic wing frame arch
      h('path', {
        d: 'M4 13.5C8.5 8.2 13.8 10.6 18 16C22.2 10.6 27.5 8.2 32 13.5',
        stroke: 'currentColor',
        strokeOpacity: 0.72,
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }),
      // Left 3 crystal pendants (Sapphire, Emerald, Gold)
      h('path', { d: 'M7 14L8.7 19.5L7 22.8L5.3 19.5Z', fill: '#38BDF8' }),
      h('path', { d: 'M11.3 13.2L13 18.8L11.3 22.2L9.6 18.8Z', fill: '#52B788' }),
      h('path', { d: 'M15.1 15L16.5 19.8L15.1 22.8L13.7 19.8Z', fill: '#E8B858' }),
      // Center Ruby Scarlet diamond crest
      h('path', {
        d: 'M18 10.5L21 16L18 24.5L15 16Z',
        fill: '#E84A5F',
        stroke: '#D8B680',
        strokeWidth: 0.85,
      }),
      // Right 3 crystal pendants (Amber, Violet, Cyan)
      h('path', { d: 'M20.9 15L22.3 19.8L20.9 22.8L19.5 19.8Z', fill: '#F28C38' }),
      h('path', { d: 'M24.7 13.2L26.4 18.8L24.7 22.2L23 18.8Z', fill: '#A855F7' }),
      h('path', { d: 'M29 14L30.7 19.5L29 22.8L27.3 19.5Z', fill: '#6FA9D8' }),
      // Tiny golden halo star above heart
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

  /* ── Placeholder Chain Component (inline text only! Live-updates across Dark <-> Light) ── */
  function FlandrePlaceholder(props) {
    const settings = useThemeSettings()
    const { isDark } = useResolvedTheme(props.useTheme)
    const text = isDark ? settings.customPlaceholder : settings.customPlaceholderLight
    return h(React.Fragment, null, text || (props.matched && props.matched.text) || '')
  }

  /* ── Official Home Whale Shield (`conversation.hero.frame`, id: 'pixel-whale', priority -10) ── */
  function FlandreWhaleShield(props) {
    return h(React.Fragment, null, props.children)
  }

  /* ── Hardware-decoded H.264 MP4 Live Wallpaper Layer (reuses <video>, instant loadeddata reveal, idle HTTP-cache warm) ── */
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

    // Release hardware decoder & HTTP byte-range socket immediately on full unmount (Active Chat / 2K static / disable)
    React.useEffect(() => () => {
      const v = videoRef.current
      if (!v) return
      try {
        v.pause()
        v.removeAttribute('src')
        v.load()
      } catch {}
    }, [])

    // Pre-warm current MP4 (as full HTTP 200 so Chromium caches it for 6ms fromDisk 206 playback on return/reload!)
    // plus paired Day/Night twin MP4 & 2K static WebP on idle so Dark <-> Light switching is instant.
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

    // Reuse the single <video> element across cover switches (no key={props.src}) so switching src aborts
    // the previous byte-range socket immediately instead of stalling Chromium's connection pool for ~1.5s!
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

  /* ── Native Hero Live Atmosphere Particle Canvas (graceful 0.54s dissolve on Hero <-> Active Chat, 0 Hz in active chat) ── */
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

  /* ── 1. conversation.hero.frame (HOC slot: Hero quote pill, Zen View & live canvas) ── */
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
    const showAtmosphere = Boolean(settings.wallpaperEnabled && isHero && settings.showHeroAtmosphere)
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

  /* ── B1. shell.bottom (24px Scarlet Devil Mansion Status Bar, priority 10) ── */
  function FlandreBottomBar(props) {
    const settings = useThemeSettings()
    const drawerOpen = useDrawerOpen()
    const { isDark } = useResolvedTheme(props.useTheme)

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
          drawerOpen ? '收起微调' : '实时微调',
        ),
      ),
    )
  }

  /* ── 2. sidebar.footer.action (list slot) ── */
  function FlandreSidebarFooter(props) {
    const settings = useThemeSettings()
    const drawerOpen = useDrawerOpen()
    const wide = Boolean(props.wide)
    const chibi = assets.resolveChibi(settings.chibiStyle)
    const stickerSrc = chibi.idle

    return h(
      'div',
      { className: 'fl-sidebar-footer-stack' },
      wide && settings.enabled && settings.showStickerSidebar
        ? h(
            'div',
            { className: 'fl-sidebar-sticker', 'aria-hidden': 'true' },
            h('img', { src: stickerSrc, alt: '', draggable: false }),
          )
        : null,
      h(
        'button',
        {
          type: 'button',
          className: 'fl-sidebar-trigger',
          'data-wide': wide ? '1' : '0',
          'data-active': drawerOpen ? '1' : '0',
          title: '芙兰朵露主题设置',
          'aria-label': '芙兰朵露主题设置',
          onClick: () => { store.toggleDrawer() },
        },
        h('span', { className: 'fl-crystal-swatch', 'aria-hidden': 'true' }),
        wide ? h('span', { className: 'fl-trigger-label' }, '芙兰朵露主题') : null,
        wide
          ? h('span', { className: 'fl-trigger-badge' }, settings.enabled ? '红魔馆' : '已暂停')
          : null,
      ),
    )
  }

  /* ── 3. settings.general.item (list slot) ── */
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
          h('span', { className: 'fl-crystal-swatch', 'aria-hidden': 'true' }),
          h('span', null, '芙兰朵露 · 红魔馆主题'),
        ),
        h(
          'div',
          { className: 'fl-settings-desc' },
          'Antigravity 悬浮布局 · 通体壁纸、0–100% 阅读纸、哥特细饰、红魔馆底栏、芙兰徽标与伴行小人',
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
          settings.enabled ? '暂停主题' : '启用主题',
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'fl-mode-btn',
            'data-active': '1',
            onClick: () => { store.setDrawerOpen(true) },
          },
          '打开实时微调',
        ),
      ),
    )
  }

  /* ── 3.5 Dedicated Native Settings Section (`settings.section` + `settings.section.icon`) ── */
  function FlandreSettingsSectionIcon(props) {
    return h(FlandreBrandMark, { size: Number(props.size) || 16 })
  }

  function FlandreSettingsSection(props) {
    const settings = useThemeSettings()
    const { isDark, pref } = useResolvedTheme(props.useTheme)
    const schemeTag = isDark ? '暗色' : '浅色'
    const washKey = isDark ? 'wallpaperWashDark' : 'wallpaperWashLight'
    const washValue = isDark ? settings.wallpaperWashDark : settings.wallpaperWashLight
    const composerKey = isDark ? 'composerOpacity' : 'composerOpacityLight'
    const composerValue = isDark ? settings.composerOpacity : settings.composerOpacityLight
    const sidebarKey = isDark ? 'sidebarOpacity' : 'sidebarOpacityLight'
    const sidebarValue = isDark ? settings.sidebarOpacity : settings.sidebarOpacityLight
    const chibiOpacityKey = isDark ? 'parchmentChibiOpacity' : 'parchmentChibiOpacityLight'
    const chibiOpacityValue = isDark ? settings.parchmentChibiOpacity : settings.parchmentChibiOpacityLight
    const ornStrengthKey = isDark ? 'ornamentStrength' : 'ornamentStrengthLight'
    const ornStrengthValue = isDark ? settings.ornamentStrength : settings.ornamentStrengthLight
    const headlineKey = isDark ? 'heroHeadline' : 'heroHeadlineLight'
    const badgeKey = isDark ? 'heroBadge' : 'heroBadgeLight'
    const headlineValue = isDark ? settings.heroHeadline : settings.heroHeadlineLight
    const badgeValue = isDark ? settings.heroBadge : settings.heroBadgeLight
    const headlinePresets = isDark ? HERO_HEADLINE_DARK_PRESETS : HERO_HEADLINE_LIGHT_PRESETS
    const placeholderKey = isDark ? 'customPlaceholder' : 'customPlaceholderLight'
    const placeholderValue = isDark ? settings.customPlaceholder : settings.customPlaceholderLight
    const placeholderPresets = isDark ? PLACEHOLDER_DARK_PRESETS : PLACEHOLDER_LIGHT_PRESETS
    const quoteKey = isDark ? 'heroQuote' : 'heroQuoteLight'
    const quoteValue = isDark ? settings.heroQuote : settings.heroQuoteLight
    const quotePresets = isDark ? HERO_QUOTE_DARK_PRESETS : HERO_QUOTE_LIGHT_PRESETS

    return h(
      'div',
      { className: 'fl-native-section dshwv-custmenu', 'data-flandre-settings-section': '1' },
      h(
        'div',
        { className: 'fl-native-section-head' },
        h('h2', null, '芙兰朵露 · 红魔馆主题'),
        h(
          'div',
          { className: 'fl-native-head-actions' },
          h(
            'button',
            {
              type: 'button',
              className: 'fl-btn-subtle',
              onClick: () => { store.resetSettings() },
            },
            '恢复默认参数',
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'fl-mode-btn',
              'data-active': '1',
              onClick: () => {
                if (typeof props.close === 'function') props.close()
                store.setDrawerOpen(true)
              },
            },
            '切至悬浮实时微调',
          ),
        ),
      ),
      h(
        'div',
        { className: 'fl-native-hero-banner' },
        h(
          'div',
          { className: 'fl-native-banner-left' },
          h(FlandreBrandMark, { size: 32 }),
          h(
            'div',
            null,
            h(
              'div',
              { className: 'fl-native-banner-title' },
              isDark ? `绯夜地下室 · 暗色双态（v${PLUGIN_VERSION}）` : `绯红羊皮纸 · 浅色双态（v${PLUGIN_VERSION}）`,
            ),
            h(
              'div',
              { className: 'fl-native-banner-sub' },
              isDark
                ? '夜色甜点书屋 × 对话动态血月雾湖 × 羊皮纸 Q 版伴读 · 深浅独立预设实时同步'
                : '午后甜点书屋 × 对话玫瑰窗大殿 × 羊皮纸 Q 版伴读 · 深浅独立预设实时同步',
            ),
          ),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'fl-mode-btn',
            'data-active': settings.enabled ? '1' : '0',
            onClick: () => { store.updateSettings({ enabled: !settings.enabled }) },
          },
          settings.enabled ? '主题已启用' : '主题已暂停',
        ),
      ),

      // Group 1: Mode
      h(
        'section',
        { className: 'fl-native-group' },
        h('h3', null, '明暗双态'),
        h(
          'div',
          { className: 'fl-native-card' },
          h(ToggleControl, {
            label: '启用芙兰朵露主题',
            hint: '关闭后立即恢复 DSH 原生默认外观与官方鲸鱼徽标',
            checked: settings.enabled,
            onChange: (v) => { store.updateSettings({ enabled: v }) },
          }),
          h(
            'div',
            { className: 'fl-mode-seg' },
            [
              { id: 'dark', label: '绯夜暗色' },
              { id: 'light', label: '羊皮浅色' },
              { id: 'system', label: '跟随系统' },
            ].map((item) =>
              h(
                'button',
                {
                  key: item.id,
                  type: 'button',
                  className: 'fl-mode-btn',
                  'data-active': pref === item.id ? '1' : '0',
                  onClick: () => { themeApi.setTheme(item.id) },
                },
                item.label,
              ),
            ),
          ),
        ),
      ),

      // Group 1.5: Wallpaper Galleries (Hero Character × Chat Scenery) & Parchment Chibi
      h(
        'section',
        { className: 'fl-native-group' },
        h('h3', null, '壁纸画廊（首页人物 × 对话纯景）与羊皮纸 Q 版立绘'),
        h(
          'div',
          { className: 'fl-native-card' },
          h(VisualGalleryPicker, {
            kind: 'wallpaper',
            label: '暗色首页人物壁纸（深浅双子联动：夜色甜点书屋 / CRYMACHINA 蓝夜圣殿）',
            items: HERO_DARK_PRESETS,
            value: settings.heroDarkWallpaper,
            animated: settings.heroDarkAnimated,
            onChange: (id) => {
              const found = HERO_DARK_PRESETS.find((x) => x.id === id)
              store.updateSettings({
                heroDarkWallpaper: id,
                ...(found?.pairLight ? { heroLightWallpaper: found.pairLight } : {}),
                wallpaperEnabled: true,
              })
            },
            onAnimatedChange: (next) => { store.updateSettings({ heroDarkAnimated: next, wallpaperEnabled: true }) },
          }),
          h(VisualGalleryPicker, {
            kind: 'wallpaper',
            label: '浅色首页人物壁纸（深浅双子联动：午后甜点书屋 / 晨光回廊）',
            items: HERO_LIGHT_PRESETS,
            value: settings.heroLightWallpaper,
            animated: settings.heroLightAnimated,
            onChange: (id) => {
              const found = HERO_LIGHT_PRESETS.find((x) => x.id === id)
              store.updateSettings({
                heroLightWallpaper: id,
                ...(found?.pairDark ? { heroDarkWallpaper: found.pairDark } : {}),
                wallpaperEnabled: true,
              })
            },
            onAnimatedChange: (next) => { store.updateSettings({ heroLightAnimated: next, wallpaperEnabled: true }) },
          }),
          h(VisualGalleryPicker, {
            kind: 'wallpaper',
            label: '暗色对话背景（AGY 动态红魔馆 · 也可跟随首页）',
            items: CHAT_DARK_PRESETS,
            fallbackFile: (HERO_DARK_PRESETS.find((x) => x.id === settings.heroDarkWallpaper) || HERO_DARK_PRESETS[0]).file,
            value: settings.chatDarkWallpaper,
            onChange: (id) => { store.updateSettings({ chatDarkWallpaper: id, wallpaperEnabled: true }) },
          }),
          h(VisualGalleryPicker, {
            kind: 'wallpaper',
            label: '浅色对话背景（玫瑰窗大殿 · 也可跟随首页）',
            items: CHAT_LIGHT_PRESETS,
            fallbackFile: (HERO_LIGHT_PRESETS.find((x) => x.id === settings.heroLightWallpaper) || HERO_LIGHT_PRESETS[0]).file,
            value: settings.chatLightWallpaper,
            onChange: (id) => { store.updateSettings({ chatLightWallpaper: id, wallpaperEnabled: true }) },
          }),
          h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
          h(VisualGalleryPicker, {
            kind: 'chibi',
            label: '对话羊皮纸 Q 版造型（抱书仰望文本 · 独立于左侧栏）',
            items: PARCHMENT_CHIBI_PRESETS,
            value: settings.parchmentChibiStyle,
            onChange: (id) => { store.updateSettings({ parchmentChibiStyle: id }) },
          }),
          h(VisualGalleryPicker, {
            kind: 'chibi',
            label: '左侧栏 Q 版贴纸造型（常驻待机）',
            items: CHIBI_STYLE_PRESETS,
            value: settings.chibiStyle,
            onChange: (id) => { store.updateSettings({ chibiStyle: id }) },
          }),
          h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
          h(
            'div',
            { className: 'fl-strength-block' },
            h(
              'div',
              { className: 'fl-slider-head' },
              h('span', null, '对话羊皮纸上的 Q 版芙兰位置'),
              h(
                'strong',
                null,
                settings.parchmentChibiMode === 'off'
                  ? '关闭'
                  : settings.parchmentChibiMode === 'top'
                    ? '顶角信纸'
                    : '底角伴读（零遮挡推荐）',
              ),
            ),
            h(
              'div',
              { className: 'fl-mode-seg' },
              [
                { id: 'off', label: '关闭' },
                { id: 'bottom', label: '底角伴读' },
                { id: 'top', label: '顶角信纸' },
              ].map((item) =>
                h(
                  'button',
                  {
                    key: item.id,
                    type: 'button',
                    className: 'fl-mode-btn',
                    'data-active': settings.parchmentChibiMode === item.id ? '1' : '0',
                    onClick: () => { store.updateSettings({ parchmentChibiMode: item.id }) },
                  },
                  item.label,
                ),
              ),
            ),
          ),
          settings.parchmentChibiMode !== 'off'
            ? h(SliderControl, {
                label: `羊皮纸 Q 版立绘不透明度（${schemeTag}）`,
                displayValue: `${chibiOpacityValue}%`,
                min: 25,
                max: 100,
                value: chibiOpacityValue,
                onChange: (v) => { store.updateSettings({ [chibiOpacityKey]: v }) },
              })
            : null,
          h(ToggleControl, {
            label: '对话羊皮纸顶居中极淡七彩水晶翼信纸水印',
            checked: settings.parchmentWatermark,
            onChange: (v) => { store.updateSettings({ parchmentWatermark: v }) },
          }),
        ),
      ),

      // Group 2: Layout & Opacity
      h(
        'section',
        { className: 'fl-native-group' },
        h('h3', null, 'Antigravity 悬浮布局与透明度'),
        h(
          'div',
          { className: 'fl-native-card' },
          h(ToggleControl, {
            label: '全窗口通体芙兰双态壁纸',
            checked: settings.wallpaperEnabled,
            onChange: (v) => { store.updateSettings({ wallpaperEnabled: v }) },
          }),
          h(ToggleControl, {
            label: '首页人物橱窗布局（底置琉璃输入框）',
            hint: '将首页输入框柔和下沉到底部并开启琉璃轻雾态，完整解放中央人物主舞台；关闭恢复居中',
            checked: settings.heroShowcase,
            onChange: (v) => { store.updateSettings({ heroShowcase: v }) },
          }),
          h(ToggleControl, {
            label: '首页实时氛围粒子层（晨光 / 飘叶 / 夜雨 / 星尘）',
            hint: '按当前首页封面自动匹配实时氛围（含夜色甜点书屋细雨与水洼涟漪），仅在首页生效，进入对话自动休眠',
            checked: settings.showHeroAtmosphere,
            onChange: (v) => { store.updateSettings({ showHeroAtmosphere: v }) },
          }),
          h(ToggleControl, {
            label: 'AGY 包围式内嵌圆角画布（左圆右直）',
            hint: '左/上/右边栏无缝连成一体包围对话区；对话区左上与左下圆角、右侧直角无缝贴合右边栏',
            checked: settings.floatingSidebar,
            onChange: (v) => { store.updateSettings({ floatingSidebar: v }) },
          }),
          h(ToggleControl, {
            label: '护眼高对比模式',
            hint: '在对话壁纸上叠加柔和深幕，长文阅读更轻松',
            checked: settings.strongContrast,
            onChange: (v) => { store.updateSettings({ strongContrast: v }) },
          }),
          h(
            'div',
            { className: 'fl-native-grid' },
            h(SliderControl, {
              label: isDark ? '对话阅读纸不透明度（暗色）' : '对话阅读纸不透明度（浅色）',
              displayValue: (isDark ? settings.columnOpacity : settings.columnOpacityLight) === 0
                ? '0%（全透·兜底）'
                : `${isDark ? settings.columnOpacity : settings.columnOpacityLight}%`,
              min: 0,
              max: 100,
              value: isDark ? settings.columnOpacity : settings.columnOpacityLight,
              onChange: (v) => { store.updateSettings(isDark ? { columnOpacity: v } : { columnOpacityLight: v }) },
            }),
            h(SliderControl, {
              label: '阅读纸毛玻璃模糊',
              displayValue: settings.columnBlur === 0 ? '0px（推荐·丝滑）' : `${settings.columnBlur}px（长对话略耗性能）`,
              min: 0,
              max: 20,
              value: settings.columnBlur,
              onChange: (v) => { store.updateSettings({ columnBlur: v }) },
            }),
            h(SliderControl, {
              label: `壁纸遮罩浓度（${schemeTag}）`,
              displayValue: `${washValue}%`,
              min: 0,
              max: 95,
              value: washValue,
              onChange: (v) => { store.updateSettings({ [washKey]: v }) },
            }),
            h(SliderControl, {
              label: '壁纸柔焦模糊',
              displayValue: `${settings.wallpaperBlur}px`,
              min: 0,
              max: 16,
              value: settings.wallpaperBlur,
              onChange: (v) => { store.updateSettings({ wallpaperBlur: v }) },
            }),
            h(SliderControl, {
              label: `悬浮输入框不透明度（${schemeTag}）`,
              displayValue: `${composerValue}%`,
              min: 20,
              max: 100,
              value: composerValue,
              onChange: (v) => { store.updateSettings({ [composerKey]: v }) },
            }),
            h(SliderControl, {
              label: `左侧栏毛玻璃胶囊亮度（${schemeTag}）`,
              displayValue: `${sidebarValue}%`,
              min: 20,
              max: 100,
              value: sidebarValue,
              onChange: (v) => { store.updateSettings({ [sidebarKey]: v }) },
            }),
            h(SliderControl, {
              label: '左侧边栏自定义宽度',
              displayValue: settings.sidebarWidth === 0 ? '自动（边缘拖拽）' : `${settings.sidebarWidth}px`,
              min: 220,
              max: 400,
              step: 4,
              value: settings.sidebarWidth === 0 ? 280 : settings.sidebarWidth,
              onChange: (v) => { store.updateSettings({ sidebarWidth: v }) },
            }),
            h(SliderControl, {
              label: '对话阅读列最大宽度（亦支持拖左右边缘）',
              displayValue: settings.columnMaxWidth === 0 ? '跟随默认' : `${settings.columnMaxWidth}px`,
              min: 640,
              max: 1280,
              step: 10,
              value: settings.columnMaxWidth === 0 ? DEFAULT_SETTINGS.columnMaxWidth : settings.columnMaxWidth,
              onChange: (v) => { store.updateSettings({ columnMaxWidth: v }) },
            }),
          ),
          settings.sidebarWidth !== 0 || settings.columnMaxWidth !== DEFAULT_SETTINGS.columnMaxWidth
            ? h(
                'div',
                { className: 'fl-chip-row' },
                settings.sidebarWidth !== 0
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'fl-chip-btn',
                        onClick: () => { store.updateSettings({ sidebarWidth: 0 }) },
                      },
                      '恢复侧栏自由拖拽宽度',
                    )
                  : null,
                settings.columnMaxWidth !== DEFAULT_SETTINGS.columnMaxWidth
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'fl-chip-btn',
                        onClick: () => { store.updateSettings({ columnMaxWidth: DEFAULT_SETTINGS.columnMaxWidth }) },
                      },
                      `恢复默认列宽（${DEFAULT_SETTINGS.columnMaxWidth}px）`,
                    )
                  : null,
              )
            : null,
        ),
      ),

      // Group 3: Native DSH Slots & Quotes
      h(
        'section',
        { className: 'fl-native-group' },
        h('h3', null, '启动加载屏、原生插槽与首页文案'),
        h(
          'div',
          { className: 'fl-native-card' },
          h(ToggleControl, {
            label: '芙兰朵露启动线稿加载页',
            hint: '替换网页端启动加载动画 · 右侧线稿 + 红魔馆时计七晶旋转 + 真实 0%→100% 进度条',
            checked: settings.showBootSplash,
            onChange: (v) => { store.updateSettings({ showBootSplash: v }) },
          }),
          settings.showBootSplash
            ? h(
                'div',
                { className: 'fl-chip-row' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'fl-chip-btn',
                    onClick: () => { previewBootSplash(isDark, assets.bootLineart, assets.bootBokeh) },
                  },
                  `预览${schemeTag}启动动画`,
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'fl-chip-btn',
                    onClick: () => { previewBootSplash(!isDark, assets.bootLineart, assets.bootBokeh) },
                  },
                  `预览${isDark ? '浅色' : '暗色'}态`,
                ),
              )
            : null,
          h(ToggleControl, {
            label: '红魔馆 24px 纤细底栏（shell.bottom）',
            hint: '三色宝石状态栏与快捷切换 · 自动礼让调试器',
            checked: settings.showBottomBar,
            onChange: (v) => { store.updateSettings({ showBottomBar: v }) },
          }),
          h(ToggleControl, {
            label: '使用芙兰七彩水晶翼徽标',
            hint: '替换侧栏与首页图标 · 关闭立即恢复官方小鲸鱼',
            checked: settings.useFlandreBrand,
            onChange: (v) => { store.updateSettings({ useFlandreBrand: v }) },
          }),
          h(ToggleControl, {
            label: '屏蔽首页空白点击跃起鲸鱼',
            hint: '原生接管官方 pixel-whale 层 · 关闭立即恢复跃起鲸鱼彩蛋',
            checked: settings.hideHomeWhale,
            onChange: (v) => { store.updateSettings({ hideHomeWhale: v }) },
          }),
          h(ToggleControl, {
            label: `自定义首页主标语与徽章（${schemeTag}）`,
            hint: '按深/浅主题独立保存 · 右上角徽章留空即可隐藏',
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
                  h('input', {
                    type: 'text',
                    className: 'fl-quote-input',
                    maxLength: 64,
                    value: headlineValue,
                    placeholder: isDark ? '暗色首页主标语（如 U.N. Owen Was Her?）' : '浅色首页主标语（如 魔法少女たちの百年祭）',
                    onChange: (ev) => { store.updateSettings({ [headlineKey]: ev.target.value }) },
                  }),
                  h('input', {
                    type: 'text',
                    className: 'fl-quote-input',
                    maxLength: 24,
                    value: badgeValue,
                    placeholder: '右上角徽章（留空隐藏）',
                    onChange: (ev) => { store.updateSettings({ [badgeKey]: ev.target.value }) },
                  }),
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
                      onClick: () => { store.updateSettings({ [badgeKey]: '' }) },
                    },
                    '隐藏徽章',
                  ),
                ),
              )
            : null,
          h(ToggleControl, {
            label: `空白会话芙兰输入引导语（${schemeTag}）`,
            checked: settings.useCustomPlaceholder,
            onChange: (v) => { store.updateSettings({ useCustomPlaceholder: v }) },
          }),
          settings.useCustomPlaceholder
            ? h(
                React.Fragment,
                null,
                h('input', {
                  type: 'text',
                  className: 'fl-quote-input',
                  maxLength: 80,
                  value: placeholderValue,
                  placeholder: `输入${schemeTag}空白会话占位提示…`,
                  onChange: (ev) => { store.updateSettings({ [placeholderKey]: ev.target.value }) },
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
                        onClick: () => { store.updateSettings({ [placeholderKey]: p, useCustomPlaceholder: true }) },
                      },
                      `${schemeTag}引导 ${idx + 1}`,
                    ),
                  ),
                ),
              )
            : null,
          h(ToggleControl, {
            label: `空白首页双翼芙兰寄语胶囊（${schemeTag}）`,
            checked: settings.showHeroQuote,
            onChange: (v) => { store.updateSettings({ showHeroQuote: v }) },
          }),
          settings.showHeroQuote
            ? h(
                React.Fragment,
                null,
                h('input', {
                  type: 'text',
                  className: 'fl-quote-input',
                  maxLength: 80,
                  value: quoteValue,
                  placeholder: `输入一句${schemeTag}主题欢迎语…`,
                  onChange: (ev) => { store.updateSettings({ [quoteKey]: ev.target.value }) },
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
                        onClick: () => { store.updateSettings({ [quoteKey]: q, showHeroQuote: true }) },
                      },
                      `${schemeTag}预设 ${idx + 1}`,
                    ),
                  ),
                ),
              )
            : null,
        ),
      ),

      // Group 4: Gothic Ornaments & Anti-Fatigue Interactions
      h(
        'section',
        { className: 'fl-native-group' },
        h('h3', null, '字体排版、哥特花纹与防疲劳互动'),
        h(
          'div',
          { className: 'fl-native-card' },
          h(
            'div',
            { className: 'fl-strength-block' },
            h(
              'div',
              { className: 'fl-slider-head' },
              h('span', null, '字体排版风格（默认对话正体 + 首页古典西文，优先尊重 DSH 原生自定义）'),
              h(
                'strong',
                null,
                settings.fontPreset === 'literary'
                  ? '羊皮全衬线'
                  : settings.fontPreset === 'native'
                    ? '跟随 DSH 原生'
                    : 'AGY 现代（默认）',
              ),
            ),
            h(
              'div',
              { className: 'fl-mode-seg' },
              [
                { id: 'editorial', label: 'AGY 现代' },
                { id: 'literary', label: '羊皮全衬线' },
                { id: 'native', label: '跟随 DSH 原生' },
              ].map((item) =>
                h(
                  'button',
                  {
                    key: item.id,
                    type: 'button',
                    className: 'fl-mode-btn',
                    'data-active': settings.fontPreset === item.id ? '1' : '0',
                    onClick: () => { store.updateSettings({ fontPreset: item.id }) },
                  },
                  item.label,
                ),
              ),
            ),
          ),
          h(ToggleControl, {
            label: '顶部七彩棱镜细边（流式微光 + 回复扫光）',
            checked: settings.showPrismBar,
            onChange: (v) => { store.updateSettings({ showPrismBar: v }) },
          }),
          h(ToggleControl, {
            label: '哥特菱格暗纹与维多利亚角花',
            hint: '同步作用于侧栏、对话羊皮纸、Markdown 正文与本设置弹窗',
            checked: settings.showOrnaments,
            onChange: (v) => { store.updateSettings({ showOrnaments: v }) },
          }),
          settings.showOrnaments
            ? h(
                'div',
                { className: 'fl-strength-block' },
                h(
                  'div',
                  { className: 'fl-slider-head' },
                  h('span', null, `哥特花纹浓度（${schemeTag}）`),
                  h(
                    'strong',
                    null,
                    ornStrengthValue === 'subtle'
                      ? '轻 · 含蓄'
                      : ornStrengthValue === 'rich'
                        ? '浓 · 华丽'
                        : '中 · 平衡',
                  ),
                ),
                h(
                  'div',
                  { className: 'fl-mode-seg' },
                  [
                    { id: 'subtle', label: '轻' },
                    { id: 'medium', label: '中' },
                    { id: 'rich', label: '浓' },
                  ].map((item) =>
                    h(
                      'button',
                      {
                        key: item.id,
                        type: 'button',
                        className: 'fl-mode-btn',
                        'data-active': ornStrengthValue === item.id ? '1' : '0',
                        onClick: () => { store.updateSettings({ [ornStrengthKey]: item.id }) },
                      },
                      item.label,
                    ),
                  ),
                ),
              )
            : null,
          settings.showOrnaments
            ? h(ToggleControl, {
                label: '悬浮输入卡四角维多利亚微角花',
                checked: settings.showComposerOrnaments,
                onChange: (v) => { store.updateSettings({ showComposerOrnaments: v }) },
              })
            : null,
          h(ToggleControl, {
            label: '像素芙兰伴行小人',
            hint: '趴在输入框上沿 · 打字与 AI 思考时奔跑',
            checked: settings.showCompanion,
            onChange: (v) => { store.updateSettings({ showCompanion: v }) },
          }),
          h(ToggleControl, {
            label: '左侧栏左下 Q 版贴纸',
            checked: settings.showStickerSidebar,
            onChange: (v) => { store.updateSettings({ showStickerSidebar: v }) },
          }),
          h(ToggleControl, {
            label: '空白首页左下 Q 版贴纸',
            checked: settings.showStickerHero,
            onChange: (v) => { store.updateSettings({ showStickerHero: v }) },
          }),
          h(
            'div',
            { className: 'fl-strength-block' },
            h(
              'div',
              { className: 'fl-slider-head' },
              h('span', null, '点击绯红酒滴粒子触发范围'),
              h(
                'strong',
                null,
                settings.clickSplashMode === 'off'
                  ? '关闭'
                  : settings.clickSplashMode === 'all'
                    ? '全局触发'
                    : '仅空白处（推荐）',
              ),
            ),
            h(
              'div',
              { className: 'fl-mode-seg' },
              [
                { id: 'off', label: '关闭' },
                { id: 'blank', label: '仅空白处' },
                { id: 'all', label: '全局' },
              ].map((item) =>
                h(
                  'button',
                  {
                    key: item.id,
                    type: 'button',
                    className: 'fl-mode-btn',
                    'data-active': settings.clickSplashMode === item.id ? '1' : '0',
                    onClick: () => { store.updateSettings({ clickSplashMode: item.id }) },
                  },
                  item.label,
                ),
              ),
            ),
          ),
          h(ToggleControl, {
            label: '芙兰黑桃手杖鼠标指针',
            hint: '输入/代码保留文本光标 · 按钮/拖拽句柄保留原生语义光标',
            checked: settings.useCustomCursor,
            onChange: (v) => { store.updateSettings({ useCustomCursor: v }) },
          }),
        ),
      ),
    )
  }

  /* ── 4. shell.overlay (Floating Live Tuner Drawer) ── */
  function SliderControl(props) {
    return h(
      'label',
      { className: 'fl-slider-row' },
      h(
        'span',
        { className: 'fl-slider-head' },
        h('span', null, props.label),
        h('strong', null, props.displayValue),
      ),
      h('input', {
        type: 'range',
        min: props.min,
        max: props.max,
        step: props.step || 1,
        value: props.value,
        onChange: (ev) => { props.onChange(Number(ev.target.value)) },
      }),
    )
  }

  function ToggleControl(props) {
    return h(
      'label',
      { className: 'fl-toggle-row' },
      h(
        'span',
        null,
        props.label,
        props.hint ? h('small', null, props.hint) : null,
      ),
      h('input', {
        type: 'checkbox',
        checked: Boolean(props.checked),
        onChange: (ev) => { props.onChange(ev.target.checked) },
      }),
    )
  }

  function FlandreFloatingTuner(props) {
    const settings = useThemeSettings()
    const open = useDrawerOpen()
    const { isDark, pref } = useResolvedTheme(props.useTheme)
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
        if (ev.key === 'Escape') store.setDrawerOpen(false)
      }
      window.addEventListener('keydown', onKey)
      return () => { window.removeEventListener('keydown', onKey) }
    }, [open])

    if (!rendered) return null

    const schemeTag = isDark ? '暗色' : '浅色'
    const washKey = isDark ? 'wallpaperWashDark' : 'wallpaperWashLight'
    const washValue = isDark ? settings.wallpaperWashDark : settings.wallpaperWashLight
    const composerKey = isDark ? 'composerOpacity' : 'composerOpacityLight'
    const composerValue = isDark ? settings.composerOpacity : settings.composerOpacityLight
    const sidebarKey = isDark ? 'sidebarOpacity' : 'sidebarOpacityLight'
    const sidebarValue = isDark ? settings.sidebarOpacity : settings.sidebarOpacityLight
    const chibiOpacityKey = isDark ? 'parchmentChibiOpacity' : 'parchmentChibiOpacityLight'
    const chibiOpacityValue = isDark ? settings.parchmentChibiOpacity : settings.parchmentChibiOpacityLight
    const ornStrengthKey = isDark ? 'ornamentStrength' : 'ornamentStrengthLight'
    const ornStrengthValue = isDark ? settings.ornamentStrength : settings.ornamentStrengthLight
    const headlineKey = isDark ? 'heroHeadline' : 'heroHeadlineLight'
    const badgeKey = isDark ? 'heroBadge' : 'heroBadgeLight'
    const headlineValue = isDark ? settings.heroHeadline : settings.heroHeadlineLight
    const badgeValue = isDark ? settings.heroBadge : settings.heroBadgeLight
    const headlinePresets = isDark ? HERO_HEADLINE_DARK_PRESETS : HERO_HEADLINE_LIGHT_PRESETS
    const placeholderKey = isDark ? 'customPlaceholder' : 'customPlaceholderLight'
    const placeholderValue = isDark ? settings.customPlaceholder : settings.customPlaceholderLight
    const placeholderPresets = isDark ? PLACEHOLDER_DARK_PRESETS : PLACEHOLDER_LIGHT_PRESETS
    const quoteKey = isDark ? 'heroQuote' : 'heroQuoteLight'
    const quoteValue = isDark ? settings.heroQuote : settings.heroQuoteLight
    const quotePresets = isDark ? HERO_QUOTE_DARK_PRESETS : HERO_QUOTE_LIGHT_PRESETS

    return h(
      'aside',
      {
        className: 'fl-tuner-drawer dshwv-custmenu',
        'data-closing': closing ? '1' : '0',
        role: 'dialog',
        'aria-label': '芙兰朵露主题实时微调面板',
      },
      h(
        'div',
        { className: 'fl-tuner-head' },
        h(
          'div',
          { className: 'fl-tuner-title-group' },
          h('span', { className: 'fl-crystal-swatch', 'aria-hidden': 'true' }),
          h(
            'div',
            null,
            h('div', { className: 'fl-tuner-title' }, `芙兰朵露 · 红魔馆 v${PLUGIN_VERSION}`),
            h(
              'div',
              { className: 'fl-tuner-sub' },
              isDark ? '绯夜地下室 · 暗色双态' : '绯红羊皮纸 · 浅色双态',
            ),
          ),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'fl-tuner-close',
            'aria-label': '关闭面板',
            onClick: () => { store.setDrawerOpen(false) },
          },
          '×',
        ),
      ),
      h(
        'div',
        { className: 'fl-tuner-body' },
        // Section 1: Master & Dark/Light mode
        h(
          'div',
          { className: 'fl-tuner-card' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, '主题与明暗双态')),
          h(ToggleControl, {
            label: '启用芙兰朵露主题',
            hint: '关闭后立即恢复 DSH 原生外观与官方鲸鱼',
            checked: settings.enabled,
            onChange: (v) => { store.updateSettings({ enabled: v }) },
          }),
          h(
            'div',
            { className: 'fl-mode-seg' },
            [
              { id: 'dark', label: '绯夜暗色' },
              { id: 'light', label: '羊皮浅色' },
              { id: 'system', label: '跟随系统' },
            ].map((item) =>
              h(
                'button',
                {
                  key: item.id,
                  type: 'button',
                  className: 'fl-mode-btn',
                  'data-active': pref === item.id ? '1' : '0',
                  onClick: () => { themeApi.setTheme(item.id) },
                },
                item.label,
              ),
            ),
          ),
        ),

        // Section 1.5: Multi-Wallpaper Gallery & Parchment Chibi (follows current Dark/Light mode cleanly)
        h(
          'div',
          { className: 'fl-tuner-card' },
          h(
            'div',
            { className: 'fl-tuner-section-title' },
            h('span', null, isDark ? '壁纸画廊（暗色）' : '壁纸画廊（浅色）'),
          ),
          h(VisualGalleryPicker, {
            kind: 'wallpaper',
            label: '首页人物壁纸（深浅双子联动）',
            items: isDark ? HERO_DARK_PRESETS : HERO_LIGHT_PRESETS,
            value: isDark ? settings.heroDarkWallpaper : settings.heroLightWallpaper,
            animated: isDark ? settings.heroDarkAnimated : settings.heroLightAnimated,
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
          h(ToggleControl, {
            label: '首页人物橱窗布局',
            hint: '底部下沉 + 琉璃轻雾输入框，完整露出主角与羽翼',
            checked: settings.heroShowcase,
            onChange: (v) => { store.updateSettings({ heroShowcase: v }) },
          }),
          h(ToggleControl, {
            label: '首页实时氛围粒子层',
            hint: '晨光体积光尘 / 书屋飘落秋叶 / 夜雨涟漪 / 蓝夜星尘（对话零占用）',
            checked: settings.showHeroAtmosphere,
            onChange: (v) => { store.updateSettings({ showHeroAtmosphere: v }) },
          }),
          h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
          h(VisualGalleryPicker, {
            kind: 'wallpaper',
            label: isDark ? '对话纯景背景' : '对话纯景背景',
            items: isDark ? CHAT_DARK_PRESETS : CHAT_LIGHT_PRESETS,
            fallbackFile: isDark
              ? (HERO_DARK_PRESETS.find((x) => x.id === settings.heroDarkWallpaper) || HERO_DARK_PRESETS[0]).file
              : (HERO_LIGHT_PRESETS.find((x) => x.id === settings.heroLightWallpaper) || HERO_LIGHT_PRESETS[0]).file,
            value: isDark ? settings.chatDarkWallpaper : settings.chatLightWallpaper,
            onChange: (id) => {
              store.updateSettings(
                isDark
                  ? { chatDarkWallpaper: id, wallpaperEnabled: true }
                  : { chatLightWallpaper: id, wallpaperEnabled: true },
              )
            },
          }),
        ),

        // Section 1.6: Chibi Sticker Showcase (independent Parchment & Left Sidebar galleries)
        h(
          'div',
          { className: 'fl-tuner-card' },
          h(
            'div',
            { className: 'fl-tuner-section-title' },
            h('span', null, '芙兰 Q 版立绘与贴纸'),
          ),
          h(VisualGalleryPicker, {
            kind: 'chibi',
            label: '对话羊皮纸伴读造型',
            items: PARCHMENT_CHIBI_PRESETS,
            value: settings.parchmentChibiStyle,
            onChange: (id) => { store.updateSettings({ parchmentChibiStyle: id }) },
          }),
          h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
          h(VisualGalleryPicker, {
            kind: 'chibi',
            label: '左侧栏常驻贴纸造型',
            items: CHIBI_STYLE_PRESETS,
            value: settings.chibiStyle,
            onChange: (id) => { store.updateSettings({ chibiStyle: id }) },
          }),
          h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
          h(
            'div',
            { className: 'fl-strength-block' },
            h(
              'div',
              { className: 'fl-slider-head' },
              h('span', null, '对话羊皮纸 Q 版立绘'),
              h(
                'strong',
                null,
                settings.parchmentChibiMode === 'off'
                  ? '关闭'
                  : settings.parchmentChibiMode === 'top'
                    ? '顶角'
                    : '底角伴读',
              ),
            ),
            h(
              'div',
              { className: 'fl-mode-seg' },
              [
                { id: 'off', label: '关闭' },
                { id: 'bottom', label: '底角伴读' },
                { id: 'top', label: '顶角信纸' },
              ].map((item) =>
                h(
                  'button',
                  {
                    key: item.id,
                    type: 'button',
                    className: 'fl-mode-btn',
                    'data-active': settings.parchmentChibiMode === item.id ? '1' : '0',
                    onClick: () => { store.updateSettings({ parchmentChibiMode: item.id }) },
                  },
                  item.label,
                ),
              ),
            ),
          ),
          settings.parchmentChibiMode !== 'off'
            ? h(SliderControl, {
                label: `羊皮纸 Q 版不透明度（${schemeTag}）`,
                displayValue: `${chibiOpacityValue}%`,
                min: 25,
                max: 100,
                value: chibiOpacityValue,
                onChange: (v) => { store.updateSettings({ [chibiOpacityKey]: v }) },
              })
            : null,
          h(ToggleControl, {
            label: '羊皮纸顶居中水晶翼淡水印',
            checked: settings.parchmentWatermark,
            onChange: (v) => { store.updateSettings({ parchmentWatermark: v }) },
          }),
        ),

        // Section 2: Antigravity Floating Layout & Opacity Sliders
        h(
          'div',
          { className: 'fl-tuner-card' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, 'Antigravity 悬浮布局与透明度')),
          h(ToggleControl, {
            label: '全窗口通体芙兰双态壁纸',
            checked: settings.wallpaperEnabled,
            onChange: (v) => { store.updateSettings({ wallpaperEnabled: v }) },
          }),
          h(ToggleControl, {
            label: 'AGY 包围式内嵌圆角画布（左圆右直）',
            hint: '左/上/右边栏无缝连成一体包围对话区；对话区左上与左下圆角、右侧直角无缝贴合右边栏',
            checked: settings.floatingSidebar,
            onChange: (v) => { store.updateSettings({ floatingSidebar: v }) },
          }),
          h(ToggleControl, {
            label: '护眼高对比模式',
            hint: '在对话壁纸上叠加柔和深幕，长文阅读更轻松',
            checked: settings.strongContrast,
            onChange: (v) => { store.updateSettings({ strongContrast: v }) },
          }),
          h('div', { className: 'fl-tuner-divider', 'aria-hidden': 'true' }),
          h(SliderControl, {
            label: isDark ? '对话阅读纸不透明度（暗色）' : '对话阅读纸不透明度（浅色）',
            displayValue: (isDark ? settings.columnOpacity : settings.columnOpacityLight) === 0
              ? '0%（全透·代码块兜底）'
              : `${isDark ? settings.columnOpacity : settings.columnOpacityLight}%`,
            min: 0,
            max: 100,
            value: isDark ? settings.columnOpacity : settings.columnOpacityLight,
            onChange: (v) => { store.updateSettings(isDark ? { columnOpacity: v } : { columnOpacityLight: v }) },
          }),
          h(SliderControl, {
            label: '阅读纸毛玻璃模糊',
            displayValue: settings.columnBlur === 0 ? '0px（推荐·丝滑）' : `${settings.columnBlur}px（长对话略耗性能）`,
            min: 0,
            max: 20,
            value: settings.columnBlur,
            onChange: (v) => { store.updateSettings({ columnBlur: v }) },
          }),
          h(SliderControl, {
            label: `壁纸遮罩浓度（${schemeTag}）`,
            displayValue: `${washValue}%`,
            min: 0,
            max: 95,
            value: washValue,
            onChange: (v) => { store.updateSettings({ [washKey]: v }) },
          }),
          h(SliderControl, {
            label: '壁纸柔焦模糊',
            displayValue: `${settings.wallpaperBlur}px`,
            min: 0,
            max: 16,
            value: settings.wallpaperBlur,
            onChange: (v) => { store.updateSettings({ wallpaperBlur: v }) },
          }),
          h(SliderControl, {
            label: `悬浮输入框不透明度（${schemeTag}）`,
            displayValue: `${composerValue}%`,
            min: 20,
            max: 100,
            value: composerValue,
            onChange: (v) => { store.updateSettings({ [composerKey]: v }) },
          }),
          h(SliderControl, {
            label: `左侧栏毛玻璃胶囊亮度（${schemeTag}）`,
            displayValue: `${sidebarValue}%`,
            min: 20,
            max: 100,
            value: sidebarValue,
            onChange: (v) => { store.updateSettings({ [sidebarKey]: v }) },
          }),
          h(SliderControl, {
            label: '左侧边栏自定义宽度',
            displayValue: settings.sidebarWidth === 0 ? '自动（支持边缘拖拽）' : `${settings.sidebarWidth}px`,
            min: 220,
            max: 400,
            step: 4,
            value: settings.sidebarWidth === 0 ? 280 : settings.sidebarWidth,
            onChange: (v) => { store.updateSettings({ sidebarWidth: v }) },
          }),
          settings.sidebarWidth !== 0
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'fl-chip-btn',
                  onClick: () => { store.updateSettings({ sidebarWidth: 0 }) },
                },
                '恢复侧栏自由拖拽宽度',
              )
            : null,
          h(SliderControl, {
            label: '对话阅读列最大宽度（支持拖左右边缘）',
            displayValue: settings.columnMaxWidth === 0 ? '跟随默认' : `${settings.columnMaxWidth}px`,
            min: 640,
            max: 1280,
            step: 10,
            value: settings.columnMaxWidth === 0 ? DEFAULT_SETTINGS.columnMaxWidth : settings.columnMaxWidth,
            onChange: (v) => { store.updateSettings({ columnMaxWidth: v }) },
          }),
          settings.columnMaxWidth !== DEFAULT_SETTINGS.columnMaxWidth
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'fl-chip-btn',
                  onClick: () => { store.updateSettings({ columnMaxWidth: DEFAULT_SETTINGS.columnMaxWidth }) },
                },
                `恢复默认列宽（${DEFAULT_SETTINGS.columnMaxWidth}px）`,
              )
            : null,
        ),

        // Section 3: Native DSH Slots (B1 + B2 + Placeholder)
        h(
          'div',
          { className: 'fl-tuner-card' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, 'DSH 原生插槽定制（B1 / B2 / 引导语）')),
          h(ToggleControl, {
            label: '红魔馆 24px 纤细底栏',
            hint: '三色宝石状态栏与快捷切换 · 自动礼让调试器',
            checked: settings.showBottomBar,
            onChange: (v) => { store.updateSettings({ showBottomBar: v }) },
          }),
          h(ToggleControl, {
            label: '使用芙兰七彩水晶翼徽标',
            hint: '替换侧栏与首页图标 · 关闭立即恢复官方小鲸鱼',
            checked: settings.useFlandreBrand,
            onChange: (v) => { store.updateSettings({ useFlandreBrand: v }) },
          }),
          h(ToggleControl, {
            label: '屏蔽首页空白点击跃起鲸鱼',
            hint: '原生屏蔽官方鲸鱼动画 · 关闭随时恢复',
            checked: settings.hideHomeWhale,
            onChange: (v) => { store.updateSettings({ hideHomeWhale: v }) },
          }),
          h(ToggleControl, {
            label: `自定义首页主标语与徽章（${schemeTag}）`,
            hint: '按深/浅主题独立保存 · 替换「探索未至之境 · 预览版」',
            checked: settings.useCustomHeroHeadline,
            onChange: (v) => { store.updateSettings({ useCustomHeroHeadline: v }) },
          }),
          settings.useCustomHeroHeadline
            ? h(
                React.Fragment,
                null,
                h('input', {
                  type: 'text',
                  className: 'fl-quote-input',
                  maxLength: 64,
                  value: headlineValue,
                  placeholder: isDark ? '暗色首页主标语（如 U.N. Owen Was Her?）' : '浅色首页主标语（如 魔法少女たちの百年祭）',
                  onChange: (ev) => { store.updateSettings({ [headlineKey]: ev.target.value }) },
                }),
                h('input', {
                  type: 'text',
                  className: 'fl-quote-input',
                  maxLength: 24,
                  value: badgeValue,
                  placeholder: '右上角徽章（留空即隐藏）',
                  onChange: (ev) => { store.updateSettings({ [badgeKey]: ev.target.value }) },
                }),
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
                      onClick: () => { store.updateSettings({ [badgeKey]: '' }) },
                    },
                    '隐藏徽章',
                  ),
                ),
              )
            : null,
          h(ToggleControl, {
            label: `空白会话芙兰输入引导语（${schemeTag}）`,
            hint: '按深/浅主题独立保存 · 仅在新建空白会话生效',
            checked: settings.useCustomPlaceholder,
            onChange: (v) => { store.updateSettings({ useCustomPlaceholder: v }) },
          }),
          settings.useCustomPlaceholder
            ? h(
                React.Fragment,
                null,
                h('input', {
                  type: 'text',
                  className: 'fl-quote-input',
                  maxLength: 80,
                  value: placeholderValue,
                  placeholder: `输入${schemeTag}空白会话占位提示…`,
                  onChange: (ev) => { store.updateSettings({ [placeholderKey]: ev.target.value }) },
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
                        onClick: () => { store.updateSettings({ [placeholderKey]: p, useCustomPlaceholder: true }) },
                      },
                      `${schemeTag}引导 ${idx + 1}`,
                    ),
                  ),
                ),
              )
            : null,
        ),

        // Section 4: Hero Special Quote
        h(
          'div',
          { className: 'fl-tuner-card' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, `首页特别文案（${schemeTag}）`)),
          h(ToggleControl, {
            label: '在空白首页显示双翼芙兰寄语胶囊',
            checked: settings.showHeroQuote,
            onChange: (v) => { store.updateSettings({ showHeroQuote: v }) },
          }),
          h('input', {
            type: 'text',
            className: 'fl-quote-input',
            maxLength: 80,
            value: quoteValue,
            placeholder: `输入一句${schemeTag}主题欢迎语…`,
            onChange: (ev) => { store.updateSettings({ [quoteKey]: ev.target.value }) },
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
                  onClick: () => { store.updateSettings({ [quoteKey]: q, showHeroQuote: true }) },
                },
                `${schemeTag}预设 ${idx + 1}`,
              ),
            ),
          ),
        ),

        // Section 5: Flandre Ornaments & Anti-Fatigue Interactions
        h(
          'div',
          { className: 'fl-tuner-card' },
          h('div', { className: 'fl-tuner-section-title' }, h('span', null, '字体排版、红魔馆细饰与互动')),
          h(
            'div',
            { className: 'fl-strength-block' },
            h(
              'div',
              { className: 'fl-slider-head' },
              h('span', null, '字体排版风格'),
              h(
                'strong',
                null,
                settings.fontPreset === 'literary'
                  ? '羊皮全衬线'
                  : settings.fontPreset === 'native'
                    ? '跟随原生'
                    : 'AGY 现代',
              ),
            ),
            h(
              'div',
              { className: 'fl-mode-seg' },
              [
                { id: 'editorial', label: 'AGY 现代' },
                { id: 'literary', label: '全衬线' },
                { id: 'native', label: 'DSH 原生' },
              ].map((item) =>
                h(
                  'button',
                  {
                    key: item.id,
                    type: 'button',
                    className: 'fl-mode-btn',
                    'data-active': settings.fontPreset === item.id ? '1' : '0',
                    onClick: () => { store.updateSettings({ fontPreset: item.id }) },
                  },
                  item.label,
                ),
              ),
            ),
          ),
          h(ToggleControl, {
            label: '顶部七彩棱镜细边（流式微光 + 扫光）',
            checked: settings.showPrismBar,
            onChange: (v) => { store.updateSettings({ showPrismBar: v }) },
          }),
          h(ToggleControl, {
            label: '哥特菱格暗纹与维多利亚角花',
            hint: '侧栏暗纹、渐变分割线、双翼胶囊、对话羊皮纸与 Markdown 细饰',
            checked: settings.showOrnaments,
            onChange: (v) => { store.updateSettings({ showOrnaments: v }) },
          }),
          settings.showOrnaments
            ? h(
                'div',
                { className: 'fl-strength-block' },
                h(
                  'div',
                  { className: 'fl-slider-head' },
                  h('span', null, `哥特花纹浓度（${schemeTag}）`),
                  h(
                    'strong',
                    null,
                    ornStrengthValue === 'subtle'
                      ? '轻 · 含蓄'
                      : ornStrengthValue === 'rich'
                        ? '浓 · 华丽'
                        : '中 · 平衡',
                  ),
                ),
                h(
                  'div',
                  { className: 'fl-mode-seg' },
                  [
                    { id: 'subtle', label: '轻' },
                    { id: 'medium', label: '中' },
                    { id: 'rich', label: '浓' },
                  ].map((item) =>
                    h(
                      'button',
                      {
                        key: item.id,
                        type: 'button',
                        className: 'fl-mode-btn',
                        'data-active': ornStrengthValue === item.id ? '1' : '0',
                        onClick: () => { store.updateSettings({ [ornStrengthKey]: item.id }) },
                      },
                      item.label,
                    ),
                  ),
                ),
              )
            : null,
          settings.showOrnaments
            ? h(ToggleControl, {
                label: '悬浮输入卡四角维多利亚微角花',
                hint: '首页与对话底部输入框内沿的 20×20 精致暗金四角',
                checked: settings.showComposerOrnaments,
                onChange: (v) => { store.updateSettings({ showComposerOrnaments: v }) },
              })
            : null,
          h(ToggleControl, {
            label: '像素芙兰伴行小人',
            hint: '趴在输入框上沿 · 打字与 AI 思考时奔跑',
            checked: settings.showCompanion,
            onChange: (v) => { store.updateSettings({ showCompanion: v }) },
          }),
          h(ToggleControl, {
            label: '左侧栏左下 Q 版贴纸',
            checked: settings.showStickerSidebar,
            onChange: (v) => { store.updateSettings({ showStickerSidebar: v }) },
          }),
          h(ToggleControl, {
            label: '空白首页左下 Q 版贴纸',
            hint: '避开右下角小鲸鱼挂件',
            checked: settings.showStickerHero,
            onChange: (v) => { store.updateSettings({ showStickerHero: v }) },
          }),
          h(
            'div',
            { className: 'fl-strength-block' },
            h(
              'div',
              { className: 'fl-slider-head' },
              h('span', null, '点击绯红酒滴粒子触发范围'),
              h(
                'strong',
                null,
                settings.clickSplashMode === 'off'
                  ? '关闭'
                  : settings.clickSplashMode === 'all'
                    ? '全局触发'
                    : '仅空白处（推荐）',
              ),
            ),
            h(
              'div',
              { className: 'fl-mode-seg' },
              [
                { id: 'off', label: '关闭' },
                { id: 'blank', label: '仅空白处' },
                { id: 'all', label: '全局' },
              ].map((item) =>
                h(
                  'button',
                  {
                    key: item.id,
                    type: 'button',
                    className: 'fl-mode-btn',
                    'data-active': settings.clickSplashMode === item.id ? '1' : '0',
                    onClick: () => { store.updateSettings({ clickSplashMode: item.id }) },
                  },
                  item.label,
                ),
              ),
            ),
          ),
          h(ToggleControl, {
            label: '芙兰黑桃手杖鼠标指针',
            hint: '输入/代码保留文本光标 · 按钮/拖拽句柄保留原生语义光标',
            checked: settings.useCustomCursor,
            onChange: (v) => { store.updateSettings({ useCustomCursor: v }) },
          }),
        ),
      ),
      h(
        'div',
        { className: 'fl-tuner-foot' },
        h(
          'button',
          {
            type: 'button',
            className: 'fl-btn-subtle',
            onClick: () => { store.resetSettings() },
          },
          '恢复默认参数',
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
    )
  }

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
    FlandreFloatingTuner,
  }
}
