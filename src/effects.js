/**
 * dsh-theme-flandre — Runtime DOM effects (v0.3.0 · Performance-Hardened Edition).
 *
 * Zero-idle-CPU architecture:
 *  1. Rightbar avoidance: targeted ResizeObserver + AppFrame attribute observer only
 *     (NEVER observes document.body subtree or style mutations -> zero streaming feedback loop!)
 *  2. Scarlet red-wine click splash particles (3-tier: off / blank-only / all)
 *  3. Pixel Flandre composer companion: 0 Hz when idle! Driven by ResizeObserver + event hooks;
 *     rAF patrol runs ONLY while AI is actively streaming in a visible tab, using cached rects.
 *  4. Top prism bar streaming ambient glow + completion sweep (pure compositor animations).
 */

import { FLANDRE_SPLASH_PALETTES } from './tokens.js'
import { buildBootCss, buildBootMarkup } from './boot-shared.js'

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function isDarkMode() {
  return typeof document !== 'undefined'
    && (document.documentElement.getAttribute('data-flandre-scheme') === 'dark'
      || document.body.hasAttribute('data-ds-dark-theme'))
}

let prismBarEl = null
let prismSweepAnim = null

export function installPrismBar(store) {
  if (typeof document === 'undefined') return () => {}
  const el = document.createElement('div')
  el.className = 'fl-prism-bar'
  el.setAttribute('aria-hidden', 'true')
  el.setAttribute('data-visible', '0')

  const syncVisible = (cfg) => {
    const show = Boolean(cfg.enabled && cfg.showPrismBar)
    if (show) {
      if (!el.isConnected) document.body.appendChild(el)
      el.setAttribute('data-visible', '1')
      prismBarEl = el
    } else {
      el.setAttribute('data-visible', '0')
      el.removeAttribute('data-streaming')
      el.removeAttribute('data-sweeping')
      if (prismSweepAnim) {
        try { prismSweepAnim.cancel() } catch {}
        prismSweepAnim = null
      }
      if (el.isConnected) el.remove()
      if (prismBarEl === el) prismBarEl = null
    }
  }
  syncVisible(store.getSettings())
  const unsub = store.subscribe(syncVisible)

  return () => {
    unsub()
    if (prismSweepAnim) {
      try { prismSweepAnim.cancel() } catch {}
      prismSweepAnim = null
    }
    el.removeAttribute('data-sweeping')
    el.remove()
    if (prismBarEl === el) prismBarEl = null
  }
}

export function triggerPrismSweep() {
  if (typeof document === 'undefined' || prefersReducedMotion() || document.hidden) return
  if (!prismBarEl || !prismBarEl.isConnected || prismBarEl.getAttribute('data-visible') !== '1') return
  // Pure compositor WAAPI sweep on temporary 200% layer — ZERO <html> attr churn, ZERO streaming 240Hz overhead!
  if (prismSweepAnim) {
    try { prismSweepAnim.cancel() } catch {}
    prismSweepAnim = null
  }
  if (typeof prismBarEl.animate === 'function') {
    const bar = prismBarEl
    bar.setAttribute('data-sweeping', '1')
    const cleanupSweep = () => {
      prismSweepAnim = null
      bar.removeAttribute('data-sweeping')
    }
    prismSweepAnim = bar.animate(
      [
        { transform: 'translate3d(0%, 0, 0)', opacity: 0.92 },
        { transform: 'translate3d(-25%, 0, 0)', opacity: 1, offset: 0.45 },
        { transform: 'translate3d(-50%, 0, 0)', opacity: 0.86 },
      ],
      { duration: 1050, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    )
    prismSweepAnim.onfinish = cleanupSweep
    prismSweepAnim.oncancel = cleanupSweep
  }
}

export function setPrismStreaming(streaming) {
  if (typeof document === 'undefined' || !prismBarEl || !prismBarEl.isConnected) return
  const want = Boolean(
    streaming
    && !document.hidden
    && !prefersReducedMotion()
    && prismBarEl.getAttribute('data-visible') === '1',
  )
  const has = prismBarEl.getAttribute('data-streaming') === '1'
  if (want) {
    if (prismSweepAnim) {
      try { prismSweepAnim.cancel() } catch {}
      prismSweepAnim = null
      prismBarEl.removeAttribute('data-sweeping')
    }
    if (!has) prismBarEl.setAttribute('data-streaming', '1')
  } else if (has) {
    prismBarEl.removeAttribute('data-streaming')
  }
}

/* ── 1. Wallpaper lifecycle (mounted inside inset conversation canvas via FlandreHeroFrame) ── */
export function installViewportWallpaper() {
  return () => {}
}

/* ── 2. Rightbar & Bottom-Right Widget Avoidance (Zero document.body subtree/style observation!) ── */
export function installRightbarAvoidance(store) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {}

  let rightbarEl = null
  let frameEl = null
  let whaleEl = null
  let ro = null
  let whaleRo = null
  let frameMo = null
  let bodyMo = null
  let bootMo = null
  let pendingRaf = 0
  let lastWidth = -1
  let lastWhaleAvoid = -1

  function measureNow() {
    pendingRaf = 0
    if (store && !store.getSettings().enabled) {
      if (lastWidth !== -1) {
        lastWidth = -1
        document.documentElement.style.removeProperty('--fl-rightbar-offset')
      }
      if (lastWhaleAvoid !== -1) {
        lastWhaleAvoid = -1
        document.documentElement.style.removeProperty('--fl-bottom-right-avoid')
      }
      return
    }
    let width = 0
    if (rightbarEl && rightbarEl.isConnected) {
      const rect = rightbarEl.getBoundingClientRect()
      if (rect.width > 8) {
        width = Math.round(rect.width)
      } else {
        const panel = rightbarEl.querySelector('[data-sidebar-right-open]')
        if (panel) {
          const pr = panel.getBoundingClientRect()
          if (pr.width > 40 && pr.right >= window.innerWidth - 4) {
            width = Math.round(pr.width)
          }
        }
      }
    }
    // On narrow viewports where avoiding the rightbar leaves < 380px, let the drawer overlay cleanly instead of pushing offscreen
    if (width > 0 && window.innerWidth - width < 380) {
      width = 0
    }
    if (width !== lastWidth) {
      lastWidth = width
      document.documentElement.style.setProperty('--fl-rightbar-offset', `${width}px`)
    }

    // Auto-avoid bottom-right floating widgets such as dsh-whale-widget (.dshwv-root)
    let whaleAvoid = 0
    if (whaleEl && whaleEl.isConnected) {
      const target = whaleEl.querySelector('.dshwv-img') || whaleEl
      const wr = target.getBoundingClientRect()
      if (wr.width > 24 && wr.height > 24 && wr.bottom >= window.innerHeight - 32 && wr.right >= window.innerWidth - 40) {
        whaleAvoid = Math.min(360, Math.max(0, Math.round(window.innerWidth - wr.left + 8)))
      }
    }
    if (whaleAvoid !== lastWhaleAvoid) {
      lastWhaleAvoid = whaleAvoid
      document.documentElement.style.setProperty('--fl-bottom-right-avoid', `${whaleAvoid}px`)
    }
  }

  function scheduleMeasure() {
    if (pendingRaf) return
    pendingRaf = window.requestAnimationFrame(measureNow)
  }

  function scheduleMeasureIfEnabled() {
    if (store && !store.getSettings().enabled) return
    scheduleMeasure()
  }

  function bindWhale() {
    if (store && !store.getSettings().enabled) return
    const nextWhale = document.querySelector('.dshwv-root')
    if (nextWhale !== whaleEl) {
      if (whaleRo) { whaleRo.disconnect(); whaleRo = null }
      if (whaleEl) whaleEl.removeEventListener('transitionend', scheduleMeasureIfEnabled)
      whaleEl = nextWhale
      if (whaleEl) {
        if (typeof ResizeObserver !== 'undefined') {
          whaleRo = new ResizeObserver(scheduleMeasureIfEnabled)
          whaleRo.observe(whaleEl)
        }
        whaleEl.addEventListener('transitionend', scheduleMeasureIfEnabled)
      }
      scheduleMeasure()
    }
  }

  function bindTargets() {
    const nextRightbar = document.querySelector('[data-rightbar-col]')
    const nextFrame = document.querySelector('[data-slot="root"] > div')

    if (nextRightbar && nextRightbar !== rightbarEl) {
      if (ro) { ro.disconnect(); ro = null }
      rightbarEl = nextRightbar
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(scheduleMeasureIfEnabled)
        ro.observe(rightbarEl)
      }
      scheduleMeasureIfEnabled()
    }

    if (nextFrame && nextFrame !== frameEl) {
      if (frameMo) { frameMo.disconnect(); frameMo = null }
      frameEl = nextFrame
      frameMo = new MutationObserver(scheduleMeasureIfEnabled)
      // ONLY observe frame-level rightbar collapse/fullscreen attrs (subtree: false -> ZERO streaming callbacks!)
      frameMo.observe(frameEl, {
        attributes: true,
        attributeFilter: ['data-rightbar-collapsed', 'data-rightbar-fullscreen'],
      })
      scheduleMeasureIfEnabled()
    }

    bindWhale()

    if (rightbarEl && frameEl && bootMo) {
      bootMo.disconnect()
      bootMo = null
    }
  }

  bindTargets()
  if (!rightbarEl || !frameEl) {
    const rootNode = document.getElementById('root') || document.body
    bootMo = new MutationObserver(() => { bindTargets() })
    bootMo.observe(rootNode, { childList: true, subtree: true })
  }
  // Watch direct children of document.body (subtree: false) so late-mounted floating widgets like .dshwv-root are detected at 0 Hz idle
  bodyMo = new MutationObserver(bindWhale)
  bodyMo.observe(document.body, { childList: true, subtree: false })
  const unsubStore = store ? store.subscribe((cfg) => {
    if (cfg.enabled) bindTargets()
    scheduleMeasure()
  }) : null
  function onPointerUp() {
    if (store && !store.getSettings().enabled) return
    if (whaleEl && whaleEl.isConnected) scheduleMeasure()
  }
  window.addEventListener('resize', scheduleMeasureIfEnabled, { passive: true })
  window.addEventListener('pointerup', onPointerUp, { passive: true })

  return () => {
    if (pendingRaf) window.cancelAnimationFrame(pendingRaf)
    if (unsubStore) unsubStore()
    if (bootMo) bootMo.disconnect()
    if (bodyMo) bodyMo.disconnect()
    if (frameMo) frameMo.disconnect()
    if (ro) ro.disconnect()
    if (whaleRo) whaleRo.disconnect()
    if (whaleEl) whaleEl.removeEventListener('transitionend', scheduleMeasureIfEnabled)
    window.removeEventListener('resize', scheduleMeasureIfEnabled)
    window.removeEventListener('pointerup', onPointerUp)
    document.documentElement.style.removeProperty('--fl-rightbar-offset')
    document.documentElement.style.removeProperty('--fl-bottom-right-avoid')
  }
}

/* ── 3. Scarlet Red-Wine Click Splash (3-tier: off / blank / all) ── */
const INTERACTIVE_OR_DENSE_SELECTOR = [
  'button',
  'a',
  'input',
  'textarea',
  'select',
  'label',
  '[role="button"]',
  '[role="tab"]',
  '[role="menuitem"]',
  '[role="option"]',
  '[role="dialog"]',
  '[contenteditable]',
  'pre',
  'code',
  'table',
  '[data-chat-call-id]',
  '[data-variant="think"]',
  '[data-composer-card]',
  '[data-slot="sidebar.workspaces"]',
  '[data-shell-bottom]',
  '.fl-tuner-drawer',
].join(', ')

export function installClickSplash(store) {
  if (typeof document === 'undefined') return () => {}
  let hostEl = null

  function ensureHost() {
    if (hostEl && hostEl.isConnected) return hostEl
    hostEl = document.createElement('div')
    hostEl.className = 'fl-click-splash-host'
    hostEl.setAttribute('aria-hidden', 'true')
    document.body.appendChild(hostEl)
    return hostEl
  }

  function onPointerDown(ev) {
    if (ev.button !== 0) return
    const cfg = store.getSettings()
    if (!cfg.enabled || cfg.clickSplashMode === 'off' || prefersReducedMotion()) return
    const target = ev.target
    if (target instanceof Element) {
      if (target.closest('input[type="range"]')) return
      if (cfg.clickSplashMode === 'blank' && target.closest(INTERACTIVE_OR_DENSE_SELECTOR)) return
    }

    const host = ensureHost()
    while (host.childElementCount >= 5) {
      host.firstElementChild?.remove()
    }

    const palette = isDarkMode() ? FLANDRE_SPLASH_PALETTES.dark : FLANDRE_SPLASH_PALETTES.light
    const burst = document.createElement('div')
    burst.className = 'fl-splash-burst'
    burst.style.left = `${ev.clientX}px`
    burst.style.top = `${ev.clientY}px`

    const ring = document.createElement('span')
    ring.className = 'fl-splash-ring'
    ring.style.setProperty('--fl-splash-ring', palette[0])
    burst.appendChild(ring)
    if (typeof ring.animate === 'function') {
      ring.animate(
        [
          { transform: 'scale(0.35)', opacity: 0.72 },
          { transform: 'scale(2.15)', opacity: 0 },
        ],
        { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' },
      )
    }

    const count = 8
    for (let i = 0; i < count; i++) {
      const drop = document.createElement('span')
      drop.className = 'fl-splash-drop'
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.42
      const dist = 18 + Math.random() * 24
      const dx = Math.cos(angle) * dist
      const dy = Math.sin(angle) * dist
      const gravity = 10 + Math.random() * 14
      const size = 4 + Math.random() * 3.5
      const deg = (angle * 180) / Math.PI + 45
      drop.style.width = `${size}px`
      drop.style.height = `${size}px`
      drop.style.marginLeft = `${-size / 2}px`
      drop.style.marginTop = `${-size / 2}px`
      drop.style.background = palette[i % palette.length]
      burst.appendChild(drop)
      if (typeof drop.animate === 'function') {
        drop.animate(
          [
            { transform: `translate(0px, 0px) rotate(${deg}deg) scale(1)`, opacity: 0.95 },
            { transform: `translate(${dx * 0.65}px, ${dy * 0.65}px) rotate(${deg}deg) scale(0.95)`, opacity: 0.85, offset: 0.55 },
            { transform: `translate(${dx}px, ${dy + gravity}px) rotate(${deg + 16}deg) scale(0.25)`, opacity: 0 },
          ],
          { duration: 420 + Math.random() * 160, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'forwards' },
        )
      }
    }

    host.appendChild(burst)
    window.setTimeout(() => { burst.remove() }, 640)
  }

  const unsubStore = store.subscribe((cfg) => {
    if ((!cfg.enabled || cfg.clickSplashMode === 'off') && hostEl) {
      hostEl.remove()
      hostEl = null
    }
  })

  document.addEventListener('pointerdown', onPointerDown, { passive: true })
  return () => {
    unsubStore()
    document.removeEventListener('pointerdown', onPointerDown)
    if (hostEl) {
      hostEl.remove()
      hostEl = null
    }
  }
}

/* ── 4. Pixel Flandre Composer Companion (0 Hz Idle — Event & ResizeObserver Driven!) ── */
function isModalOpenFast() {
  if (typeof document === 'undefined') return false
  // DSH portals settings & confirmation dialogs directly under document.body
  const children = document.body.children
  for (let i = children.length - 1; i >= 0; i--) {
    const el = children[i]
    if (el.id === 'root' || el.classList.contains('fl-companion') || el.classList.contains('fl-click-splash-host') || el.classList.contains('fl-prism-bar')) continue
    const dialog = el.matches('[role="dialog"], [aria-modal="true"]')
      ? el
      : el.querySelector('[role="dialog"], [aria-modal="true"]')
    if (dialog && !dialog.classList.contains('fl-tuner-drawer')) {
      const r = dialog.getBoundingClientRect()
      if (r.width > 120 && r.height > 80) return true
    }
  }
  return false
}

export function installComposerCompanion(store, isAiRunning) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {}

  // Use <span> (not <div>) so welding inside [data-composer-card] / [data-fl-hero-tray] never disturbs any > div selectors
  const el = document.createElement('span')
  el.className = 'fl-companion'
  el.setAttribute('data-state', 'idle')
  el.setAttribute('data-dir', 'right')
  el.setAttribute('data-visible', '0')
  el.title = '芙兰朵露 · 点击互动'
  const sprite = document.createElement('span')
  sprite.className = 'fl-companion-sprite'
  el.appendChild(sprite)

  let posFraction = 0.88
  let patrolDir = 1
  let state = 'idle'
  let dir = 'right'
  let visible = false
  let lastX = -9999
  let lastHero = null
  let idleTimer = 0
  let hopTimer = 0
  let syncRaf = 0
  let patrolAnim = null
  let patrolLegFrom = 0
  let patrolLegTo = 0
  let patrolLegStart = 0
  let patrolLegMs = 0
  let patrolLastWidth = 0
  let settleTimer = 0

  let anchorEl = null
  let phaseEl = null
  let phaseParentEl = null
  let convParentEl = null
  let cachedWidth = 0
  let clickSyncTimer = 0
  let companionDisposed = false
  let ro = null
  let phaseMo = null
  let phaseParentMo = null
  let heroMo = null
  let convParentMo = null
  let bodyMo = null
  let bootMo = null

  function setVisible(next) {
    if (next === visible) return
    visible = next
    el.setAttribute('data-visible', next ? '1' : '0')
  }

  function unmountCompanion() {
    stopPatrol()
    if (idleTimer) { window.clearTimeout(idleTimer); idleTimer = 0 }
    if (hopTimer) { window.clearTimeout(hopTimer); hopTimer = 0 }
    if (settleTimer) { window.clearTimeout(settleTimer); settleTimer = 0 }
    if (clickSyncTimer) { window.clearTimeout(clickSyncTimer); clickSyncTimer = 0 }
    setVisible(false)
    setState('idle')
    lastX = -9999
    cachedWidth = 0
    if (ro) { ro.disconnect(); ro = null }
    if (phaseMo) { phaseMo.disconnect(); phaseMo = null }
    if (phaseParentMo) { phaseParentMo.disconnect(); phaseParentMo = null }
    if (heroMo) { heroMo.disconnect(); heroMo = null }
    if (convParentMo) { convParentMo.disconnect(); convParentMo = null }
    if (bodyMo) { bodyMo.disconnect(); bodyMo = null }
    if (bootMo) { bootMo.disconnect(); bootMo = null }
    anchorEl = null
    phaseEl = null
    phaseParentEl = null
    convParentEl = null
    if (el.isConnected) el.remove()
  }

  function setState(nextState, nextDir) {
    if (nextState !== state) {
      state = nextState
      el.setAttribute('data-state', nextState)
    }
    if (nextDir && nextDir !== dir) {
      dir = nextDir
      el.setAttribute('data-dir', nextDir)
    }
  }

  function applyTransformForWidth(width) {
    const padX = 24
    const travel = Math.max(0, width - padX * 2 - 38)
    const x = Math.round(padX + travel * posFraction)
    if (x !== lastX) {
      lastX = x
      el.style.transform = `translate3d(${x}px, 0, 0)`
    }
  }

  function isHeroNow() {
    if (phaseEl && phaseEl.isConnected) {
      return phaseEl.getAttribute('data-phase') === 'hero'
    }
    return document.querySelector('[data-phase="hero"]') !== null
  }

  function resolveAnchor(cfg) {
    const card = document.querySelector('[data-composer-seat] [data-composer-card]')
      || document.querySelector('[data-composer-card]')
    if (!card) return { anchor: null, hero: false }
    const seat = card.closest('[data-composer-seat]') || document.querySelector('[data-composer-seat]')
    const hero = isHeroNow()
    let anchor = card
    if (hero && cfg.heroShowcase && seat) {
      const trayRow = seat.querySelector('[data-fl-hero-tray="1"]')
        || seat.querySelector('[data-slot="conversation.hero.agentPreset"]')?.parentElement
      if (trayRow && trayRow.querySelector('button[aria-haspopup="menu"]')) {
        anchor = trayRow
      }
    }
    return { anchor, hero }
  }

  function bindObservers(nextAnchor) {
    if (!bodyMo) {
      bodyMo = new MutationObserver(scheduleSync)
      bodyMo.observe(document.body, { childList: true, subtree: false })
    }

    const nextConv = document.querySelector('[data-conversation-content][data-conversation-variant="main"]')
    const nextConvParent = nextConv?.parentElement || null
    if (nextConvParent && nextConvParent !== convParentEl) {
      if (convParentMo) { convParentMo.disconnect(); convParentMo = null }
      convParentEl = nextConvParent
      convParentMo = new MutationObserver(() => {
        scheduleSync()
        if (settleTimer) window.clearTimeout(settleTimer)
        settleTimer = window.setTimeout(() => { settleTimer = 0; scheduleSync() }, 200)
      })
      convParentMo.observe(convParentEl, { childList: true, subtree: false })
    }

    const nextPhase = document.querySelector('[data-phase="hero"], [data-phase="active"]')
    const nextPhaseParent = nextPhase?.parentElement || null
    if (nextPhaseParent && nextPhaseParent !== phaseParentEl) {
      if (phaseParentMo) { phaseParentMo.disconnect(); phaseParentMo = null }
      phaseParentEl = nextPhaseParent
      phaseParentMo = new MutationObserver(() => {
        scheduleSync()
        if (settleTimer) window.clearTimeout(settleTimer)
        settleTimer = window.setTimeout(() => { settleTimer = 0; scheduleSync() }, 180)
      })
      phaseParentMo.observe(phaseParentEl, { childList: true, subtree: false })
    }

    if (nextPhase !== phaseEl) {
      if (phaseMo) { phaseMo.disconnect(); phaseMo = null }
      if (heroMo) { heroMo.disconnect(); heroMo = null }
      phaseEl = nextPhase
      if (phaseEl) {
        phaseMo = new MutationObserver(() => {
          scheduleSync()
          if (settleTimer) window.clearTimeout(settleTimer)
          settleTimer = window.setTimeout(() => { settleTimer = 0; scheduleSync() }, 200)
        })
        phaseMo.observe(phaseEl, { attributes: true, attributeFilter: ['data-phase'], childList: true, subtree: false })
      }
    }

    // While on static Hero welcome view (and companion is enabled on Hero), observe subtree so late-mounted trayRow is welded immediately;
    // disconnect immediately in Active Chat or Hero-hidden mode so scrolling & streaming incur ZERO mutation overhead!
    const onHero = Boolean(phaseEl && phaseEl.isConnected && phaseEl.getAttribute('data-phase') === 'hero')
    const wantHeroSubtree = onHero && resolveCompanionMode(store.getSettings()) === 'all'
    if (wantHeroSubtree && !heroMo && phaseEl) {
      heroMo = new MutationObserver(scheduleSync)
      heroMo.observe(phaseEl, { childList: true, subtree: true })
    } else if (!wantHeroSubtree && heroMo) {
      heroMo.disconnect()
      heroMo = null
    }

    if (nextAnchor !== anchorEl) {
      if (patrolAnim) stopPatrol()
      anchorEl = nextAnchor
      lastX = -9999
      if (ro) { ro.disconnect(); ro = null }
      if (anchorEl && typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(scheduleSync)
        ro.observe(anchorEl)
      }
    }

    if (anchorEl && phaseEl && bootMo) {
      bootMo.disconnect()
      bootMo = null
    } else if ((!anchorEl || !anchorEl.isConnected || !phaseEl || !phaseEl.isConnected) && !bootMo) {
      const rootNode = document.getElementById('root') || document.body
      bootMo = new MutationObserver(scheduleSync)
      bootMo.observe(rootNode, { childList: true, subtree: true })
    }
  }

  function resolveCompanionMode(cfg) {
    if (!cfg || !cfg.enabled) return 'off'
    if (cfg.companionMode === 'off' || cfg.companionMode === 'chat' || cfg.companionMode === 'all') {
      return cfg.companionMode
    }
    return cfg.showCompanion ? 'chat' : 'off'
  }

  function isCompanionAllowed(cfg, hero) {
    const mode = resolveCompanionMode(cfg)
    if (mode === 'off') return false
    if (mode === 'chat' && hero) return false
    return true
  }

  function syncNow() {
    syncRaf = 0
    const cfg = store.getSettings()
    const mode = resolveCompanionMode(cfg)
    if (mode === 'off') {
      unmountCompanion()
      return
    }
    const { anchor, hero } = resolveAnchor(cfg)
    bindObservers(anchor)

    if ((hero && mode === 'chat') || !anchor || !anchor.isConnected) {
      setVisible(false)
      stopPatrol()
      if (el.isConnected) el.remove()
      return
    }

    // Physically weld companion inside active composer/tray container so vertical & horizontal alignment NEVER drifts!
    if (el.parentElement !== anchor) {
      if (patrolAnim) stopPatrol()
      anchor.appendChild(el)
      lastX = -9999
    }

    const zenHidden = document.documentElement.getAttribute('data-flandre-hero-zen') === '1' && hero
    if (document.hidden || zenHidden || isModalOpenFast()) {
      setVisible(false)
      stopPatrol()
      return
    }

    const width = anchor.clientWidth || Math.round(anchor.getBoundingClientRect().width)
    if (width < 160) {
      setVisible(false)
      return
    }
    cachedWidth = width

    const minPos = hero ? 0.50 : 0.05
    const maxPos = hero ? 0.94 : 0.92
    if (lastHero !== hero) {
      lastHero = hero
      posFraction = Math.max(minPos, Math.min(maxPos, hero ? 0.88 : posFraction))
    }

    if (patrolAnim) {
      if (Math.abs(width - patrolLastWidth) >= 2) {
        posFraction = currentPatrolPos()
        startPatrolLeg()
      }
    } else {
      applyTransformForWidth(width)
    }
    setVisible(true)
    updatePatrolLoop()
  }

  function scheduleSync() {
    if (companionDisposed || syncRaf) return
    syncRaf = window.requestAnimationFrame(syncNow)
  }

  function currentPatrolPos() {
    if (patrolAnim && patrolLegMs > 0) {
      const now = typeof performance !== 'undefined' ? performance.now() : patrolLegStart
      const t = Math.max(0, Math.min(1, (now - patrolLegStart) / patrolLegMs))
      return patrolLegFrom + (patrolLegTo - patrolLegFrom) * t
    }
    return posFraction
  }

  function stopPatrol() {
    if (patrolAnim) {
      posFraction = currentPatrolPos()
      const anim = patrolAnim
      patrolAnim = null
      patrolLegMs = 0
      anim.onfinish = null
      try { anim.cancel() } catch {}
      if (cachedWidth >= 160) {
        lastX = -9999
        applyTransformForWidth(cachedWidth)
      }
    }
    if (!idleTimer && state === 'run') {
      setState('idle')
    }
  }

  function startPatrolLeg() {
    const cfg = store.getSettings()
    const hero = isHeroNow()
    if (!isCompanionAllowed(cfg, hero) || document.hidden || prefersReducedMotion() || !isAiRunning() || !visible || cachedWidth < 160 || !el.isConnected) {
      stopPatrol()
      return
    }
    if (typeof el.animate !== 'function') return

    const minPos = hero ? 0.50 : 0.05
    const maxPos = hero ? 0.94 : 0.92
    posFraction = Math.max(minPos, Math.min(maxPos, posFraction))
    let targetPos = patrolDir > 0 ? maxPos : minPos
    if (Math.abs(targetPos - posFraction) < 0.04) {
      patrolDir = -patrolDir
      targetPos = patrolDir > 0 ? maxPos : minPos
    }

    const padX = 24
    const travel = Math.max(0, cachedWidth - padX * 2 - 38)
    const xFrom = Math.round(padX + travel * posFraction)
    const xTo = Math.round(padX + travel * targetPos)
    const legMs = Math.max(360, Math.round((Math.abs(targetPos - posFraction) / 0.24) * 1000))

    if (patrolAnim) {
      patrolAnim.onfinish = null
      try { patrolAnim.cancel() } catch {}
      patrolAnim = null
    }

    setState('run', patrolDir > 0 ? 'right' : 'left')
    patrolLegFrom = posFraction
    patrolLegTo = targetPos
    patrolLegStart = typeof performance !== 'undefined' ? performance.now() : 0
    patrolLegMs = legMs
    patrolLastWidth = cachedWidth

    // Pure GPU compositor WAAPI leg animation relative to welded anchor (y is ALWAYS locked by CSS top: -33px!)
    const anim = el.animate(
      [
        { transform: `translate3d(${xFrom}px, 0, 0)` },
        { transform: `translate3d(${xTo}px, 0, 0)` },
      ],
      { duration: legMs, easing: 'linear', fill: 'forwards' },
    )
    patrolAnim = anim
    anim.onfinish = () => {
      if (patrolAnim !== anim) return
      patrolAnim = null
      patrolLegMs = 0
      posFraction = targetPos
      patrolDir = -patrolDir
      if (cachedWidth >= 160) {
        lastX = -9999
        applyTransformForWidth(cachedWidth)
      }
      try { anim.cancel() } catch {}
      updatePatrolLoop()
    }
  }

  function updatePatrolLoop() {
    const cfg = store.getSettings()
    const shouldPatrol = Boolean(
      isCompanionAllowed(cfg, isHeroNow())
      && !document.hidden
      && !prefersReducedMotion()
      && visible
      && cachedWidth >= 160
      && el.isConnected
      && isAiRunning(),
    )
    if (shouldPatrol && !patrolAnim) {
      startPatrolLeg()
    } else if (!shouldPatrol && patrolAnim) {
      stopPatrol()
    }
  }

  function scheduleIdle(ms = 680) {
    if (idleTimer) window.clearTimeout(idleTimer)
    idleTimer = window.setTimeout(() => {
      idleTimer = 0
      if (!isAiRunning()) setState('idle')
    }, ms)
  }

  function onKeyDown(ev) {
    const cfg = store.getSettings()
    const hero = isHeroNow()
    if (!isCompanionAllowed(cfg, hero) || prefersReducedMotion()) return
    const target = ev.target
    if (!(target instanceof Element)) return
    if (!target.closest('[data-composer-seat]')) return

    const minPos = hero ? 0.50 : 0.05
    const maxPos = hero ? 0.94 : 0.92

    if (ev.key === 'Backspace' || ev.key === 'Delete') {
      posFraction = Math.max(minPos, posFraction - 0.035)
      setState('run', 'left')
      scheduleIdle(620)
      scheduleSync()
    } else if (ev.key.length === 1 || ev.key === 'Enter' || ev.key === ' ') {
      posFraction = Math.min(maxPos, posFraction + 0.03)
      setState('run', 'right')
      scheduleIdle(680)
      scheduleSync()
    }
  }

  function stopCardMouseHijack(ev) {
    ev.stopPropagation()
  }

  function onCompanionClick(ev) {
    ev.stopPropagation()
    el.setAttribute('data-hop', '1')
    if (hopTimer) window.clearTimeout(hopTimer)
    hopTimer = window.setTimeout(() => {
      el.removeAttribute('data-hop')
      hopTimer = 0
    }, 380)
  }

  const unsubStore = store.subscribe((cfg) => {
    if (resolveCompanionMode(cfg) === 'off') {
      if (syncRaf) { window.cancelAnimationFrame(syncRaf); syncRaf = 0 }
      unmountCompanion()
    } else {
      scheduleSync()
    }
  })
  const unsubRun = store.subscribeRunning(() => {
    const cfg = store.getSettings()
    if (resolveCompanionMode(cfg) === 'off') return
    scheduleSync()
    updatePatrolLoop()
  })

  function onVisibility() {
    const cfg = store.getSettings()
    if (resolveCompanionMode(cfg) === 'off') return
    if (document.hidden) stopPatrol()
    else scheduleSync()
  }

  function onSidebarClick(ev) {
    if (companionDisposed) return
    const cfg = store.getSettings()
    if (resolveCompanionMode(cfg) === 'off') return
    if (ev.target instanceof Element && ev.target.closest('[data-slot="sidebar"], [role="dialog"], [aria-modal="true"]')) {
      scheduleSync()
      if (clickSyncTimer) window.clearTimeout(clickSyncTimer)
      clickSyncTimer = window.setTimeout(() => {
        clickSyncTimer = 0
        if (!companionDisposed) scheduleSync()
      }, 220)
    }
  }

  function onWindowResize() {
    const cfg = store.getSettings()
    if (resolveCompanionMode(cfg) === 'off') return
    scheduleSync()
  }

  el.addEventListener('click', onCompanionClick)
  el.addEventListener('mousedown', stopCardMouseHijack)
  el.addEventListener('pointerdown', stopCardMouseHijack)
  document.addEventListener('keydown', onKeyDown, true)
  document.addEventListener('visibilitychange', onVisibility)
  document.addEventListener('click', onSidebarClick, { passive: true, capture: true })
  window.addEventListener('resize', onWindowResize, { passive: true })

  if (resolveCompanionMode(store.getSettings()) !== 'off') {
    scheduleSync()
  }

  return () => {
    companionDisposed = true
    if (syncRaf) { window.cancelAnimationFrame(syncRaf); syncRaf = 0 }
    unsubStore()
    unsubRun()
    unmountCompanion()
    el.removeEventListener('click', onCompanionClick)
    el.removeEventListener('mousedown', stopCardMouseHijack)
    el.removeEventListener('pointerdown', stopCardMouseHijack)
    document.removeEventListener('keydown', onKeyDown, true)
    document.removeEventListener('visibilitychange', onVisibility)
    document.removeEventListener('click', onSidebarClick, true)
    window.removeEventListener('resize', onWindowResize)
  }
}

/* ── 5. O(1) Structural Style Anchors (Eliminates 109 expensive :has() CSS selectors; ZERO chat-flow observation!) ── */
const ANCHOR_ATTRS = [
  'data-fl-app-frame',
  'data-fl-sidebar-col',
  'data-fl-workspaces-wrap',
  'data-fl-nav-item',
  'data-fl-nav-active',
  'data-fl-tabs-tail',
  'data-fl-hero-mark-wrap',
  'data-fl-hero-title',
  'data-fl-hero-badge',
  'data-fl-hero-brand-row',
  'data-fl-hero-stage',
  'data-fl-hero-tray',
  'data-fl-hero-cradle',
  'data-fl-cradle-hot',
  'data-fl-dock-active',
  'data-fl-dock-open',
  'data-fl-dock-slot',
  'data-fl-dock-pill',
  'data-fl-turn-done',
  'data-fl-settings-head',
  'data-fl-settings-action',
  'data-fl-settings-view',
  'data-fl-settings-card',
]

export function installStyleAnchors(store) {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return { dispose() {}, syncTurnProcess() {} }
  }

  const taggedByAttr = new Map()
  for (const attr of ANCHOR_ATTRS) taggedByAttr.set(attr, new Set())

  function setAnchor(el, attr) {
    if (!el || !el.isConnected) return
    const set = taggedByAttr.get(attr)
    if (!el.hasAttribute(attr)) el.setAttribute(attr, '1')
    set.add(el)
  }

  function syncAnchorSet(attr, desiredEls) {
    const set = taggedByAttr.get(attr)
    const desired = desiredEls instanceof Set ? desiredEls : new Set(desiredEls)
    for (const prev of set) {
      if (!desired.has(prev)) {
        if (prev.isConnected) prev.removeAttribute(attr)
        set.delete(prev)
      }
    }
    for (const el of desired) {
      if (el && el.isConnected) {
        if (!el.hasAttribute(attr)) el.setAttribute(attr, '1')
        set.add(el)
      }
    }
  }

  function clearAllAnchors() {
    for (const [attr, set] of taggedByAttr) {
      for (const el of set) {
        if (el.isConnected) el.removeAttribute(attr)
      }
      set.clear()
    }
  }

  let navEl = null
  let navMo = null
  let phaseEl = null
  let phaseMo = null
  let phaseParentEl = null
  let phaseParentMo = null
  let heroMo = null
  let headerEl = null
  let headerMo = null
  let dockEl = null
  let dockMo = null
  let dockRaf = 0
  let settingsEl = null
  let settingsMo = null
  let bodyMo = null
  let bootMo = null
  let hotCardEl = null
  let hotStageEl = null
  let syncRaf = 0
  let anchorsDisposed = false
  const pendingTimers = new Set()

  function scheduleLater(ms) {
    if (anchorsDisposed) return
    const id = window.setTimeout(() => {
      pendingTimers.delete(id)
      if (!anchorsDisposed) scheduleSync()
    }, ms)
    pendingTimers.add(id)
  }

  function clearPendingTimers() {
    for (const id of pendingTimers) {
      window.clearTimeout(id)
    }
    pendingTimers.clear()
  }

  function detachCardHover() {
    if (hotCardEl) {
      hotCardEl.removeEventListener('pointerenter', onCardEnter)
      hotCardEl.removeEventListener('pointerleave', onCardLeave)
      hotCardEl = null
    }
    if (hotStageEl) {
      if (hotStageEl.isConnected) hotStageEl.removeAttribute('data-fl-cradle-hot')
      taggedByAttr.get('data-fl-cradle-hot').delete(hotStageEl)
      hotStageEl = null
    }
  }

  function onCardEnter() {
    if (hotStageEl && hotStageEl.isConnected) setAnchor(hotStageEl, 'data-fl-cradle-hot')
  }
  function onCardLeave() {
    if (hotStageEl && hotStageEl.isConnected) {
      hotStageEl.removeAttribute('data-fl-cradle-hot')
      taggedByAttr.get('data-fl-cradle-hot').delete(hotStageEl)
    }
  }

  function syncShellAndSidebar() {
    // 1. App frame, sidebar wrapper column & workspaces divider wrap
    const appFrame = document.querySelector('[data-slot="root"] > div')
    syncAnchorSet('data-fl-app-frame', appFrame ? [appFrame] : [])

    const sb = document.querySelector('[data-slot="sidebar"]')
    const sbCol = sb?.parentElement
    syncAnchorSet('data-fl-sidebar-col', sbCol ? [sbCol] : [])

    const ws = document.querySelector('[data-sidebar-scrollport] > div > [data-slot="sidebar.workspaces"]')
    syncAnchorSet('data-fl-workspaces-wrap', ws?.parentElement ? [ws.parentElement] : [])

    // 2. Sidebar nav items (6-8 rows)
    const nextNav = document.querySelector('[data-slot="sidebar"] nav')
    if (nextNav !== navEl) {
      if (navMo) { navMo.disconnect(); navMo = null }
      navEl = nextNav
      if (navEl) {
        navMo = new MutationObserver(syncSidebarNav)
        navMo.observe(navEl, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-current'] })
      }
    }
    syncSidebarNav()
  }

  function syncSidebarNav() {
    if (!store.getSettings().enabled) return
    if (!navEl || !navEl.isConnected) {
      syncAnchorSet('data-fl-nav-item', [])
      syncAnchorSet('data-fl-nav-active', [])
      return
    }
    const items = []
    const actives = []
    for (let i = 0; i < navEl.children.length; i++) {
      const child = navEl.children[i]
      if (child.querySelector('button')) {
        items.push(child)
        if (child.querySelector('button[aria-current="page"]')) actives.push(child)
      }
    }
    syncAnchorSet('data-fl-nav-item', items)
    syncAnchorSet('data-fl-nav-active', actives)
  }

  function syncTabsTail() {
    const tabs = document.querySelector('[data-conversation-tabs]')
    const tail = tabs?.parentElement?.lastElementChild
    syncAnchorSet('data-fl-tabs-tail', tail ? [tail] : [])
  }

  function syncHeroStage() {
    const hero = document.querySelector('[data-phase="hero"]')
    if (!hero) {
      detachCardHover()
      syncAnchorSet('data-fl-hero-mark-wrap', [])
      syncAnchorSet('data-fl-hero-title', [])
      syncAnchorSet('data-fl-hero-badge', [])
      syncAnchorSet('data-fl-hero-brand-row', [])
      syncAnchorSet('data-fl-hero-stage', [])
      syncAnchorSet('data-fl-hero-tray', [])
      syncAnchorSet('data-fl-hero-cradle', [])
      return
    }

    // Hero brand mark wrapper span whose next sibling holds the headline & badge spans
    const markSlot = hero.querySelector('[data-slot="conversation.hero.brand.mark"]')
    let markWrap = null
    let cur = markSlot
    while (cur && cur !== hero) {
      if (cur.tagName === 'SPAN' && cur.nextElementSibling && cur.nextElementSibling.tagName === 'SPAN') {
        markWrap = cur
        break
      }
      cur = cur.parentElement
    }
    syncAnchorSet('data-fl-hero-mark-wrap', markWrap ? [markWrap] : [])
    const textWrap = markWrap?.nextElementSibling
    const heroTitle = textWrap?.children?.[0] && textWrap.children[0].tagName === 'SPAN' ? textWrap.children[0] : null
    const heroBadge = textWrap?.children?.[1] && textWrap.children[1].tagName === 'SPAN' ? textWrap.children[1] : null
    syncAnchorSet('data-fl-hero-title', heroTitle ? [heroTitle] : [])
    syncAnchorSet('data-fl-hero-badge', heroBadge ? [heroBadge] : [])

    const seat = hero.querySelector('[data-composer-seat]')
    const card = seat?.querySelector('[data-composer-card]')
    const cradle = card?.parentElement && card.parentElement.tagName === 'DIV' ? card.parentElement : null
    syncAnchorSet('data-fl-hero-cradle', cradle ? [cradle] : [])

    const preset = seat?.querySelector('[data-slot="conversation.hero.agentPreset"]')
    let tray = null
    cur = preset?.parentElement
    while (cur && cur !== seat) {
      if (cur.tagName === 'DIV') {
        let hasDirectMenuBtn = false
        for (let i = 0; i < cur.children.length; i++) {
          const ch = cur.children[i]
          if (ch.tagName === 'BUTTON' && ch.getAttribute('aria-haspopup') === 'menu') {
            hasDirectMenuBtn = true
            break
          }
        }
        if (hasDirectMenuBtn) {
          tray = cur
          break
        }
      }
      cur = cur.parentElement
    }
    syncAnchorSet('data-fl-hero-tray', tray ? [tray] : [])

    let stage = null
    if (tray && cradle && tray.parentElement && tray.parentElement.contains(card)) {
      stage = tray.parentElement
    }
    syncAnchorSet('data-fl-hero-stage', stage ? [stage] : [])

    let brandRow = null
    if (stage && markSlot) {
      for (let i = 0; i < stage.children.length; i++) {
        const ch = stage.children[i]
        if (ch.tagName === 'DIV' && ch.contains(markSlot)) {
          brandRow = ch
          break
        }
      }
    }
    syncAnchorSet('data-fl-hero-brand-row', brandRow ? [brandRow] : [])

    if (card !== hotCardEl || stage !== hotStageEl) {
      detachCardHover()
      if (card && stage) {
        hotCardEl = card
        hotStageEl = stage
        hotCardEl.addEventListener('pointerenter', onCardEnter, { passive: true })
        hotCardEl.addEventListener('pointerleave', onCardLeave, { passive: true })
      }
    }
  }

  function scheduleDockInner() {
    if (dockRaf || !store.getSettings().enabled) return
    dockRaf = window.requestAnimationFrame(() => {
      dockRaf = 0
      syncDockInner()
    })
  }

  function syncDock() {
    if (!store.getSettings().enabled) return
    const nextDock = document.querySelector('[data-phase="active"] [data-composer-dock]')
    if (nextDock !== dockEl) {
      if (dockMo) { dockMo.disconnect(); dockMo = null }
      if (dockRaf) { window.cancelAnimationFrame(dockRaf); dockRaf = 0 }
      dockEl = nextDock
      if (dockEl) {
        dockMo = new MutationObserver((mutations) => {
          for (let i = 0; i < mutations.length; i++) {
            const m = mutations[i]
            if (m.type === 'attributes') { scheduleDockInner(); return }
            for (let j = 0; j < m.addedNodes.length; j++) {
              if (m.addedNodes[j].nodeType === 1) { scheduleDockInner(); return }
            }
            for (let j = 0; j < m.removedNodes.length; j++) {
              if (m.removedNodes[j].nodeType === 1) { scheduleDockInner(); return }
            }
          }
        })
        dockMo.observe(dockEl, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-expanded'] })
      }
    }
    syncDockInner()
  }

  function syncDockInner() {
    if (!store.getSettings().enabled) return
    if (!dockEl || !dockEl.isConnected) {
      syncAnchorSet('data-fl-dock-active', [])
      syncAnchorSet('data-fl-dock-open', [])
      syncAnchorSet('data-fl-dock-slot', [])
      syncAnchorSet('data-fl-dock-pill', [])
      return
    }
    const hasContent = Boolean(dockEl.querySelector('[data-composer-stat], button'))
    syncAnchorSet('data-fl-dock-active', hasContent ? [dockEl] : [])
    const hasExpanded = Boolean(dockEl.querySelector('[aria-expanded="true"]'))
    syncAnchorSet('data-fl-dock-open', hasExpanded ? [dockEl] : [])

    const slots = []
    for (let i = 0; i < dockEl.children.length; i++) {
      const ch = dockEl.children[i]
      if (ch.tagName === 'SPAN' && !ch.hasAttribute('data-composer-stat') && ch.querySelector('button')) {
        slots.push(ch)
      }
    }
    syncAnchorSet('data-fl-dock-slot', slots)

    const pills = []
    const statSpans = dockEl.querySelectorAll('[data-composer-stat] span')
    for (let i = 0; i < statSpans.length; i++) {
      const sp = statSpans[i]
      for (let j = 0; j < sp.children.length; j++) {
        if (sp.children[j].tagName.toLowerCase() === 'svg') {
          pills.push(sp)
          break
        }
      }
    }
    syncAnchorSet('data-fl-dock-pill', pills)
  }

  function syncTurnProcess() {
    if (!store.getSettings().enabled) return
    const active = document.querySelector('[data-phase="active"]')
    if (!active) {
      syncAnchorSet('data-fl-turn-done', [])
      return
    }
    const btns = active.querySelectorAll('button[data-turn-process]')
    const rows = []
    for (let i = 0; i < btns.length; i++) {
      const row = btns[i].closest('[data-chat-flow-kind="turn-process"]')
      if (row) rows.push(row)
    }
    syncAnchorSet('data-fl-turn-done', rows)
  }

  function syncSettingsModal() {
    if (!store.getSettings().enabled) return
    const nextModal = document.querySelector('[data-shortcut-modal="settings"]')
    if (nextModal !== settingsEl) {
      if (settingsMo) { settingsMo.disconnect(); settingsMo = null }
      settingsEl = nextModal
      if (settingsEl) {
        settingsMo = new MutationObserver(syncSettingsInner)
        settingsMo.observe(settingsEl, { childList: true, subtree: true })
      }
    }
    syncSettingsInner()
  }

  function syncSettingsInner() {
    if (!store.getSettings().enabled) return
    if (!settingsEl || !settingsEl.isConnected) {
      syncAnchorSet('data-fl-settings-head', [])
      syncAnchorSet('data-fl-settings-action', [])
      syncAnchorSet('data-fl-settings-view', [])
      syncAnchorSet('data-fl-settings-card', [])
      return
    }
    const heads = []
    const actions = []
    const views = []
    for (let i = 0; i < settingsEl.children.length; i++) {
      const ch = settingsEl.children[i]
      if (ch.tagName !== 'DIV') continue
      if (ch.querySelector('[data-slot="settings.header"]')) heads.push(ch)
      if (ch.querySelector('[data-slot="settings.action"]')) actions.push(ch)
      if (ch.querySelector('[data-slot-factory="settings.section.view"]')) views.push(ch)
    }
    syncAnchorSet('data-fl-settings-head', heads)
    syncAnchorSet('data-fl-settings-action', actions)
    syncAnchorSet('data-fl-settings-view', views)

    const cards = []
    const groups = settingsEl.querySelectorAll('[data-slot-factory="settings.section.view"] section > div > [data-slot="settings.general.group"]')
    for (let i = 0; i < groups.length; i++) {
      if (groups[i].parentElement) cards.push(groups[i].parentElement)
    }
    syncAnchorSet('data-fl-settings-card', cards)
  }

  function bindPhaseObserver() {
    const nextPhase = document.querySelector('[data-phase="hero"], [data-phase="active"]')
    const nextParent = nextPhase?.parentElement || null
    if (nextParent && nextParent !== phaseParentEl) {
      if (phaseParentMo) { phaseParentMo.disconnect(); phaseParentMo = null }
      phaseParentEl = nextParent
      // Watch ONLY direct children (subtree: false -> 0 cost during scroll/stream!) so React session/workspace remounts of [data-phase] re-tag instantaneously!
      phaseParentMo = new MutationObserver(() => {
        scheduleSync()
        scheduleLater(120)
      })
      phaseParentMo.observe(phaseParentEl, { childList: true, subtree: false })
    }
    if (nextPhase !== phaseEl) {
      if (phaseMo) { phaseMo.disconnect(); phaseMo = null }
      if (heroMo) { heroMo.disconnect(); heroMo = null }
      phaseEl = nextPhase
      if (phaseEl) {
        phaseMo = new MutationObserver(() => {
          scheduleSync()
          scheduleLater(180)
        })
        phaseMo.observe(phaseEl, { attributes: true, attributeFilter: ['data-phase'], childList: true, subtree: false })
      }
    }
    // While on Hero (small static welcome DOM, zero chat stream), watch subtree so workspace/mode remounts stay 100% tagged.
    // The instant phase leaves Hero -> disconnect heroMo completely (ZERO observation during Active Chat scroll/stream!).
    const isHero = Boolean(phaseEl && phaseEl.getAttribute('data-phase') === 'hero')
    if (isHero && !heroMo && phaseEl) {
      heroMo = new MutationObserver(scheduleSync)
      heroMo.observe(phaseEl, { childList: true, subtree: true })
    } else if (!isHero && heroMo) {
      heroMo.disconnect()
      heroMo = null
    }

    // Watch tiny conversation header slot (never mutates on scroll/stream) so [data-fl-tabs-tail] stays synced across sessions
    const nextHeader = phaseEl?.querySelector(':scope > [data-slot="conversation.header"]') || null
    if (nextHeader !== headerEl) {
      if (headerMo) { headerMo.disconnect(); headerMo = null }
      headerEl = nextHeader
      if (headerEl) {
        headerMo = new MutationObserver(syncTabsTail)
        headerMo.observe(headerEl, { childList: true, subtree: true })
      }
    }
  }

  function syncAllNow() {
    syncRaf = 0
    if (anchorsDisposed || !store.getSettings().enabled) {
      teardownActive()
      return
    }
    bindPhaseObserver()
    syncShellAndSidebar()
    syncTabsTail()
    syncHeroStage()
    syncDock()
    syncTurnProcess()
    syncSettingsModal()

    const hasCore = Boolean(document.querySelector('[data-slot="sidebar"] nav') && phaseEl && document.querySelector('[data-composer-card]'))
    if (hasCore && bootMo) {
      bootMo.disconnect()
      bootMo = null
    } else if (!hasCore && !bootMo) {
      const rootNode = document.getElementById('root') || document.body
      bootMo = new MutationObserver(scheduleSync)
      bootMo.observe(rootNode, { childList: true, subtree: true })
    }
  }

  function scheduleSync() {
    if (anchorsDisposed || syncRaf || !store.getSettings().enabled) return
    syncRaf = window.requestAnimationFrame(syncAllNow)
  }

  function teardownActive() {
    clearPendingTimers()
    if (syncRaf) { window.cancelAnimationFrame(syncRaf); syncRaf = 0 }
    if (dockRaf) { window.cancelAnimationFrame(dockRaf); dockRaf = 0 }
    detachCardHover()
    if (navMo) { navMo.disconnect(); navMo = null }
    if (phaseMo) { phaseMo.disconnect(); phaseMo = null }
    if (phaseParentMo) { phaseParentMo.disconnect(); phaseParentMo = null }
    if (heroMo) { heroMo.disconnect(); heroMo = null }
    if (headerMo) { headerMo.disconnect(); headerMo = null }
    if (dockMo) { dockMo.disconnect(); dockMo = null }
    if (settingsMo) { settingsMo.disconnect(); settingsMo = null }
    if (bodyMo) { bodyMo.disconnect(); bodyMo = null }
    if (bootMo) { bootMo.disconnect(); bootMo = null }
    navEl = null
    phaseEl = null
    phaseParentEl = null
    headerEl = null
    dockEl = null
    settingsEl = null
    clearAllAnchors()
  }

  function onSidebarClick(ev) {
    if (anchorsDisposed || !store.getSettings().enabled) return
    if (ev.target instanceof Element && ev.target.closest('[data-slot="sidebar"]')) {
      scheduleLater(220)
    }
  }

  function startActive() {
    if (!bodyMo) {
      bodyMo = new MutationObserver(syncSettingsModal)
      bodyMo.observe(document.body, { childList: true, subtree: false })
    }
    document.addEventListener('click', onSidebarClick, { passive: true, capture: true })
    scheduleSync()
  }

  const unsubStore = store.subscribe((cfg) => {
    if (!cfg.enabled) {
      document.removeEventListener('click', onSidebarClick, true)
      teardownActive()
    } else {
      startActive()
    }
  })

  if (store.getSettings().enabled) {
    startActive()
  }

  return {
    syncTurnProcess() {
      if (!anchorsDisposed) syncTurnProcess()
    },
    dispose() {
      anchorsDisposed = true
      clearPendingTimers()
      unsubStore()
      document.removeEventListener('click', onSidebarClick, true)
      teardownActive()
    },
  }
}

/* ── 6. Interactive 3-second Boot Loading Screen Preview (Single Source of Truth from boot-shared.js) ── */
let activeBootPreviewDispose = null

export function disposeBootSplashPreview() {
  if (activeBootPreviewDispose) {
    activeBootPreviewDispose()
    activeBootPreviewDispose = null
  }
}

export function previewBootSplash(isDark, lineartUrl, bokehUrl) {
  if (typeof document === 'undefined' || !document.body) return
  disposeBootSplashPreview()

  const styleNode = document.createElement('style')
  styleNode.setAttribute('data-fl-boot-preview-style', '1')
  styleNode.textContent = buildBootCss('fl-boot-preview', true)
  document.head.appendChild(styleNode)

  const el = document.createElement('div')
  el.id = 'fl-boot-preview'
  el.setAttribute('data-theme', isDark ? 'dark' : 'light')
  el.innerHTML = buildBootMarkup('flBp', '<div class="fl-boot-tip">预览模式 · 点击任意处或按 Esc 立即关闭</div>')
  document.body.appendChild(el)

  // Single-request decoded mask binding (crossOrigin='anonymous' matches CSS mask-image MemoryCache key)
  function loadMaskOnce(url, cssVar, attrName) {
    if (!url) return
    const img = new Image()
    img.crossOrigin = 'anonymous'
    let applied = false
    const applyMask = () => {
      if (applied || !el.isConnected) return
      applied = true
      el.style.setProperty(cssVar, `url(${JSON.stringify(url)})`)
      el.setAttribute(attrName, '1')
    }
    img.onload = () => {
      if (typeof img.decode === 'function') img.decode().then(applyMask, applyMask)
      else applyMask()
    }
    img.onerror = applyMask
    img.src = url
    if (img.complete && img.naturalWidth > 0) applyMask()
  }
  loadMaskOnce(bokehUrl, '--fl-boot-bokeh-mask', 'data-bokeh-ready')
  loadMaskOnce(lineartUrl, '--fl-boot-mask', 'data-art-ready')

  const fillEl = el.querySelector('.fl-boot-fill')
  const pctEl = el.querySelector('.fl-boot-pct')
  const hintEl = el.querySelector('.fl-boot-hint')
  const arcEl = el.querySelector('.fl-boot-arc-prog')
  const ARC_CIRC = 219.91

  let rafId = 0
  let exitTimer = 0
  let holdTimer = 0
  let closed = false

  const closeImmediate = () => {
    if (closed) return
    closed = true
    if (rafId) window.cancelAnimationFrame(rafId)
    if (holdTimer) window.clearTimeout(holdTimer)
    if (exitTimer) window.clearTimeout(exitTimer)
    document.removeEventListener('keydown', onKey, true)
    el.removeEventListener('click', beginClose)
    el.remove()
    styleNode.remove()
    if (activeBootPreviewDispose === closeImmediate) activeBootPreviewDispose = null
  }

  const beginClose = () => {
    if (closed) return
    if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0 }
    if (holdTimer) { window.clearTimeout(holdTimer); holdTimer = 0 }
    el.setAttribute('data-exiting', '1')
    exitTimer = window.setTimeout(closeImmediate, 480)
  }

  const onKey = (ev) => {
    if (ev.key === 'Escape') {
      ev.preventDefault()
      ev.stopPropagation()
      beginClose()
    }
  }

  activeBootPreviewDispose = closeImmediate
  document.addEventListener('keydown', onKey, true)
  el.addEventListener('click', beginClose)

  const startTs = performance.now()
  const DURATION = 2400
  const tick = (now) => {
    if (closed) return
    const t = Math.max(0, Math.min(1, (now - startTs) / DURATION))
    const eased = 1 - Math.pow(1 - t, 2.2)
    const pct = Math.min(100, Math.round(eased * 100))
    if (fillEl) fillEl.style.setProperty('--fl-p', eased.toFixed(4))
    if (arcEl) arcEl.style.strokeDashoffset = (ARC_CIRC * (1 - eased)).toFixed(2)
    if (pctEl) pctEl.textContent = `${pct}%`
    if (hintEl) {
      const nextHint = pct < 16 ? '唤醒红魔馆…' : pct < 96 ? '载入插件中…' : '红魔馆已就绪'
      if (hintEl.textContent !== nextHint) hintEl.textContent = nextHint
    }
    if (t < 1) {
      rafId = window.requestAnimationFrame(tick)
    } else {
      el.setAttribute('data-done', '1')
      holdTimer = window.setTimeout(beginClose, 380)
    }
  }

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      if (!closed) {
        el.setAttribute('data-entered', '1')
        rafId = window.requestAnimationFrame(tick)
      }
    })
  })
}
