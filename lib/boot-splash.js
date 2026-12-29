/**
 * dsh-theme-flandre — Boot loading screen host injection (`webserver/index-inject`).
 *
 * Uses the single source of truth from `../src/boot-shared.js` (zero drift with Settings preview):
 *  - Pure GPU-compositor optical bokeh rack-focus (pre-blurred 640x360 bokeh WebP <-> 2560x1440 sharp WebP,
 *    zero full-screen real-time CSS `filter: blur()` shaders)
 *  - Zero-subtree DOM observation (`#root` direct children only + boot card direct children for error detection)
 *  - Single-request image decoding (no CSS + JS concurrent double-fetch)
 *  - Instant fallback to native `[data-dsh-boot]` if DSH reports plugin load errors
 *  - Complete timer & observer teardown on exit/error/12s failsafe
 */
import {
  BOOT_BOKEH_FILE,
  BOOT_BOKEH_URL,
  BOOT_LINEART_FILE,
  BOOT_LINEART_URL,
  BOOT_MEDIA_REV,
  BOOT_SCHEME_HINT_KEY,
  BOOT_STORAGE_KEY,
  buildBootCss,
  buildBootMarkup,
} from '../src/boot-shared.js'

export { BOOT_BOKEH_FILE, BOOT_BOKEH_URL, BOOT_LINEART_FILE, BOOT_LINEART_URL, BOOT_MEDIA_REV }

function buildBootSplashScript() {
  const markup = buildBootMarkup('flBoot', '')
  return `(() => {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(${JSON.stringify(BOOT_STORAGE_KEY)}) : null
    if (raw) {
      const cfg = JSON.parse(raw)
      if (cfg && (cfg.enabled === false || cfg.showBootSplash === false)) return
    }
  } catch {}
  if (typeof document === 'undefined' || !document.body || document.getElementById('fl-boot-splash')) return

  const hostPref = document.documentElement.dataset.dsThemeSource || ''
  let isDark = document.body.hasAttribute('data-ds-dark-theme')
    || (!hostPref
      && typeof matchMedia === 'function'
      && matchMedia('(prefers-color-scheme: dark)').matches)
  try {
    const rawHint = typeof localStorage !== 'undefined' ? localStorage.getItem(${JSON.stringify(BOOT_SCHEME_HINT_KEY)}) : null
    if (rawHint) {
      const parsedHint = JSON.parse(rawHint)
      if (
        parsedHint
        && (parsedHint.scheme === 'dark' || parsedHint.scheme === 'light')
        && (Date.now() - Number(parsedHint.at || 0)) < 6000
      ) {
        isDark = parsedHint.scheme === 'dark'
      }
    }
  } catch {}
  const theme = isDark ? 'dark' : 'light'

  document.documentElement.setAttribute('data-fl-boot-active', '1')
  const el = document.createElement('div')
  el.id = 'fl-boot-splash'
  el.setAttribute('data-fl-boot-splash', '1')
  el.setAttribute('data-theme', theme)
  el.setAttribute('role', 'status')
  el.setAttribute('aria-live', 'polite')
  el.setAttribute('aria-busy', 'true')
  el.innerHTML = ${JSON.stringify(markup)}
  document.body.appendChild(el)

  const triggerEnter = () => {
    if (el.isConnected) el.setAttribute('data-entered', '1')
  }
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => { requestAnimationFrame(triggerEnter) })
  } else {
    setTimeout(triggerEnter, 16)
  }

  // Single-request decoded mask binding (crossOrigin='anonymous' matches CSS mask-image MemoryCache key on same-origin!)
  function loadMaskOnce(url, cssVar, attrName) {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    let applied = false
    const applyMask = () => {
      if (applied || !el.isConnected) return
      applied = true
      el.style.setProperty(cssVar, 'url(' + JSON.stringify(url) + ')')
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
  loadMaskOnce(${JSON.stringify(BOOT_BOKEH_URL)}, '--fl-boot-bokeh-mask', 'data-bokeh-ready')
  loadMaskOnce(${JSON.stringify(BOOT_LINEART_URL)}, '--fl-boot-mask', 'data-art-ready')

  const fillEl = el.querySelector('.fl-boot-fill')
  const pctEl = el.querySelector('.fl-boot-pct')
  const hintEl = el.querySelector('.fl-boot-hint')
  const arcEl = el.querySelector('.fl-boot-arc-prog')
  const ARC_CIRC = 219.91

  const mountTs = Date.now()
  let pct = 0
  let finished = false
  let aborted = false
  let sawNativeBoot = false
  let nativeBootGone = false
  let themeReady = false
  let finishTimer = 0
  let removeTimer = 0
  let graceTimer = 0
  let preTimer = 0
  let failsafeTimer = 0
  let bodyMo = null
  let rootMo = null
  let cardMo = null
  let spinnerMo = null
  let observedSpinner = null
  let observedCard = null

  function setProgress(next, hint) {
    const clamped = Math.max(pct, Math.min(100, Math.round(next)))
    if (clamped !== pct) {
      pct = clamped
      const ratio = pct / 100
      if (fillEl) fillEl.style.setProperty('--fl-p', String(ratio))
      if (arcEl) arcEl.style.strokeDashoffset = String((ARC_CIRC * (1 - ratio)).toFixed(2))
      if (pctEl) pctEl.textContent = pct + '%'
    }
    if (hint && hintEl && hintEl.textContent !== hint) {
      hintEl.textContent = hint
    }
  }

  function cleanupObserversAndPre() {
    if (preTimer) { clearInterval(preTimer); preTimer = 0 }
    if (graceTimer) { clearTimeout(graceTimer); graceTimer = 0 }
    if (failsafeTimer) { clearTimeout(failsafeTimer); failsafeTimer = 0 }
    if (bodyMo) { bodyMo.disconnect(); bodyMo = null }
    if (rootMo) { rootMo.disconnect(); rootMo = null }
    if (cardMo) { cardMo.disconnect(); cardMo = null }
    if (spinnerMo) { spinnerMo.disconnect(); spinnerMo = null }
    observedSpinner = null
    observedCard = null
    try { delete window.__flandreBootReady } catch { window.__flandreBootReady = undefined }
  }

  function cleanupAll() {
    cleanupObserversAndPre()
    if (finishTimer) { clearTimeout(finishTimer); finishTimer = 0 }
    if (removeTimer) { clearTimeout(removeTimer); removeTimer = 0 }
  }

  function abortForError() {
    if (aborted || finished) return
    aborted = true
    cleanupAll()
    document.documentElement.removeAttribute('data-fl-boot-active')
    el.remove()
  }

  function beginExit() {
    if (finished || aborted) return
    finished = true
    cleanupObserversAndPre()
    el.setAttribute('data-entered', '1')
    el.setAttribute('data-done', '1')
    setProgress(100, '红魔馆已就绪')
    el.setAttribute('aria-busy', 'false')
    const dwell = Math.max(150, 340 - (Date.now() - mountTs))
    finishTimer = setTimeout(() => {
      finishTimer = 0
      const startOut = () => {
        if (!el.isConnected) return
        el.setAttribute('data-exiting', '1')
        removeTimer = setTimeout(() => {
          removeTimer = 0
          document.documentElement.removeAttribute('data-fl-boot-active')
          el.remove()
        }, 480)
      }
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(startOut)
      else startOut()
    }, dwell)
  }

  function maybeExitAfterBoot() {
    if (finished || aborted || !nativeBootGone) return
    if (themeReady) {
      beginExit()
      return
    }
    if (!graceTimer) {
      graceTimer = setTimeout(beginExit, 200)
    }
  }

  window.__flandreBootReady = () => {
    themeReady = true
    if (nativeBootGone) beginExit()
  }

  function readSpinnerArc(spinner) {
    if (!spinner) return
    const raw = spinner.style.getPropertyValue('--dsh-boot-arc') || ''
    const deg = parseFloat(raw)
    if (!Number.isFinite(deg)) return
    if (deg > 72 && preTimer) {
      clearInterval(preTimer)
      preTimer = 0
    }
    const ratio = Math.max(0, Math.min(1, (deg - 72) / 216))
    const mapped = 14 + ratio * 82
    setProgress(mapped, ratio >= 0.98 ? '正在呈现红魔馆…' : '载入插件中…')
  }

  function inspectRoot(rootEl) {
    if (finished || aborted || !rootEl) return
    const nativeBoot = rootEl.querySelector(':scope > [data-dsh-boot]')
    if (nativeBoot) {
      sawNativeBoot = true
      const spinner = nativeBoot.querySelector('[data-dsh-boot-spinner]')
      if (!spinner) {
        abortForError()
        return
      }
      const card = nativeBoot.firstElementChild
      if (card && observedCard !== card) {
        if (cardMo) cardMo.disconnect()
        observedCard = card
        cardMo = new MutationObserver(() => {
          if (!nativeBoot.querySelector('[data-dsh-boot-spinner]')) abortForError()
        })
        cardMo.observe(card, { childList: true, subtree: false })
      }
      if (observedSpinner !== spinner) {
        if (spinnerMo) spinnerMo.disconnect()
        observedSpinner = spinner
        spinnerMo = new MutationObserver(() => { readSpinnerArc(spinner) })
        spinnerMo.observe(spinner, { attributes: true, attributeFilter: ['style'] })
      }
      readSpinnerArc(spinner)
      return
    }
    const hasAppMounted = Boolean(rootEl.firstElementChild && !rootEl.firstElementChild.hasAttribute('data-dsh-boot'))
    if (sawNativeBoot || hasAppMounted) {
      nativeBootGone = true
      setProgress(98, '正在呈现红魔馆…')
      maybeExitAfterBoot()
    }
  }

  function bindRootObserver() {
    const rootEl = document.getElementById('root')
    if (!rootEl) return false
    if (bodyMo) { bodyMo.disconnect(); bodyMo = null }
    if (!rootMo) {
      // Direct-children only (subtree: false): zero callback storms during React mount!
      rootMo = new MutationObserver(() => { inspectRoot(rootEl) })
      rootMo.observe(rootEl, { childList: true, subtree: false })
    }
    inspectRoot(rootEl)
    return true
  }

  if (!bindRootObserver()) {
    bodyMo = new MutationObserver(() => { bindRootObserver() })
    bodyMo.observe(document.body, { childList: true, subtree: false })
  }

  // Calm pre-boot progress cadence (140ms, zero main-thread churn)
  let preStep = 0
  preTimer = setInterval(() => {
    if (finished || aborted) {
      clearInterval(preTimer)
      preTimer = 0
      return
    }
    if (!sawNativeBoot) {
      preStep = Math.min(12, preStep + 3)
      setProgress(preStep, '唤醒红魔馆…')
    } else if (pct < 28) {
      setProgress(pct + 2, '载入插件中…')
    } else {
      clearInterval(preTimer)
      preTimer = 0
    }
  }, 140)

  failsafeTimer = setTimeout(beginExit, 12000)
})()`
}

/**
 * Return structured `@deepseek-ai/dsh-host-webserver` `IndexInjection[]` rows
 * for the Flandre boot loading screen.
 */
export function buildBootSplashInjections() {
  return [
    { kind: 'style', text: buildBootCss('fl-boot-splash', false) },
    { kind: 'script', placement: 'body', text: buildBootSplashScript() },
  ]
}
