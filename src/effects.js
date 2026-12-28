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
  document.body.appendChild(el)
  prismBarEl = el

  const syncVisible = (cfg) => {
    const show = Boolean(cfg.enabled && cfg.showPrismBar)
    el.setAttribute('data-visible', show ? '1' : '0')
    if (!show) {
      el.removeAttribute('data-streaming')
      if (prismSweepAnim) {
        try { prismSweepAnim.cancel() } catch {}
        prismSweepAnim = null
      }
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
    el.remove()
    if (prismBarEl === el) prismBarEl = null
  }
}

export function triggerPrismSweep() {
  if (typeof document === 'undefined' || prefersReducedMotion() || document.hidden) return
  if (!prismBarEl || !prismBarEl.isConnected || prismBarEl.getAttribute('data-visible') !== '1') return
  // Pure compositor WAAPI sweep on isolated 2px layer — ZERO <html> attr churn, ZERO forced offsetWidth reflow!
  if (prismSweepAnim) {
    try { prismSweepAnim.cancel() } catch {}
    prismSweepAnim = null
  }
  if (typeof prismBarEl.animate === 'function') {
    prismSweepAnim = prismBarEl.animate(
      [
        { transform: 'translate3d(0%, 0, 0)', opacity: 0.92 },
        { transform: 'translate3d(-25%, 0, 0)', opacity: 1, offset: 0.45 },
        { transform: 'translate3d(-50%, 0, 0)', opacity: 0.86 },
      ],
      { duration: 1050, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    )
    prismSweepAnim.onfinish = () => { prismSweepAnim = null }
    prismSweepAnim.oncancel = () => { prismSweepAnim = null }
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
  if (want && !has) prismBarEl.setAttribute('data-streaming', '1')
  else if (!want && has) prismBarEl.removeAttribute('data-streaming')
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

  function bindWhale() {
    const nextWhale = document.querySelector('.dshwv-root')
    if (nextWhale !== whaleEl) {
      if (whaleRo) { whaleRo.disconnect(); whaleRo = null }
      if (whaleEl) whaleEl.removeEventListener('transitionend', scheduleMeasure)
      whaleEl = nextWhale
      if (whaleEl) {
        if (typeof ResizeObserver !== 'undefined') {
          whaleRo = new ResizeObserver(scheduleMeasure)
          whaleRo.observe(whaleEl)
        }
        whaleEl.addEventListener('transitionend', scheduleMeasure)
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
        ro = new ResizeObserver(scheduleMeasure)
        ro.observe(rightbarEl)
      }
      scheduleMeasure()
    }

    if (nextFrame && nextFrame !== frameEl) {
      if (frameMo) { frameMo.disconnect(); frameMo = null }
      frameEl = nextFrame
      frameMo = new MutationObserver(scheduleMeasure)
      // ONLY observe frame-level rightbar collapse/fullscreen attrs (subtree: false -> ZERO streaming callbacks!)
      frameMo.observe(frameEl, {
        attributes: true,
        attributeFilter: ['data-rightbar-collapsed', 'data-rightbar-fullscreen'],
      })
      scheduleMeasure()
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
  const unsubStore = store ? store.subscribe(scheduleMeasure) : null
  function onPointerUp() {
    if (whaleEl && whaleEl.isConnected) scheduleMeasure()
  }
  window.addEventListener('resize', scheduleMeasure, { passive: true })
  window.addEventListener('pointerup', onPointerUp, { passive: true })

  return () => {
    if (pendingRaf) window.cancelAnimationFrame(pendingRaf)
    if (unsubStore) unsubStore()
    if (bootMo) bootMo.disconnect()
    if (bodyMo) bodyMo.disconnect()
    if (frameMo) frameMo.disconnect()
    if (ro) ro.disconnect()
    if (whaleRo) whaleRo.disconnect()
    if (whaleEl) whaleEl.removeEventListener('transitionend', scheduleMeasure)
    window.removeEventListener('resize', scheduleMeasure)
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

  document.addEventListener('pointerdown', onPointerDown, { passive: true })
  return () => {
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

  const el = document.createElement('div')
  el.className = 'fl-companion'
  el.setAttribute('data-state', 'idle')
  el.setAttribute('data-dir', 'right')
  el.setAttribute('data-visible', '0')
  el.title = '芙兰朵露 · 点击互动'
  const sprite = document.createElement('div')
  sprite.className = 'fl-companion-sprite'
  el.appendChild(sprite)
  document.body.appendChild(el)

  let posFraction = 0.88
  let patrolDir = 1
  let state = 'idle'
  let dir = 'right'
  let visible = false
  let lastX = -9999
  let lastY = -9999
  let lastHero = null
  let idleTimer = 0
  let hopTimer = 0
  let syncRaf = 0
  let patrolRaf = 0
  let patrolLastTs = 0
  let settleTimer = 0

  let cardEl = null
  let seatEl = null
  let phaseEl = null
  let convEl = null
  let cachedRect = null
  let rectSyncTs = 0
  let ro = null
  let phaseMo = null
  let bodyMo = null
  let bootMo = null

  function setVisible(next) {
    if (next === visible) return
    visible = next
    el.setAttribute('data-visible', next ? '1' : '0')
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

  function applyTransformFromRect(rect) {
    const padX = 24
    const travel = Math.max(0, rect.width - padX * 2 - 38)
    const x = Math.round(rect.left + padX + travel * posFraction)
    const y = Math.round(rect.top - 33)
    if (x !== lastX || y !== lastY) {
      lastX = x
      lastY = y
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
  }

  function isHeroNow() {
    if (phaseEl && phaseEl.isConnected) {
      return phaseEl.getAttribute('data-phase') === 'hero'
    }
    return document.querySelector('[data-phase="hero"]') !== null
  }

  function bindObservers() {
    const nextCard = document.querySelector('[data-composer-seat] [data-composer-card]')
      || document.querySelector('[data-composer-card]')
    const nextSeat = nextCard?.closest('[data-composer-seat]') || document.querySelector('[data-composer-seat]')
    const nextPhase = document.querySelector('[data-phase]')
    const nextConv = document.querySelector('[data-conversation-content][data-conversation-variant="main"]')

    let changed = false
    if (nextCard !== cardEl) {
      cardEl = nextCard
      changed = true
    }
    if (nextSeat !== seatEl) {
      seatEl = nextSeat
      changed = true
    }
    if (nextConv !== convEl) {
      convEl = nextConv
      changed = true
    }
    if (changed && typeof ResizeObserver !== 'undefined') {
      if (ro) { ro.disconnect(); ro = null }
      if (cardEl || seatEl || convEl) {
        ro = new ResizeObserver(scheduleSync)
        if (cardEl) ro.observe(cardEl)
        if (seatEl && seatEl !== cardEl) ro.observe(seatEl)
        if (convEl) ro.observe(convEl)
      }
    }

    if (nextPhase !== phaseEl) {
      if (phaseMo) { phaseMo.disconnect(); phaseMo = null }
      phaseEl = nextPhase
      if (phaseEl) {
        phaseMo = new MutationObserver(() => {
          scheduleSync()
          // Follow phase switch / sidebar animation settle smoothly for one brief beat
          if (settleTimer) window.clearTimeout(settleTimer)
          settleTimer = window.setTimeout(() => { settleTimer = 0; scheduleSync() }, 240)
        })
        phaseMo.observe(phaseEl, { attributes: true, attributeFilter: ['data-phase'] })
      }
    }

    if (cardEl && phaseEl && bootMo) {
      bootMo.disconnect()
      bootMo = null
    }
  }

  function syncNow() {
    syncRaf = 0
    if (!cardEl || !cardEl.isConnected || !seatEl || !seatEl.isConnected || !phaseEl || !phaseEl.isConnected) {
      bindObservers()
    }
    const cfg = store.getSettings()
    const zenHidden = document.documentElement.getAttribute('data-flandre-hero-zen') === '1' && isHeroNow()
    if (!cfg.enabled || !cfg.showCompanion || document.hidden || zenHidden || isModalOpenFast()) {
      setVisible(false)
      stopPatrol()
      return
    }
    if (!cardEl || !cardEl.isConnected) {
      setVisible(false)
      return
    }
    const hero = isHeroNow()
    let anchorEl = cardEl
    if (hero && cfg.heroShowcase && seatEl && seatEl.isConnected) {
      const trayRow = seatEl.querySelector('div:has(> button[aria-haspopup="menu"]):has([data-slot="conversation.hero.agentPreset"])')
      if (trayRow) anchorEl = trayRow
    }
    const rect = anchorEl.getBoundingClientRect()
    if (rect.width < 160 || rect.height < 24 || rect.top < 36 || rect.top > window.innerHeight - 20) {
      setVisible(false)
      return
    }
    cachedRect = rect
    rectSyncTs = typeof performance !== 'undefined' ? performance.now() : 0

    const minPos = hero ? 0.50 : 0.05
    const maxPos = hero ? 0.94 : 0.92
    if (lastHero !== hero) {
      lastHero = hero
      posFraction = Math.max(minPos, Math.min(maxPos, hero ? 0.88 : posFraction))
    }

    applyTransformFromRect(rect)
    setVisible(true)
    updatePatrolLoop()
  }

  function scheduleSync() {
    if (syncRaf) return
    syncRaf = window.requestAnimationFrame(syncNow)
  }

  function stopPatrol() {
    if (patrolRaf) {
      window.cancelAnimationFrame(patrolRaf)
      patrolRaf = 0
    }
    if (!idleTimer && state === 'run') {
      setState('idle')
    }
  }

  function patrolStep(ts) {
    patrolRaf = 0
    const cfg = store.getSettings()
    if (!cfg.enabled || !cfg.showCompanion || document.hidden || prefersReducedMotion() || !isAiRunning() || !visible || !cachedRect) {
      stopPatrol()
      return
    }
    // Lightweight ~5 Hz anchor re-verify during active patrol so Todo dock / stats bar shifts never cause Y drift (0 Hz when idle)
    if (!cardEl || !cardEl.isConnected) {
      bindObservers()
    }
    if (cardEl && cardEl.isConnected && ts - rectSyncTs >= 200) {
      const fresh = cardEl.getBoundingClientRect()
      rectSyncTs = ts
      if (fresh.width < 160 || fresh.height < 40 || fresh.top < 36 || fresh.top > window.innerHeight - 20) {
        setVisible(false)
        stopPatrol()
        return
      }
      cachedRect = fresh
    }
    const dt = patrolLastTs ? Math.min(0.08, Math.max(0.001, (ts - patrolLastTs) / 1000)) : 0.016
    patrolLastTs = ts

    const hero = isHeroNow()
    const minPos = hero ? 0.50 : 0.05
    const maxPos = hero ? 0.94 : 0.92
    posFraction += patrolDir * dt * 0.24
    if (posFraction >= maxPos) {
      posFraction = maxPos
      patrolDir = -1
    } else if (posFraction <= minPos) {
      posFraction = minPos
      patrolDir = 1
    }
    setState('run', patrolDir > 0 ? 'right' : 'left')
    applyTransformFromRect(cachedRect)
    patrolRaf = window.requestAnimationFrame(patrolStep)
  }

  function updatePatrolLoop() {
    const cfg = store.getSettings()
    const shouldPatrol = Boolean(
      cfg.enabled
      && cfg.showCompanion
      && !document.hidden
      && !prefersReducedMotion()
      && visible
      && cachedRect
      && isAiRunning(),
    )
    if (shouldPatrol && !patrolRaf) {
      patrolLastTs = 0
      patrolRaf = window.requestAnimationFrame(patrolStep)
    } else if (!shouldPatrol && patrolRaf) {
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
    if (!cfg.enabled || !cfg.showCompanion || prefersReducedMotion()) return
    const target = ev.target
    if (!(target instanceof Element)) return
    if (!target.closest('[data-composer-seat]')) return

    const hero = isHeroNow()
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

  function onCompanionClick(ev) {
    ev.stopPropagation()
    el.setAttribute('data-hop', '1')
    if (hopTimer) window.clearTimeout(hopTimer)
    hopTimer = window.setTimeout(() => {
      el.removeAttribute('data-hop')
      hopTimer = 0
    }, 380)
  }

  // Only watch direct children of document.body (portalled modals), ZERO subtree walk!
  bodyMo = new MutationObserver(scheduleSync)
  bodyMo.observe(document.body, { childList: true, subtree: false })

  // Bootstrap observer disconnects automatically the moment [data-composer-card] mounts
  bindObservers()
  if (!cardEl || !phaseEl) {
    const rootNode = document.getElementById('root') || document.body
    bootMo = new MutationObserver(() => {
      bindObservers()
      if (cardEl) scheduleSync()
    })
    bootMo.observe(rootNode, { childList: true, subtree: true })
  }

  const unsubStore = store.subscribe(scheduleSync)
  const unsubRun = store.subscribeRunning(() => {
    scheduleSync()
    updatePatrolLoop()
  })

  function onVisibility() {
    if (document.hidden) stopPatrol()
    else scheduleSync()
  }

  function onFrameTransitionEnd(ev) {
    if (ev.propertyName === 'grid-template-columns') {
      scheduleSync()
    }
  }

  el.addEventListener('click', onCompanionClick)
  document.addEventListener('keydown', onKeyDown, true)
  document.addEventListener('visibilitychange', onVisibility)
  document.addEventListener('transitionend', onFrameTransitionEnd, true)
  window.addEventListener('resize', scheduleSync, { passive: true })

  scheduleSync()

  return () => {
    if (syncRaf) window.cancelAnimationFrame(syncRaf)
    stopPatrol()
    if (idleTimer) window.clearTimeout(idleTimer)
    if (hopTimer) window.clearTimeout(hopTimer)
    if (settleTimer) window.clearTimeout(settleTimer)
    unsubStore()
    unsubRun()
    if (ro) ro.disconnect()
    if (phaseMo) phaseMo.disconnect()
    if (bodyMo) bodyMo.disconnect()
    if (bootMo) bootMo.disconnect()
    el.removeEventListener('click', onCompanionClick)
    document.removeEventListener('keydown', onKeyDown, true)
    document.removeEventListener('visibilitychange', onVisibility)
    document.removeEventListener('transitionend', onFrameTransitionEnd, true)
    window.removeEventListener('resize', scheduleSync)
    el.remove()
  }
}
