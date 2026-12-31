window.__ModuleLoader__.load({
  id: "dsh-theme-flandre",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var _reactMod = require("react");
    var React = (_reactMod && _reactMod.createElement) ? _reactMod : (_reactMod && _reactMod.default ? _reactMod.default : _reactMod);
    var FLANDRE_VERSION = "0.5.1";

//#region src/boot-shared.js
/**
 * dsh-theme-flandre — Single source of truth for Boot Loading Screen & Settings Preview.
 *
 * Shared directly by:
 *  - Node host (`lib/boot-splash.js` via `webserver/index-inject`)
 *  - Browser client (`src/effects.js` -> `previewBootSplash`, bundled into `lib/client.js`)
 *
 * Performance & visual architecture (v0.4.5):
 *  - Zero full-screen real-time CSS `filter: blur()` shaders (eliminates Intel UHD GPU stalls):
 *    uses a tiny 640x360 pre-blurred optical bokeh WebP (`boot-flandre-bokeh.webp`, ~36 KB)
 *    cross-faded with the 2560x1440 sharp WebP (`boot-flandre-lineart.webp`, ~271 KB) using
 *    100% pure GPU-compositor `transform: scale/translate3d` + `opacity`.
 *  - Responsive right-anchored 16:9 arch math (`calc(100vw - 120vh)`) keeps HUD dead-center
 *    under the crystal wing arch across 16:9, 16:10, and 21:9 ultrawide with zero crystal overlap.
 *  - Specificity-matched `#<id>[data-theme]` breakpoints cleanly drop art opacity and reposition
 *    the HUD with a soft radial scrim on 4:3 (1024x768) and narrow/split screens (<=720px).
 */

const BOOT_LINEART_FILE = 'boot-flandre-lineart.webp'
const BOOT_BOKEH_FILE = 'boot-flandre-bokeh.webp'
const BOOT_MEDIA_REV = '2'
const BOOT_LINEART_URL = `./flandre-media/${BOOT_LINEART_FILE}?v=${BOOT_MEDIA_REV}`
const BOOT_BOKEH_URL = `./flandre-media/${BOOT_BOKEH_FILE}?v=${BOOT_MEDIA_REV}`

const BOOT_STORAGE_KEY = 'dsh.theme.flandre.v1'
const BOOT_SCHEME_HINT_KEY = 'dsh.theme.flandre.bootScheme'

function buildBootEmblemSvg(idPrefix = 'flBoot') {
  const gId = `${idPrefix}Gold`
  const rId = `${idPrefix}Ruby`
  return [
    '<svg class="fl-boot-emblem" viewBox="0 0 100 100" fill="none" aria-hidden="true">',
    '<defs>',
    `<linearGradient id="${gId}" x1="0%" y1="0%" x2="100%" y2="100%">`,
    '<stop offset="0%" stop-color="var(--fl-b-gold-hi)"/>',
    '<stop offset="100%" stop-color="var(--fl-b-gold-lo)"/>',
    '</linearGradient>',
    `<linearGradient id="${rId}" x1="0%" y1="0%" x2="100%" y2="100%">`,
    '<stop offset="0%" stop-color="var(--fl-b-ruby-hi)"/>',
    '<stop offset="100%" stop-color="var(--fl-b-ruby-lo)"/>',
    '</linearGradient>',
    '</defs>',
    '<g class="fl-boot-ring-outer">',
    `<circle cx="50" cy="50" r="45.5" stroke="url(#${gId})" stroke-width="0.9" opacity="0.72"/>`,
    `<circle cx="50" cy="50" r="39.5" stroke="url(#${gId})" stroke-width="0.75" opacity="0.52"/>`,
    `<g stroke="url(#${gId})" stroke-width="0.9" stroke-linecap="round" opacity="0.78">`,
    '<line x1="50" y1="4.5" x2="50" y2="10.5"/>',
    '<line x1="50" y1="89.5" x2="50" y2="95.5"/>',
    '<line x1="4.5" y1="50" x2="10.5" y2="50"/>',
    '<line x1="89.5" y1="50" x2="95.5" y2="50"/>',
    '<line x1="72.75" y1="10.6" x2="69.75" y2="15.8"/>',
    '<line x1="89.4" y1="27.25" x2="84.2" y2="30.25"/>',
    '<line x1="89.4" y1="72.75" x2="84.2" y2="69.75"/>',
    '<line x1="72.75" y1="89.4" x2="69.75" y2="84.2"/>',
    '<line x1="27.25" y1="89.4" x2="30.25" y2="84.2"/>',
    '<line x1="10.6" y1="72.75" x2="15.8" y2="69.75"/>',
    '<line x1="10.6" y1="27.25" x2="15.8" y2="30.25"/>',
    '<line x1="27.25" y1="10.6" x2="30.25" y2="15.8"/>',
    '</g>',
    '<polygon points="50,2.2 52.1,4.6 50,7 47.9,4.6" fill="var(--fl-b-gold-hi)"/>',
    '<polygon points="50,93 52.1,95.4 50,97.8 47.9,95.4" fill="var(--fl-b-gold-hi)"/>',
    '<polygon points="2.2,50 4.6,47.9 7,50 4.6,52.1" fill="var(--fl-b-gold-hi)"/>',
    '<polygon points="93,50 95.4,47.9 97.8,50 95.4,52.1" fill="var(--fl-b-gold-hi)"/>',
    '</g>',
    '<g class="fl-boot-ring-mid">',
    '<circle cx="50" cy="50" r="30.5" stroke="var(--fl-b-ruby-hi)" stroke-width="0.85" stroke-dasharray="14 6 3 6" opacity="0.72"/>',
    `<circle cx="50" cy="50" r="24.5" stroke="url(#${gId})" stroke-width="0.65" opacity="0.46"/>`,
    `<polygon points="50,16.5 52.3,19.8 50,23.1 47.7,19.8" fill="url(#${rId})"/>`,
    `<polygon points="50,76.9 52.3,80.2 50,83.5 47.7,80.2" fill="url(#${rId})"/>`,
    `<polygon points="16.5,50 19.8,47.7 23.1,50 19.8,52.3" fill="url(#${rId})"/>`,
    `<polygon points="76.9,50 80.2,47.7 83.5,50 80.2,52.3" fill="url(#${rId})"/>`,
    '<circle cx="71.6" cy="28.4" r="1.35" fill="var(--fl-b-gold-hi)" opacity="0.85"/>',
    '<circle cx="71.6" cy="71.6" r="1.35" fill="var(--fl-b-gold-hi)" opacity="0.85"/>',
    '<circle cx="28.4" cy="71.6" r="1.35" fill="var(--fl-b-gold-hi)" opacity="0.85"/>',
    '<circle cx="28.4" cy="28.4" r="1.35" fill="var(--fl-b-gold-hi)" opacity="0.85"/>',
    '</g>',
    '<circle class="fl-boot-arc-track" cx="50" cy="50" r="35" stroke="var(--fl-b-track)" stroke-width="1.3"/>',
    `<circle class="fl-boot-arc-prog" cx="50" cy="50" r="35" stroke="url(#${rId})" stroke-width="1.7" stroke-linecap="round" stroke-dasharray="219.91" stroke-dashoffset="219.91" transform="rotate(-90 50 50)"/>`,
    '<g class="fl-boot-core">',
    `<polygon points="50,35.5 60.5,50 50,64.5 39.5,50" fill="none" stroke="url(#${gId})" stroke-width="1.15" opacity="0.9"/>`,
    `<polygon points="50,39.2 57.6,50 50,60.8 42.4,50" fill="url(#${rId})"/>`,
    '<polygon points="50,39.2 53.8,47 50,49.4 46.2,47" fill="var(--fl-b-gold-hi)" opacity="0.45"/>',
    '</g>',
    '</svg>',
  ].join('')
}

function buildBootMarkup(idPrefix = 'flBoot', extraHtml = '') {
  return [
    '<div class="fl-boot-trim"></div>',
    '<div class="fl-boot-aura"></div>',
    '<div class="fl-boot-art-bokeh"></div>',
    '<div class="fl-boot-art"></div>',
    '<div class="fl-boot-hud">',
    '<div class="fl-boot-hud-scrim"></div>',
    '<div class="fl-boot-hud-inner">',
    '<div class="fl-boot-emblem-wrap">',
    '<div class="fl-boot-pulse-ring"></div>',
    buildBootEmblemSvg(idPrefix),
    '</div>',
    '<div class="fl-boot-bar-row"><span class="fl-boot-finial"></span><div class="fl-boot-track"><div class="fl-boot-fill"></div></div><span class="fl-boot-finial"></span></div>',
    '<div class="fl-boot-meta">',
    '<div class="fl-boot-title"><span>SCARLET MANSION</span><span class="fl-boot-dot"></span><span class="fl-boot-pct">0%</span></div>',
    '<div class="fl-boot-hint">唤醒红魔馆…</div>',
    '</div>',
    '</div>',
    '</div>',
    extraHtml,
  ].join('')
}

function buildBootCss(rootId = 'fl-boot-splash', isPreview = false) {
  const R = `#${rootId}`
  const zIndex = isPreview ? '2147483001' : '2147483000'
  const rules = []

  if (!isPreview) {
    rules.push('html[data-fl-boot-active="1"] [data-dsh-boot]{opacity:0!important;pointer-events:none!important}')
  }

  rules.push(
    `${R}{position:fixed;inset:0;z-index:${zIndex};overflow:hidden;user-select:none;contain:layout paint;${isPreview ? 'cursor:pointer;opacity:0;transition:opacity 240ms cubic-bezier(.16,1,.3,1);' : 'opacity:1;'}font-family:"Cormorant Garamond","Palatino Linotype",Georgia,"Noto Serif SC","Songti SC",serif}`,
    ...(isPreview ? [`${R}[data-entered="1"]{opacity:1}`] : []),
    `${R}[data-exiting="1"]{pointer-events:none;animation:flBootCurtainOut 380ms cubic-bezier(.28,0,.2,1) 70ms forwards}`,
    `${R}[data-theme="dark"]{--fl-b-bg:radial-gradient(ellipse 68% 78% at var(--fl-hud-x) var(--fl-hud-y),#1D1216 0%,#130B0E 56%,#0C0609 100%);--fl-b-aura:radial-gradient(circle,rgba(196,46,72,.17) 0%,rgba(232,196,142,.05) 48%,transparent 72%);--fl-b-scrim:radial-gradient(ellipse 64% 62% at 50% 50%,rgba(19,11,14,.92) 0%,rgba(19,11,14,.72) 52%,transparent 78%);--fl-b-ink:linear-gradient(155deg,#F8EAD6 0%,#ECD5B6 48%,#D8AF8E 100%);--fl-b-ink-op:.9;--fl-b-gold-hi:#F2D8A8;--fl-b-gold-lo:#B88952;--fl-b-ruby-hi:#E44B66;--fl-b-ruby-lo:#9C1D33;--fl-b-track:rgba(238,210,170,.16);--fl-b-bar:linear-gradient(90deg,#A62038 0%,#DF4E66 48%,#F0D39F 100%);--fl-b-text:#F0DEC6;--fl-b-sub:rgba(240,220,196,.72);--fl-b-trim:linear-gradient(90deg,transparent 4%,rgba(232,196,138,.28) 34%,rgba(218,64,90,.36) 56%,transparent 92%);--fl-hud-x:clamp(220px,calc(100vw - 120vh),52vw);--fl-hud-y:56%;--fl-hud-scrim-op:0}`,
    `${R}[data-theme="light"]{--fl-b-bg:radial-gradient(ellipse 68% 78% at var(--fl-hud-x) var(--fl-hud-y),#FFFDF9 0%,#FAF3EA 58%,#F2E8DB 100%);--fl-b-aura:radial-gradient(circle,rgba(176,38,62,.085) 0%,rgba(192,146,84,.045) 50%,transparent 74%);--fl-b-scrim:radial-gradient(ellipse 64% 62% at 50% 50%,rgba(250,243,234,.94) 0%,rgba(250,243,234,.76) 52%,transparent 78%);--fl-b-ink:linear-gradient(155deg,#3C1B24 0%,#281017 52%,#48202B 100%);--fl-b-ink-op:.92;--fl-b-gold-hi:#B58242;--fl-b-gold-lo:#8B5E2A;--fl-b-ruby-hi:#C42D47;--fl-b-ruby-lo:#851428;--fl-b-track:rgba(62,28,38,.14);--fl-b-bar:linear-gradient(90deg,#9A1C32 0%,#C93E56 50%,#B58242 100%);--fl-b-text:#361620;--fl-b-sub:rgba(64,32,42,.74);--fl-b-trim:linear-gradient(90deg,transparent 4%,rgba(176,130,68,.24) 34%,rgba(182,42,66,.28) 56%,transparent 92%);--fl-hud-x:clamp(220px,calc(100vw - 120vh),52vw);--fl-hud-y:56%;--fl-hud-scrim-op:0}`,
    `${R}{background:var(--fl-b-bg)}`,
    `${R} .fl-boot-trim{position:absolute;top:0;left:0;right:0;height:1px;background:var(--fl-b-trim);pointer-events:none;transition:opacity 280ms ease}`,
    `${R}[data-exiting="1"] .fl-boot-trim{opacity:0}`,
    `${R} .fl-boot-aura{position:absolute;left:var(--fl-hud-x);top:var(--fl-hud-y);width:min(42vw,420px);height:min(42vw,420px);transform:translate(-50%,-50%) scale(.74);opacity:0;background:var(--fl-b-aura);pointer-events:none}`,
    `${R}[data-entered="1"]:not([data-exiting="1"]) .fl-boot-aura{animation:flBootAuraIn 540ms cubic-bezier(.16,1,.3,1) forwards}`,
    `${R}[data-exiting="1"] .fl-boot-aura{animation:flBootAuraOut 400ms cubic-bezier(.32,0,.18,1) forwards}`,
    `${R} .fl-boot-art,${R} .fl-boot-art-bokeh{position:absolute;inset:0;pointer-events:none;background:var(--fl-b-ink);opacity:0;transform:translate3d(22px,0,0) scale(1.07);transform-origin:78% 48%;will-change:transform,opacity;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:right center;mask-position:right center;-webkit-mask-size:cover;mask-size:cover}`,
    `${R} .fl-boot-art{-webkit-mask-image:var(--fl-boot-mask,none);mask-image:var(--fl-boot-mask,none)}`,
    `${R} .fl-boot-art-bokeh{-webkit-mask-image:var(--fl-boot-bokeh-mask,none);mask-image:var(--fl-boot-bokeh-mask,none)}`,
    `${R}[data-entered="1"][data-bokeh-ready="1"]:not([data-exiting="1"]) .fl-boot-art-bokeh{animation:flBootBokehIn 540ms cubic-bezier(.16,1,.3,1) forwards}`,
    `${R}[data-entered="1"][data-art-ready="1"]:not([data-exiting="1"]) .fl-boot-art{animation:flBootArtIn 560ms cubic-bezier(.16,1,.3,1) forwards}`,
    `${R}[data-exiting="1"] .fl-boot-art{animation:flBootArtOut 340ms cubic-bezier(.32,0,.2,1) forwards}`,
    `${R}[data-exiting="1"][data-bokeh-ready="1"] .fl-boot-art-bokeh{animation:flBootBokehOut 440ms cubic-bezier(.26,0,.18,1) forwards}`,
    `${R} .fl-boot-hud{position:absolute;left:var(--fl-hud-x);top:var(--fl-hud-y);transform:translate(-50%,-50%);pointer-events:none}`,
    `${R} .fl-boot-hud-scrim{position:absolute;inset:-68px -84px;background:var(--fl-b-scrim);opacity:var(--fl-hud-scrim-op);pointer-events:none;transition:opacity 240ms ease}`,
    `${R}[data-exiting="1"] .fl-boot-hud-scrim{opacity:0}`,
    `${R} .fl-boot-hud-inner{position:relative;display:flex;flex-direction:column;align-items:center;gap:18px;opacity:0;transform:scale(.84);will-change:transform,opacity}`,
    `${R}[data-entered="1"]:not([data-exiting="1"]) .fl-boot-hud-inner{animation:flBootHudIn 500ms cubic-bezier(.22,1.18,.36,1) forwards}`,
    `${R}[data-exiting="1"] .fl-boot-hud-inner{animation:flBootHudOut 360ms cubic-bezier(.32,0,.18,1) forwards}`,
    `${R} .fl-boot-emblem-wrap{position:relative;width:96px;height:96px;display:grid;place-items:center}`,
    `${R} .fl-boot-pulse-ring{position:absolute;inset:2px;border-radius:50%;border:1.5px solid var(--fl-b-ruby-hi);opacity:0;transform:scale(.82);pointer-events:none}`,
    `${R}[data-done="1"] .fl-boot-pulse-ring{animation:flBootPulseRing 480ms cubic-bezier(.16,1,.3,1) forwards}`,
    `${R} .fl-boot-emblem{width:96px;height:96px;overflow:visible;transform:scale(1);transition:transform 260ms cubic-bezier(.22,1.45,.36,1)}`,
    `${R}[data-done="1"] .fl-boot-emblem{transform:scale(1.11)}`,
    `${R} .fl-boot-ring-outer{transform-origin:50px 50px;animation:flBootSpin 28s linear infinite}`,
    `${R} .fl-boot-ring-mid{transform-origin:50px 50px;animation:flBootSpinRev 16s linear infinite}`,
    `${R} .fl-boot-core{transform-origin:50px 50px;animation:flBootBreath 2.6s ease-in-out infinite}`,
    `${R} .fl-boot-arc-prog{transition:stroke-dashoffset 200ms cubic-bezier(.22,1,.36,1)}`,
    `${R} .fl-boot-bar-row{display:flex;align-items:center;gap:10px;width:clamp(206px,22vw,300px)}`,
    `${R} .fl-boot-finial{width:5.5px;height:5.5px;flex:0 0 auto;transform:rotate(45deg);background:var(--fl-b-gold-hi);opacity:.88}`,
    `${R} .fl-boot-track{position:relative;flex:1;height:2px;border-radius:999px;background:var(--fl-b-track);overflow:hidden}`,
    `${R} .fl-boot-fill{position:absolute;inset:0;transform-origin:left center;transform:scaleX(var(--fl-p,0));background:var(--fl-b-bar);transition:transform 200ms cubic-bezier(.22,1,.36,1)}`,
    `${R} .fl-boot-meta{display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center}`,
    `${R} .fl-boot-title{display:inline-flex;align-items:center;gap:9px;font-size:11.5px;letter-spacing:.24em;text-transform:uppercase;color:var(--fl-b-text);opacity:.94;line-height:1}`,
    `${R} .fl-boot-dot{width:4px;height:4px;transform:rotate(45deg);background:var(--fl-b-ruby-hi);flex:0 0 auto}`,
    `${R} .fl-boot-pct{font-family:ui-monospace,"JetBrains Mono",SFMono-Regular,Consolas,monospace;font-size:11px;letter-spacing:.08em;font-variant-numeric:tabular-nums;min-width:3.4ch;text-align:left}`,
    `${R} .fl-boot-hint{font-family:system-ui,-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-size:11.5px;letter-spacing:.08em;color:var(--fl-b-sub);line-height:1.2}`,
    ...(isPreview
      ? [`${R} .fl-boot-tip{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);font-family:system-ui,-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-size:11.5px;letter-spacing:.08em;color:var(--fl-b-sub);opacity:.78;pointer-events:none}`]
      : []),
    '@keyframes flBootSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}',
    '@keyframes flBootSpinRev{from{transform:rotate(360deg)}to{transform:rotate(0deg)}}',
    '@keyframes flBootBreath{0%,100%{transform:scale(.95);opacity:.86}50%{transform:scale(1.06);opacity:1}}',
    '@keyframes flBootArtIn{0%{opacity:0;transform:translate3d(22px,0,0) scale(1.07)}100%{opacity:var(--fl-b-ink-op);transform:translate3d(0,0,0) scale(1)}}',
    '@keyframes flBootBokehIn{0%{opacity:calc(var(--fl-b-ink-op) * .82);transform:translate3d(22px,0,0) scale(1.07)}65%{opacity:calc(var(--fl-b-ink-op) * .28);transform:translate3d(4px,0,0) scale(1.015)}100%{opacity:0;transform:translate3d(0,0,0) scale(1)}}',
    '@keyframes flBootArtOut{0%{opacity:var(--fl-b-ink-op);transform:translate3d(0,0,0) scale(1)}100%{opacity:0;transform:translate3d(18px,0,0) scale(1.11)}}',
    '@keyframes flBootBokehOut{0%{opacity:0;transform:translate3d(0,0,0) scale(1)}36%{opacity:calc(var(--fl-b-ink-op) * .88);transform:translate3d(11px,0,0) scale(1.06)}100%{opacity:0;transform:translate3d(24px,0,0) scale(1.14)}}',
    '@keyframes flBootHudIn{0%{opacity:0;transform:scale(.84)}100%{opacity:1;transform:scale(1)}}',
    '@keyframes flBootHudOut{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}',
    '@keyframes flBootAuraIn{0%{opacity:0;transform:translate(-50%,-50%) scale(.74)}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}',
    '@keyframes flBootAuraOut{0%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.28)}}',
    '@keyframes flBootPulseRing{0%{opacity:.78;transform:scale(.84)}100%{opacity:0;transform:scale(1.68)}}',
    '@keyframes flBootCurtainOut{0%{opacity:1}100%{opacity:0}}',
    `@media (min-aspect-ratio:16/9){${R} .fl-boot-art,${R} .fl-boot-art-bokeh{-webkit-mask-size:contain;mask-size:contain}}`,
    `@media (max-aspect-ratio:4/3){${R}[data-theme]{--fl-b-ink-op:.44;--fl-hud-x:clamp(185px,24vw,252px);--fl-hud-y:72%;--fl-hud-scrim-op:.85}${R} .fl-boot-art,${R} .fl-boot-art-bokeh{-webkit-mask-position:92% center;mask-position:92% center}}`,
    `@media (max-width:720px){${R}[data-theme]{--fl-b-ink-op:.18;--fl-hud-x:50%;--fl-hud-y:54%;--fl-hud-scrim-op:1}${R} .fl-boot-art,${R} .fl-boot-art-bokeh{-webkit-mask-position:84% center;mask-position:84% center}}`,
    `@media (prefers-reduced-motion:reduce){${R} .fl-boot-ring-outer,${R} .fl-boot-ring-mid,${R} .fl-boot-core,${R} .fl-boot-art,${R} .fl-boot-art-bokeh,${R} .fl-boot-hud-inner,${R} .fl-boot-aura,${R} .fl-boot-pulse-ring{animation:none!important}${R} .fl-boot-art,${R} .fl-boot-hud-inner{transform:none!important}${R} .fl-boot-art-bokeh{opacity:0!important}${R}[data-entered="1"][data-art-ready="1"] .fl-boot-art{opacity:var(--fl-b-ink-op)}${R}[data-entered="1"] .fl-boot-hud-inner,${R}[data-entered="1"] .fl-boot-aura{opacity:1}${R} .fl-boot-aura{transform:translate(-50%,-50%)!important}${R} .fl-boot-fill,${R} .fl-boot-arc-prog,${R} .fl-boot-emblem,${R}{transition-duration:.01ms!important}}`,
  )

  return rules.join('\n')
}
//#endregion

//#region src/tokens.js
/**
 * dsh-theme-flandre — Dual-mode DSH `--dsw-*` token overrides.
 *
 * Dark:  「绯夜地下室」 — deep burgundy-charcoal ground, warm ivory ink,
 *        scarlet crimson accent, champagne gold hairlines, 7-color crystal accents.
 * Light: 「绯红羊皮纸」 — warm parchment ground, deep cocoa ink,
 *        deep crimson accent, antique bronze hairlines (never washes out).
 *
 * Passed directly to `ctx.theme.overrideTokens('dsh-theme-flandre', ...)` so
 * switching Light / Dark / System in DSH Settings automatically switches both palettes.
 */

const FLANDRE_TOKEN_OVERRIDES = Object.freeze({
  // Base canvas & layered surfaces
  '--dsw-alias-bg-base': { light: '#F4ECE2', dark: '#140E10' },
  '--dsw-alias-bg-document-preview': { light: '#ECE1D4', dark: '#171012' },
  '--dsw-alias-bg-document-selection': { light: 'rgba(184, 41, 61, 0.22)', dark: 'rgba(214, 56, 75, 0.30)' },
  '--dsw-alias-bg-layer-1': { light: '#FAF4EE', dark: '#1B1316' },
  '--dsw-alias-bg-layer-2': { light: '#F0E5D9', dark: '#22181C' },
  '--dsw-alias-bg-layer-3': { light: '#E8DACB', dark: '#2A1D22' },
  '--dsw-alias-bg-module-platform': { light: '#ECE1D4', dark: '#1A1215' },
  '--dsw-alias-bg-multi-select': { light: '#EFE4D7', dark: '#251A1E' },
  '--dsw-alias-bg-overlay': { light: '#EAE0D3', dark: '#2B1E23' },
  '--dsw-alias-bg-skeleton': { light: 'rgba(158, 116, 56, 0.10)', dark: 'rgba(216, 182, 128, 0.08)' },
  '--dsw-alias-bg-mask-1': { light: 'rgba(30, 19, 22, 0.24)', dark: 'rgba(10, 6, 8, 0.52)' },
  '--dsw-alias-bg-mask-2': { light: 'rgba(30, 19, 22, 0.12)', dark: 'rgba(10, 6, 8, 0.24)' },
  '--dsw-alias-bg-mask-3': { light: 'rgba(30, 19, 22, 0.48)', dark: 'rgba(10, 6, 8, 0.58)' },
  '--dsw-alias-bg-mask-drop': { light: 'rgba(244, 236, 226, 0.78)', dark: 'rgba(24, 16, 19, 0.74)' },
  '--dsw-alias-bg-mask-photo': { light: 'rgba(20, 14, 16, 0.88)', dark: 'rgba(10, 6, 8, 0.90)' },

  // Borders & hairlines (antique bronze in light / champagne gold in dark)
  '--dsw-alias-border-l1': { light: 'rgba(158, 116, 56, 0.14)', dark: 'rgba(216, 182, 128, 0.09)' },
  '--dsw-alias-border-l2': { light: 'rgba(158, 116, 56, 0.22)', dark: 'rgba(216, 182, 128, 0.16)' },
  '--dsw-alias-border-l2-darkmode-thin': { light: 'rgba(158, 116, 56, 0.18)', dark: 'rgba(216, 182, 128, 0.12)' },
  '--dsw-alias-border-l3': { light: 'rgba(158, 116, 56, 0.28)', dark: 'rgba(216, 182, 128, 0.21)' },
  '--dsw-alias-border-l4': { light: 'rgba(158, 116, 56, 0.38)', dark: 'rgba(216, 182, 128, 0.30)' },
  '--dsw-alias-border-selected': { light: '#9E7438', dark: '#D8B680' },
  '--dsw-alias-appearance-selected-border': { light: '#B8293D', dark: '#E84A5F' },
  '--dsw-alias-appearance-selected-fill': { light: 'rgba(184, 41, 61, 0.11)', dark: 'rgba(214, 56, 75, 0.20)' },

  // Typography & Ink hierarchy (deepened light cocoa inks for high contrast over sunlit parchment & wallpapers)
  '--dsw-alias-label-primary': { light: '#1E1316', dark: '#F0E8EA' },
  '--dsw-alias-label-primary-dimmed': { light: '#302025', dark: '#E3D7DA' },
  '--dsw-alias-label-primary-bluish': { light: '#7A1927', dark: '#F6CFD6' },
  '--dsw-alias-label-primary-foreground': { light: '#FAF4EE', dark: '#FFF6F7' },
  '--dsw-alias-label-primary-inverted': { light: '#FAF4EE', dark: '#140E10' },
  '--dsw-alias-label-on-color': { light: '#FAF4EE', dark: '#FFF6F7' },
  '--dsw-alias-label-secondary': { light: '#4A383E', dark: '#B7A2A8' },
  '--dsw-alias-label-tertiary': { light: '#614E54', dark: '#968088' },
  '--dsw-alias-label-caption': { light: '#7A646B', dark: '#776168' },
  '--dsw-alias-label-dimmed': { light: '#A89790', dark: '#56434A' },
  '--dsw-alias-menu-icon': { light: '#3D2B31', dark: '#E3D7DA' },
  '--dsw-alias-label-document-preview': { light: '#3D2B31', dark: '#D8C7CC' },
  '--dsw-alias-label-shimmer': { light: 'rgba(158, 116, 56, 0.28)', dark: 'rgba(245, 236, 238, 0.42)' },
  '--dsw-alias-label-deep-diving': { light: '#A02234', dark: '#E8B858' },
  '--dsw-alias-label-deep-diving-shimmer': { light: '#D6384B', dark: '#FDE68A' },

  // Brand & interactive actions
  '--dsw-alias-brand-primary': { light: '#B8293D', dark: '#E84A5F' },
  '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: '#B8293D', dark: '#E84A5F' },
  '--dsw-alias-brand-primary-invert': { light: '#261A1D', dark: '#F0E8EA' },
  '--dsw-alias-brand-text': { light: '#261A1D', dark: '#F0E8EA' },
  '--dsw-alias-button-primary-fill': { light: '#B8293D', dark: '#D6384B' },
  '--dsw-alias-button-primary-hover': { light: '#9E1F31', dark: '#E84A5F' },
  '--dsw-alias-button-primary-dimmed': { light: '#E6D8CB', dark: '#312228' },
  '--dsw-alias-button-contrast-fill': { light: '#5C1B26', dark: '#E8B858' },
  '--dsw-alias-button-elevated-fill': { light: 'rgba(250, 244, 238, 0.86)', dark: 'rgba(34, 24, 28, 0.82)' },
  '--dsw-alias-button-floating-fill': { light: 'rgba(250, 244, 238, 0.90)', dark: 'rgba(33, 23, 27, 0.86)' },
  '--dsw-alias-button-floating-hover': { light: 'rgba(240, 229, 217, 0.96)', dark: 'rgba(46, 32, 37, 0.94)' },
  '--dsw-alias-button-ghost-active-border': { light: 'rgba(158, 116, 56, 0.44)', dark: 'rgba(216, 182, 128, 0.40)' },
  '--dsw-alias-button-ghost-active-fill': { light: 'rgba(184, 41, 61, 0.11)', dark: 'rgba(214, 56, 75, 0.20)' },
  '--dsw-alias-button-ghost-active-hover': { light: 'rgba(184, 41, 61, 0.17)', dark: 'rgba(214, 56, 75, 0.28)' },
  '--dsw-alias-button-info-fill': { light: '#B8293D', dark: '#D6384B' },
  '--dsw-alias-button-info-hover': { light: '#9E1F31', dark: '#E84A5F' },
  '--dsw-alias-button-tool-bar-fill': { light: 'rgba(52, 35, 39, 0.56)', dark: 'rgba(54, 38, 44, 0.62)' },
  '--dsw-alias-button-tool-bar-fill-invisible': { light: 'rgba(52, 35, 39, 0.34)', dark: 'rgba(32, 22, 26, 0.44)' },
  '--dsw-alias-button-tool-bar-hover': { light: 'rgba(52, 35, 39, 0.70)', dark: 'rgba(72, 48, 56, 0.76)' },
  '--dsw-alias-interactive-bg-hover': { light: 'rgba(184, 41, 61, 0.08)', dark: 'rgba(214, 56, 75, 0.11)' },
  '--dsw-alias-interactive-bg-active': { light: 'rgba(184, 41, 61, 0.14)', dark: 'rgba(214, 56, 75, 0.19)' },
  '--dsw-alias-interactive-bg-hover-accent': { light: 'rgba(184, 41, 61, 0.18)', dark: 'rgba(214, 56, 75, 0.24)' },
  '--dsw-alias-interactive-bg-hover-danger': { light: 'rgba(184, 41, 61, 0.09)', dark: 'rgba(242, 82, 107, 0.16)' },
  '--dsw-alias-interactive-bg-hover-solid': { light: '#E9DDD0', dark: '#2C1F24' },
  '--dsw-alias-switch-thumb': { light: '#FAF4EE', dark: '#F5ECEE' },

  // Cards, menus & tooltips
  '--dsw-alias-card-fill': { light: 'rgba(250, 244, 238, 0.84)', dark: 'rgba(30, 21, 25, 0.78)' },
  '--dsw-alias-card-fill-hover': { light: 'rgba(244, 236, 226, 0.94)', dark: 'rgba(42, 29, 34, 0.88)' },
  '--dsw-alias-card-tile-fill': { light: 'rgba(250, 244, 238, 0.62)', dark: 'rgba(240, 232, 234, 0.05)' },
  '--dsw-menu-surface-fill': { light: 'rgba(250, 244, 238, 0.84)', dark: 'rgba(28, 19, 23, 0.84)' },
  '--dsw-alias-menu-group-header-fill': { light: 'rgba(244, 236, 226, 0.94)', dark: 'rgba(28, 19, 23, 0.94)' },
  '--dsw-specific-menu': { light: 'rgba(250, 244, 238, 0.84)', dark: 'rgba(28, 19, 23, 0.84)' },
  '--dsw-specific-selector': { light: '#EFE4D7', dark: '#261A1E' },
  '--dsw-specific-tip': { light: '#EFE4D7', dark: '#261A1E' },
  '--dsw-alias-tooltip-bg': { light: '#342327', dark: '#2E2025' },
  '--dsw-alias-tooltip-label': { light: '#FAF4EE', dark: '#F5ECEE' },
  '--dsw-alias-tooltip-key-bg': { light: 'rgba(250, 244, 238, 0.16)', dark: 'rgba(245, 236, 238, 0.14)' },
  '--dsw-alias-toast-bg': { light: '#342327', dark: '#2E2025' },
  '--dsw-alias-toast-label': { light: '#FAF4EE', dark: '#F5ECEE' },
  '--dsw-alias-toast-action': { light: '#E8B858', dark: '#E8B858' },
  '--dsw-alias-hovercard-bg': { light: '#2C1D21', dark: '#291C21' },
  '--dsw-alias-hovercard-label-primary': { light: '#FAF4EE', dark: '#F5ECEE' },
  '--dsw-alias-hovercard-label-secondary': { light: '#D8C7CC', dark: '#C7B4BA' },
  '--dsw-alias-hovercard-label-tertiary': { light: '#B59FA6', dark: '#9E8890' },
  '--dsw-alias-hovercard-state-done': { light: '#C084FC', dark: '#C084FC' },
  '--dsw-alias-hovercard-state-error': { light: '#FB7185', dark: '#FB7185' },

  // Semantic crystal colors (Flandre's 7-crystal wing palette)
  '--dsw-alias-link': { light: '#0369A1', dark: '#38BDF8' },
  '--dsw-alias-state-business-primary': { light: '#B8293D', dark: '#E84A5F' },
  '--dsw-alias-state-business-tertiary': { light: 'rgba(184, 41, 61, 0.12)', dark: 'rgba(214, 56, 75, 0.22)' },
  '--dsw-alias-state-done-primary': { light: '#7E22CE', dark: '#A855F7' },
  '--dsw-alias-state-idle-primary': { light: '#B8A69B', dark: '#56434A' },
  '--dsw-alias-state-success-primary': { light: '#1F7A53', dark: '#52B788' },
  '--dsw-alias-state-success-secondary': { light: '#2D9A6A', dark: '#6EE7B7' },
  '--dsw-alias-state-success-tertiary': { light: 'rgba(31, 122, 83, 0.13)', dark: 'rgba(82, 183, 136, 0.18)' },
  '--dsw-alias-state-warn-primary': { light: '#B45309', dark: '#E8B858' },
  '--dsw-alias-state-warn-secondary': { light: 'rgba(180, 83, 9, 0.42)', dark: 'rgba(232, 184, 88, 0.44)' },
  '--dsw-alias-state-warn-tertiary': { light: 'rgba(180, 83, 9, 0.12)', dark: 'rgba(232, 184, 88, 0.16)' },
  '--dsw-alias-state-warn-label': { light: '#9A4809', dark: '#E8B858' },
  '--dsw-alias-state-error-primary': { light: '#C81E35', dark: '#F2526B' },
  '--dsw-alias-state-error-secondary': { light: '#D6384B', dark: '#F2526B' },
  '--dsw-alias-trajectory-accent': { light: '#B8293D', dark: '#E84A5F' },
  '--dsw-alias-chart-messages': { light: '#B8293D', dark: '#E84A5F' },
  '--dsw-alias-chart-tools': { light: '#7E22CE', dark: '#A855F7' },
  '--dsw-alias-chart-system': { light: '#9E7438', dark: '#E8B858' },

  // Code Diff, File Diff & JSON Tree (Trajectory / Tool Inspector / Rightbar Diff)
  '--dsw-alias-code-diff-added': { light: 'rgba(31, 122, 83, 0.11)', dark: 'rgba(82, 183, 136, 0.14)' },
  '--dsw-alias-code-diff-deleted': { light: 'rgba(184, 41, 61, 0.11)', dark: 'rgba(232, 74, 95, 0.15)' },
  '--dsw-alias-file-diff-added-bg': { light: '#E3EFE3', dark: '#1D2E25' },
  '--dsw-alias-file-diff-added-gutter': { light: '#D8E8D9', dark: '#16241D' },
  '--dsw-alias-file-diff-added-marker': { light: '#1B7349', dark: '#52B788' },
  '--dsw-alias-file-diff-deleted-bg': { light: '#F4DFE0', dark: '#351D22' },
  '--dsw-alias-file-diff-deleted-gutter': { light: '#ECD2D4', dark: '#291519' },
  '--dsw-alias-file-diff-deleted-marker': { light: '#A62034', dark: '#F2526B' },
  '--dsw-alias-json-tree-hover': { light: 'rgba(184, 41, 61, 0.055)', dark: 'rgba(240, 232, 234, 0.055)' },
  '--dsw-alias-json-tree-icon': { light: '#614E54', dark: '#A69097' },
  '--dsw-alias-json-tree-keyword': { light: '#1D4ED8', dark: '#7DD3FC' },
  '--dsw-alias-json-tree-number': { light: '#9A4809', dark: '#F4C96B' },
  '--dsw-alias-json-tree-property': { light: '#7E22CE', dark: '#D8B4FE' },
  '--dsw-alias-json-tree-punctuation': { light: '#4A383E', dark: '#D8C7CC' },
  '--dsw-alias-json-tree-string': { light: '#A01D30', dark: '#FDA4AF' },

  // Markdown & code surfaces (translucent to harmonize with Antigravity wallpaper layering)
  '--dsw-alias-markdown-placeholder': { light: '#EAE0D3', dark: '#22181C' },
  '--dsw-alias-markdown-code-block': { light: 'rgba(240, 229, 217, 0.76)', dark: 'rgba(29, 20, 23, 0.74)' },
  '--dsw-alias-markdown-code-block-banner': { light: 'rgba(232, 218, 203, 0.86)', dark: 'rgba(38, 26, 30, 0.84)' },
  '--dsw-alias-markdown-code-segment-selected': { light: '#FAF4EE', dark: '#2E2025' },
  '--dsw-alias-markdown-code-segment-unselected': { light: '#EFE4D7', dark: '#21171B' },
  '--dsw-alias-markdown-inline-code': { light: 'rgba(48, 32, 37, 0.065)', dark: 'rgba(240, 232, 234, 0.08)' },
  '--dsw-alias-markdown-tag': { light: 'rgba(184, 41, 61, 0.10)', dark: 'rgba(214, 56, 75, 0.16)' },
  '--dsw-alias-markdown-citation': { light: 'rgba(158, 116, 56, 0.16)', dark: 'rgba(216, 182, 128, 0.16)' },
  '--dsw-alias-turn-trigger-bg': { light: 'rgba(240, 229, 217, 0.72)', dark: 'rgba(34, 24, 28, 0.72)' },
  '--dsw-alias-turn-trigger-bg-hover': { light: 'rgba(184, 41, 61, 0.10)', dark: 'rgba(214, 56, 75, 0.16)' },

  // Specific surfaces: sidebar, composer input, user prompt bubble
  '--dsw-specific-sidebar-fill': { light: '#ECE1D4', dark: '#181013' },
  '--dsw-specific-sidebar-tint': { light: 'rgba(236, 225, 212, 0.72)', dark: 'rgba(24, 16, 19, 0.74)' },
  '--dsw-specific-sidebar-wash-top': { light: 'rgba(184, 41, 61, 0.06)', dark: 'rgba(232, 74, 95, 0.07)' },
  '--dsw-specific-sidebar-wash-top-clear': { light: 'rgba(184, 41, 61, 0)', dark: 'rgba(232, 74, 95, 0)' },
  '--dsw-specific-sidebar-wash-bottom': { light: 'rgba(158, 116, 56, 0.07)', dark: 'rgba(216, 182, 128, 0.06)' },
  '--dsw-specific-sidebar-wash-bottom-clear': { light: 'rgba(158, 116, 56, 0)', dark: 'rgba(216, 182, 128, 0)' },
  '--dsw-specific-sidebar-glass-fill': { light: 'rgba(250, 244, 238, 0.62)', dark: 'rgba(245, 236, 238, 0.12)' },
  '--dsw-specific-sidebar-glass-hover': { light: 'rgba(250, 244, 238, 0.42)', dark: 'rgba(245, 236, 238, 0.18)' },
  '--dsw-specific-sidebar-glass-collapsed-fill': { light: 'transparent', dark: 'rgba(245, 236, 238, 0.12)' },
  '--dsw-specific-sidebar-glass-collapsed-hover': { light: 'rgba(184, 41, 61, 0.08)', dark: 'rgba(245, 236, 238, 0.18)' },
  '--dsw-specific-sidebar-nav-item-active': { light: 'rgba(184, 41, 61, 0.12)', dark: 'rgba(214, 56, 75, 0.20)' },
  '--dsw-specific-sidebar-nav-item-active-accent': { light: 'rgba(184, 41, 61, 0.18)', dark: 'rgba(214, 56, 75, 0.28)' },
  '--dsw-specific-file-upload-track': { light: 'rgba(158, 116, 56, 0.16)', dark: 'rgba(216, 182, 128, 0.14)' },
  '--dsw-specific-guide-hero': { light: 'rgba(158, 116, 56, 0.34)', dark: 'rgba(216, 182, 128, 0.22)' },
  '--dsw-specific-input-major': { light: '#FAF4EE', dark: '#20161A' },
  '--dsw-specific-login-input': { light: '#FAF4EE', dark: '#1C1316' },
  '--dsw-specific-bubble': { light: 'rgba(184, 41, 61, 0.10)', dark: 'rgba(214, 56, 75, 0.16)' },
  '--dsw-specific-bubble-highlight': { light: 'rgba(184, 41, 61, 0.18)', dark: 'rgba(214, 56, 75, 0.26)' },
  '--dsw-specific-sidebar-right-flash': { light: '#B8293D', dark: '#E8B858' },

  // Native empty-state illustrations (ScheduleEmptyIllustration / TaskManagerPage)
  '--dsw-alias-illustration-background': { light: '#EDE1D3', dark: '#24171D' },
  '--dsw-alias-illustration-backing': { light: '#DFCBB6', dark: '#36222B' },
  '--dsw-alias-illustration-surface': { light: '#FAF4EE', dark: '#2B1B22' },
  '--dsw-alias-illustration-detail': { light: '#A8783E', dark: '#C9A26B' },
  '--dsw-alias-illustration-inset': { light: '#FAF4EE', dark: '#1E1318' },
  '--dsw-alias-illustration-shadow': { light: 'rgba(158, 116, 56, 0.16)', dark: 'rgba(0, 0, 0, 0.36)' },

  // Scrollbars
  '--dsw-alias-scrollbar-bg-l1': { light: 'rgba(184, 41, 61, 0.22)', dark: 'rgba(214, 56, 75, 0.28)' },
  '--dsw-alias-scrollbar-hover-l1': { light: 'rgba(184, 41, 61, 0.44)', dark: 'rgba(214, 56, 75, 0.50)' },
  '--dsw-alias-scrollbar-bg-l2': { light: 'rgba(158, 116, 56, 0.26)', dark: 'rgba(216, 182, 128, 0.26)' },
  '--dsw-alias-scrollbar-hover-l2': { light: 'rgba(158, 116, 56, 0.48)', dark: 'rgba(216, 182, 128, 0.48)' },
})

const FLANDRE_PRISM_COLORS = Object.freeze([
  '#E84A5F',
  '#F28C38',
  '#E8B858',
  '#52B788',
  '#38BDF8',
  '#6366F1',
  '#A855F7',
])

const FLANDRE_SPLASH_PALETTES = Object.freeze({
  dark: ['#D6384B', '#9E1428', '#F2526B', '#730A1A', '#E8B858'],
  light: ['#B8293D', '#8C1426', '#D6384B', '#5E0B18', '#B87A24'],
})
//#endregion

//#region src/config.js
/**
 * dsh-theme-flandre — Settings store & persistence (v0.3).
 *
 * Manages:
 *  - Independent Hero (character showcase) & Active Chat (blood-moon lake / scenery) wallpaper galleries
 *  - Parchment Chibi Flandre companion (idle tea <-> AI thinking magic dual-state) & style switcher
 *  - Antigravity floating layout, 0-100% surface opacity, Gothic ornaments, native DSH slots, and live tuner state
 */

const STORAGE_KEY = 'dsh.theme.flandre.v1'
const PRESET_ANCHOR_KEY = 'dsh.theme.flandre.presetAnchor.v1'
const LAYOUT_WIDTHS_KEY = 'dsh.layout.widths'
const CHAT_CONTENT_WIDTH_KEY = 'dsh.conversation.contentWidth'

const HERO_DARK_PRESETS = [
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

const HERO_LIGHT_PRESETS = [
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

const CHAT_DARK_PRESETS = [
  { id: 'bloodmoon-agy', label: '血月雾湖 · AGY 动态', file: 'chat-dark-bloodmoon-agy.webp', pixel: false },
  { id: 'hall-agy', label: '玫瑰窗大殿 · AGY 动态', file: 'chat-dark-hall-agy.webp', pixel: false },
  { id: 'same-as-hero', label: '跟随首页人物壁纸', file: null, pixel: false },
]

const CHAT_LIGHT_PRESETS = [
  { id: 'hall-agy', label: '玫瑰窗大殿 · AGY 经典', file: 'chat-light-hall-agy.webp', pixel: false },
  { id: 'same-as-hero', label: '跟随首页人物壁纸', file: null, pixel: false },
]

const CHIBI_STYLE_PRESETS = [
  { id: 'chibi-kazu', label: '捧茶端坐 · Kazutake（默认）', idle: 'chibi-idle-kazu.webp', think: 'chibi-think-kazu.webp' },
  { id: 'books-kazu', label: '抱书仰望 · Kazutake', idle: 'chibi-parchment-books.webp', think: 'chibi-think-kazu.webp' },
  { id: 'classic', label: '经典二头身贴纸', idle: 'sticker.webp', think: 'sticker.webp' },
]

const PARCHMENT_CHIBI_PRESETS = [
  { id: 'books-kazu', label: '抱书仰望 · 端立低翼（默认）', idle: 'chibi-parchment-books.webp', think: 'chibi-think-kazu.webp' },
  { id: 'books-stand-kazu', label: '抱书右倾 · 俏皮侧身', idle: 'chibi-parchment-books-stand.webp', think: 'chibi-think-kazu.webp' },
  { id: 'chibi-kazu', label: '捧茶端坐 · Kazutake', idle: 'chibi-idle-kazu.webp', think: 'chibi-think-kazu.webp' },
  { id: 'classic', label: '经典二头身贴纸', idle: 'sticker.webp', think: 'sticker.webp' },
]

const HERO_HEADLINE_DARK_PRESETS = [
  { label: 'U.N. Owen', headline: 'U.N. Owen Was Her?', badge: '495 Years' },
  { label: '亡き王女', headline: 'Septette for the Dead Princess', badge: 'Nocturne' },
  { label: '绯夜红魔馆', headline: '绯夜红魔馆', badge: 'Scarlet' },
  { label: '蓝夜圣殿', headline: 'Scarlet Sanctuary', badge: 'Midnight' },
]

const HERO_HEADLINE_LIGHT_PRESETS = [
  { label: '百年祭', headline: '魔法少女たちの百年祭', badge: 'Afternoon Tea' },
  { label: 'U.N. Owen', headline: 'U.N. Owen Was Her?', badge: 'Scarlet Tea' },
  { label: '午后书屋', headline: '午后红魔馆', badge: 'Patisserie' },
  { label: '晨光回廊', headline: 'Sunlit Colonnade', badge: 'Daylight' },
]

const HERO_QUOTE_DARK_PRESETS = [
  '「细雨漫过红魔馆的夜，今晚想一起玩些什么？」',
  '「来玩吧，今晚的红魔馆只属于我们。」',
  '「七彩的羽翼，为你映亮这一刻的夜色。」',
  '「不许熬夜偷懒哦，芙兰会一直在旁边看着的。」',
]

const HERO_QUOTE_LIGHT_PRESETS = [
  '「四百九十五年的午后，今天想一起玩些什么？」',
  '「午后茶会开始啦，今天有什么好玩的主意？」',
  '「阳光落进回廊的这一刻，灵感也亮起来了。」',
  '「不许偷懒哦，芙兰会陪你把今天写完的。」',
]

const PLACEHOLDER_DARK_PRESETS = [
  '雨夜的红魔馆里想和芙兰玩什么呢？描述想法，或输入 / 指令、@ 引用文件…',
  '在红魔馆地下室写下你的灵感，/ 指令、@ 文件或对话…',
  '七彩水晶点亮夜色了，今晚想一起构建什么？',
]

const PLACEHOLDER_LIGHT_PRESETS = [
  '午后茶会开始了，想和芙兰一起构建什么？输入 / 指令、@ 引用文件…',
  '在阳光回廊写下你的想法，/ 指令、@ 文件或对话…',
  '四百九十五年的午后开始了，今天想和芙兰玩点什么？',
]

const ATMOSPHERE_PRESETS = Object.freeze([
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

function getAtmospherePresetPatch(presetId, isDark) {
  const preset = ATMOSPHERE_PRESETS.find((x) => x.id === presetId)
  if (!preset) return null
  return isDark ? { ...preset.dark } : { ...preset.light }
}

function detectAtmospherePreset(settings, isDark) {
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

const DEFAULT_SETTINGS = Object.freeze({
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

function sanitizeSettings(raw) {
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

function createThemeStore() {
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
//#endregion

//#region src/styles.js
/**
 * dsh-theme-flandre — Declarative stylesheet generator (v0.3.0).
 *
 * 85% Antigravity floating skeleton × 15% Scarlet Devil Mansion Gothic craft:
 *  1. Full-window dual-mode viewport wallpaper + Antigravity floating rounded frosted sidebar
 *  2. True viewport bottom feather above floating rounded Composer card ([data-composer-card])
 *  3. Complete Qmarkdownx Gothic-Victorian zero-request SVG ornaments (4.1–4.7):
 *     - Sidebar 48x48 damask + 4.2 gradient gold-crimson 45deg diamond divider
 *     - Active Chat parchment reading column ([data-chat-flow]) 28x28 Victorian corners + grain
 *     - 0%-25% low-opacity technical block readability floor (code blocks, tables, thinking, tool calls)
 *     - Hero winged quote pill (48x7px wings) + floating Composer 20x20 compact corners + Tuner filigree
 *     - View tabs active diamond + trailing wing + 3-color jewel stats separators
 *     - Markdown prose echoes (H1/H2, crimson-purple blockquote, diamond <hr>, code block prism banner, tables)
 *  4. B1 24px Scarlet Devil Mansion bottom bar (shell.bottom) & B2 Vector 7-color crystal wing brand crest
 *  5. Top 2px prism bar (streaming ambient glow + completion sweep), semantic cursor protection,
 *     pixel Flandre companion, Scarlet wine splash, rightbar-avoiding floating live tuner
 */

function svgDataUri(svgMarkup) {
  const encoded = svgMarkup
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    .trim()
    .replace(/</g, '%3C')
    .replace(/>/g, '%3E')
    .replace(/#/g, '%23')
  return `url("data:image/svg+xml,${encoded}")`
}

function buildMirrorCorners(innerSvg, size) {
  const wrap = (body) =>
    svgDataUri(
      `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 ${size} ${size}' fill='none'>${body}</svg>`,
    )
  return {
    tl: wrap(innerSvg),
    tr: wrap(`<g transform='translate(${size},0) scale(-1,1)'>${innerSvg}</g>`),
    bl: wrap(`<g transform='translate(0,${size}) scale(1,-1)'>${innerSvg}</g>`),
    br: wrap(`<g transform='translate(${size},${size}) scale(-1,-1)'>${innerSvg}</g>`),
  }
}

function buildGothicSvgs(primaryHex, secondaryHex, isDark) {
  const pOp = isDark ? '0.72' : '0.68'
  const sOp = isDark ? '0.52' : '0.48'
  const curlOp = isDark ? '0.58' : '0.54'
  const diamOp = isDark ? '0.66' : '0.62'

  const damask = svgDataUri(
    `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48' fill='none'>`
    + `<path d='M24 1L47 24L24 47L1 24Z' stroke='${primaryHex}' stroke-width='${isDark ? '0.9' : '0.95'}'/>`
    + `<path d='M24 10L38 24L24 38L10 24Z' stroke='${primaryHex}' stroke-width='${isDark ? '0.65' : '0.68'}'/>`
    + `<path d='M24 18.5L29.5 24L24 29.5L18.5 24Z' fill='${primaryHex}' fill-opacity='${isDark ? '0.46' : '0.48'}'/>`
    + `<path d='M0 7A7 7 0 0 0 7 0M41 0A7 7 0 0 0 48 7M48 41A7 7 0 0 0 41 48M7 48A7 7 0 0 0 0 41' stroke='${primaryHex}' stroke-width='${isDark ? '0.68' : '0.7'}'/>`
    + `<circle cx='24' cy='1.5' r='1.15' fill='${primaryHex}'/><circle cx='46.5' cy='24' r='1.15' fill='${primaryHex}'/>`
    + `<circle cx='24' cy='46.5' r='1.15' fill='${primaryHex}'/><circle cx='1.5' cy='24' r='1.15' fill='${primaryHex}'/>`
    + `</svg>`,
  )

  // Full 28x28 Victorian scrollwork corner (Active Chat parchment column)
  const cornerInner =
    `<path d='M0.8 27.2V9.5C0.8 4.7 4.7 0.8 9.5 0.8H27.2' stroke='${primaryHex}' stroke-opacity='${pOp}' stroke-width='1.1'/>`
    + `<path d='M4.6 22.2V11.2C4.6 7.55 7.55 4.6 11.2 4.6H22.2' stroke='${secondaryHex}' stroke-opacity='${sOp}' stroke-width='0.85'/>`
    + `<path d='M4.6 17.4C4.6 14.8 7.4 14.2 8.2 15.8C8.8 17 7.3 18.1 6.5 17.1' stroke='${primaryHex}' stroke-opacity='${curlOp}' stroke-width='0.82' stroke-linecap='round'/>`
    + `<path d='M17.4 4.6C14.8 4.6 14.2 7.4 15.8 8.2C17 8.8 18.1 7.3 17.1 6.5' stroke='${primaryHex}' stroke-opacity='${curlOp}' stroke-width='0.82' stroke-linecap='round'/>`
    + `<path d='M8.8 12.6C8.8 10 10 8.8 12.6 8.8' stroke='${primaryHex}' stroke-opacity='0.56' stroke-width='0.78' stroke-linecap='round'/>`
    + `<path d='M6.4 4.5L8.3 6.4L6.4 8.3L4.5 6.4Z' fill='${primaryHex}' fill-opacity='${diamOp}'/>`
    + `<circle cx='0.8' cy='25.5' r='1' fill='${primaryHex}' fill-opacity='0.58'/>`
    + `<circle cx='25.5' cy='0.8' r='1' fill='${primaryHex}' fill-opacity='0.58'/>`

  // Compact 22x22 Victorian corner tailored for rounded floating cards (Composer & Tuner)
  const cornerCompactInner =
    `<path d='M0.8 21.2V11.2C0.8 5.45 5.45 0.8 11.2 0.8H21.2' stroke='${primaryHex}' stroke-opacity='${pOp}' stroke-width='1.05'/>`
    + `<path d='M4.4 17.6V11.8C4.4 7.7 7.7 4.4 11.8 4.4H17.6' stroke='${secondaryHex}' stroke-opacity='${sOp}' stroke-width='0.78'/>`
    + `<path d='M7.2 5.4L8.8 7L7.2 8.6L5.6 7Z' fill='${primaryHex}' fill-opacity='${diamOp}'/>`
    + `<circle cx='0.8' cy='19.8' r='0.85' fill='${primaryHex}' fill-opacity='0.55'/>`
    + `<circle cx='19.8' cy='0.8' r='0.85' fill='${primaryHex}' fill-opacity='0.55'/>`

  // Qmarkdownx 4.5 signature 48x7px fading gold-crimson diamond wings
  const wingL = svgDataUri(
    `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='7' viewBox='0 0 48 7' fill='none'>`
    + `<defs><linearGradient id='g' x1='0' y1='0' x2='39' y2='0' gradientUnits='userSpaceOnUse'>`
    + `<stop offset='0' stop-color='${primaryHex}' stop-opacity='0'/>`
    + `<stop offset='0.55' stop-color='${secondaryHex}' stop-opacity='${isDark ? '0.52' : '0.48'}'/>`
    + `<stop offset='1' stop-color='${primaryHex}' stop-opacity='${isDark ? '0.76' : '0.72'}'/>`
    + `</linearGradient></defs>`
    + `<line x1='0' y1='3.5' x2='39' y2='3.5' stroke='url(#g)' stroke-width='1'/>`
    + `<path d='M43.5 1L46 3.5L43.5 6L41 3.5Z' stroke='${primaryHex}' stroke-opacity='${isDark ? '0.76' : '0.72'}' stroke-width='0.95'/>`
    + `</svg>`,
  )

  const wingR = svgDataUri(
    `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='7' viewBox='0 0 48 7' fill='none'>`
    + `<defs><linearGradient id='g' x1='48' y1='0' x2='9' y2='0' gradientUnits='userSpaceOnUse'>`
    + `<stop offset='0' stop-color='${primaryHex}' stop-opacity='0'/>`
    + `<stop offset='0.55' stop-color='${secondaryHex}' stop-opacity='${isDark ? '0.52' : '0.48'}'/>`
    + `<stop offset='1' stop-color='${primaryHex}' stop-opacity='${isDark ? '0.76' : '0.72'}'/>`
    + `</linearGradient></defs>`
    + `<line x1='9' y1='3.5' x2='48' y2='3.5' stroke='url(#g)' stroke-width='1'/>`
    + `<path d='M4.5 1L7 3.5L4.5 6L2 3.5Z' stroke='${primaryHex}' stroke-opacity='${isDark ? '0.76' : '0.72'}' stroke-width='0.95'/>`
    + `</svg>`,
  )

  return {
    damask,
    corners: buildMirrorCorners(cornerInner, 28),
    cornersCompact: buildMirrorCorners(cornerCompactInner, 22),
    wingL,
    wingR,
  }
}

// Static paper grain tile is served via --fl-grain-tile (pre-baked 128x128 grain.webp, zero runtime feTurbulence!)

function buildWatermarkWingSvg(strokeHex, opacity) {
  return svgDataUri(
    `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='56' viewBox='0 0 120 56' fill='none' opacity='${opacity}'>`
    + `<path d='M8 22C24 10 42 15 60 28C78 15 96 10 112 22' stroke='${strokeHex}' stroke-width='1.5' stroke-linecap='round'/>`
    + `<path d='M20 22L24 34L20 41L16 34Z' fill='#38BDF8'/><path d='M33 20L37 33L33 40L29 33Z' fill='#52B788'/>`
    + `<path d='M46 24L49.5 35L46 41L42.5 35Z' fill='#E8B858'/>`
    + `<path d='M60 15L65 27L60 44L55 27Z' fill='#E84A5F' stroke='${strokeHex}' stroke-width='0.9'/>`
    + `<path d='M74 24L77.5 35L74 41L70.5 35Z' fill='#F28C38'/><path d='M87 20L91 33L87 40L83 33Z' fill='#A855F7'/>`
    + `<path d='M100 22L104 34L100 41L96 34Z' fill='#6FA9D8'/>`
    + `<circle cx='60' cy='8.5' r='2' fill='${strokeHex}'/>`
    + `</svg>`,
  )
}

// 6-frame Scarlet Devil Mansion 3-bat perspective flock sprite sheet (144x22, 6 x 24x22 frames).
// Minimalist stylized bat silhouettes + glowing eyes in 3 depth planes (large right, medium left, tiny top-center-right),
// flapping in staggered phases on the GPU compositor via translate3d + steps(6, end).
function buildRunningBatSpriteSvg(isDark) {
  const fill = isDark ? '#E84A5F' : '#9E1E32'
  const eyeColor = isDark ? '#FFF3C8' : '#FFF8E2'

  // Six clean minimalist iconic bat silhouette poses centered at (0, 0): [bobY, pathD]
  const poses = [
    [0.8, 'M0,-2.0 L-1.2,-3.7 L-1.6,-1.5 C-3.2,-2.2 -5.0,-3.8 -6.6,-5.0 C-5.8,-2.2 -5.4,-0.6 -4.6,0.6 C-3.4,0.0 -2.4,0.6 -1.8,1.7 C-1.0,1.4 -0.4,2.1 0,3.1 C0.4,2.1 1.0,1.4 1.8,1.7 C2.4,0.6 3.4,0.0 4.6,0.6 C5.4,-0.6 5.8,-2.2 6.6,-5.0 C5.0,-3.8 3.2,-2.2 1.6,-1.5 L1.2,-3.7 Z'],
    [0.3, 'M0,-2.0 L-1.2,-3.7 L-1.6,-1.5 C-3.5,-2.5 -5.8,-2.9 -7.4,-2.4 C-6.0,-0.4 -5.2,0.8 -4.4,1.7 C-3.2,0.8 -2.3,1.1 -1.7,2.1 C-0.9,1.6 -0.4,2.2 0,3.1 C0.4,2.2 0.9,1.6 1.7,2.1 C2.3,1.1 3.2,0.8 4.4,1.7 C5.2,0.8 6.0,-0.4 7.4,-2.4 C5.8,-2.9 3.5,-2.5 1.6,-1.5 L1.2,-3.7 Z'],
    [0.0, 'M0,-2.0 L-1.2,-3.7 L-1.6,-1.5 C-3.8,-2.5 -6.2,-2.0 -7.8,-0.2 C-6.1,0.8 -5.1,1.6 -4.4,2.4 C-3.2,1.2 -2.2,1.4 -1.6,2.3 C-0.9,1.7 -0.4,2.2 0,3.1 C0.4,2.2 0.9,1.7 1.6,2.3 C2.2,1.4 3.2,1.2 4.4,2.4 C5.1,1.6 6.1,0.8 7.8,-0.2 C6.2,-2.0 3.8,-2.5 1.6,-1.5 L1.2,-3.7 Z'],
    [-0.5, 'M0,-2.0 L-1.2,-3.7 L-1.6,-1.5 C-3.6,-1.5 -5.8,-0.1 -7.0,2.4 C-5.4,2.0 -4.5,2.5 -3.9,3.2 C-2.8,1.9 -2.0,2.0 -1.5,2.6 C-0.8,1.9 -0.4,2.3 0,3.1 C0.4,2.3 0.8,1.9 1.5,2.6 C2.0,2.0 2.8,1.9 3.9,3.2 C4.5,2.5 5.4,2.0 7.0,2.4 C5.8,-0.1 3.6,-1.5 1.6,-1.5 L1.2,-3.7 Z'],
    [-0.8, 'M0,-2.0 L-1.2,-3.7 L-1.6,-1.5 C-3.2,-0.8 -4.7,1.2 -5.2,4.0 C-4.0,2.9 -3.4,3.2 -2.9,3.7 C-2.2,2.4 -1.6,2.3 -1.2,2.8 C-0.7,2.1 -0.3,2.4 0,3.1 C0.3,2.4 0.7,2.1 1.2,2.8 C1.6,2.3 2.2,2.4 2.9,3.7 C3.4,3.2 4.0,2.9 5.2,4.0 C4.7,1.2 3.2,-0.8 1.6,-1.5 L1.2,-3.7 Z'],
    [-0.2, 'M0,-2.0 L-1.2,-3.7 L-1.6,-1.5 C-3.3,-2.2 -5.2,-2.2 -6.6,-1.2 C-5.4,0.3 -4.6,1.2 -3.9,2.0 C-2.9,1.1 -2.1,1.3 -1.6,2.2 C-0.9,1.7 -0.4,2.2 0,3.1 C0.4,2.2 0.9,1.7 1.6,2.2 C2.1,1.3 2.9,1.1 3.9,2.0 C4.6,1.2 5.4,0.3 6.6,-1.2 C5.2,-2.2 3.3,-2.2 1.6,-1.5 L1.2,-3.7 Z'],
  ]

  // 3 perspective flock bats: [cx, cy, scale, rotDeg, opacity, phaseOffset, eyeR]
  const flock = [
    [12.2, 4.3, 0.42, -12, 0.72, 4, 0.62],  // Tiny distant top-center-right bat
    [4.7, 10.1, 0.56, 10, 0.86, 2, 0.54],   // Medium mid-left bat
    [16.1, 15.1, 0.92, -7, 1.0, 0, 0.46],   // Large foreground right bat
  ]

  const cells = Array.from({ length: 6 }, (_, frameIdx) => {
    const ox = frameIdx * 24
    const bats = flock.map(([cx, cy, sc, rot, op, phase, eyeR]) => {
      const [bob, d] = poses[(frameIdx + phase) % 6]
      const y = Number((cy + bob * sc).toFixed(2))
      return (
        `<g transform='translate(${cx} ${y}) rotate(${rot}) scale(${sc})' opacity='${op}'>`
        + `<path d='${d}' fill='${fill}'/>`
        + `<circle cx='-0.68' cy='-0.65' r='${eyeR}' fill='${eyeColor}'/>`
        + `<circle cx='0.68' cy='-0.65' r='${eyeR}' fill='${eyeColor}'/>`
        + `</g>`
      )
    }).join('')
    return `<g transform='translate(${ox} 0)'>${bats}</g>`
  }).join('')

  return svgDataUri(
    `<svg xmlns='http://www.w3.org/2000/svg' width='144' height='22' viewBox='0 0 144 22' fill='none'>`
    + cells
    + `</svg>`,
  )
}

const WATERMARK_DARK_URI = buildWatermarkWingSvg('#d8b680', '0.16')
const WATERMARK_LIGHT_URI = buildWatermarkWingSvg('#9e7438', '0.14')
const BAT_SPRITE_DARK_URI = buildRunningBatSpriteSvg(true)
const BAT_SPRITE_LIGHT_URI = buildRunningBatSpriteSvg(false)

const DARK_SVG = buildGothicSvgs('#d8b680', '#d64456', true)
const LIGHT_SVG = buildGothicSvgs('#9e7438', '#b8293d', false)

const PRISM_STOPS = [...FLANDRE_PRISM_COLORS, FLANDRE_PRISM_COLORS[0]]
  .map((c, idx, arr) => `${c} ${Math.round((idx / (arr.length - 1)) * 100)}%`)
  .join(', ')

function buildFontFaceCss(fonts) {
  if (!fonts || typeof fonts !== 'object') return ''
  const blocks = []
  if (fonts.jakarta) {
    blocks.push(`@font-face {
  font-family: 'Flandre Jakarta';
  font-style: normal;
  font-weight: 200 800;
  font-display: swap;
  src: url("${fonts.jakarta}") format('woff2');
  unicode-range: U+000D, U+0020-007E, U+00A0-00AC, U+00AE-00FF, U+0131, U+0152-0153, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215;
}`)
  }
  if (fonts.cormorant) {
    blocks.push(`@font-face {
  font-family: 'Flandre Serif';
  font-style: normal;
  font-weight: 300 700;
  font-display: swap;
  src: url("${fonts.cormorant}") format('woff2');
  unicode-range: U+0020-007E, U+00A0-00B4, U+00B6-00FF, U+0131, U+0152-0153, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212;
}`)
  }
  if (fonts.cormorantItalic) {
    blocks.push(`@font-face {
  font-family: 'Flandre Serif';
  font-style: italic;
  font-weight: 300 700;
  font-display: swap;
  src: url("${fonts.cormorantItalic}") format('woff2');
  unicode-range: U+0020-007E, U+00A0-00B4, U+00B6-00FF, U+0131, U+0152-0153, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212;
}`)
  }
  if (fonts.mono) {
    blocks.push(`@font-face {
  font-family: 'Flandre Mono';
  font-style: normal;
  font-weight: 100 800;
  font-display: swap;
  src: url("${fonts.mono}") format('woff2');
  unicode-range: U+000D, U+0020-007E, U+00A0-00FF, U+0131, U+0152-0153, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215;
}`)
  }
  return blocks.join('\n\n')
}

// Material 3 Spacing System (8px baseline grid + 4px sub-grid)
const M3_SPACE_TOKENS = `
  --fl-space-1: 4px;
  --fl-space-2: 8px;
  --fl-space-3: 12px;
  --fl-space-4: 16px;
  --fl-space-5: 20px;
  --fl-space-6: 24px;
  --fl-space-8: 32px;
`.trim()

// Material 3 Expressive (desktop-calibrated) dual-track motion tokens:
// - Spatial springs (position, scale, shape morph) via exact closed-form damped harmonic oscillator CSS linear()
// - Effects springs (opacity, color, tint, shadow) critically damped (damping = 1.0, zero overshoot)
const M3_MOTION_TOKENS = `
  --fl-spring-spatial-fast: linear(0, 0.0865, 0.2742, 0.4854, 0.6759, 0.8258, 0.9312, 0.9969, 1.0316, 1.0448, 1.0447, 1.0377, 1.0281, 1.0187, 1.0109, 1.0051, 1.0013, 0.9991, 0.9981, 0.9979, 1);
  --fl-spring-spatial-default: linear(0, 0.0708, 0.2261, 0.4055, 0.5745, 0.7165, 0.8264, 0.9057, 0.9588, 0.9917, 1.0098, 1.018, 1.0199, 1.0184, 1.0152, 1.0117, 1.0083, 1.0055, 1.0034, 1.0018, 1);
  --fl-dur-spatial-fast: 310ms;
  --fl-dur-spatial-default: 410ms;
  --fl-ease-effects-fast: cubic-bezier(0.31, 0.94, 0.34, 1);
  --fl-ease-effects-default: cubic-bezier(0.34, 0.80, 0.34, 1);
  --fl-dur-effects-fast: 140ms;
  --fl-dur-effects-default: 200ms;
`.trim()

function buildStaticThemeCss(fonts) {
  const R = 'html[data-flandre-theme="1"]'
  const ORN = 'html[data-flandre-theme="1"][data-flandre-ornaments="1"]'
  // O(1) root attribute selectors (eliminates expensive root-level :has(body...) invalidation during streaming!)
  const DARK = `${R}[data-flandre-scheme="dark"]`
  const LIGHT = `${R}[data-flandre-scheme="light"]`
  const FONT_FACES = buildFontFaceCss(fonts)

  return `
/* ==========================================================================
 * dsh-theme-flandre — Antigravity Floating Layout × Scarlet Devil Mansion
 * ========================================================================== */

${FONT_FACES}

${R} {
  ${M3_SPACE_TOKENS}
  ${M3_MOTION_TOKENS}
  --fl-font-sans: 'Flandre Jakarta', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Noto Sans SC', 'Hiragino Sans GB', 'Segoe UI', 'Microsoft YaHei', sans-serif;
  --fl-font-serif: 'Flandre Serif', 'Cormorant Garamond', 'Palatino Linotype', 'Palatino', 'Book Antiqua', 'Georgia', 'Noto Serif SC', 'Source Han Serif SC', 'Noto Serif CJK SC', 'Songti SC', 'STSong', 'Yu Mincho', 'Hiragino Mincho ProN', serif;
  --fl-font-mono: 'Flandre Mono', 'JetBrains Mono', 'Cascadia Code', 'SF Mono', 'Fira Code', Consolas, 'Liberation Mono', Menlo, 'PingFang SC', 'Microsoft YaHei';
  --fl-accent: #B8293D;
  --fl-accent-soft: rgba(184, 41, 61, 0.14);
  --fl-orn-primary: rgba(158, 116, 56, 0.44);
  --fl-orn-primary-soft: rgba(158, 116, 56, 0.24);
  --fl-orn-diamond: rgba(158, 116, 56, 0.64);
  --fl-orn-secondary: rgba(184, 41, 61, 0.40);
  --fl-orn-frame: rgba(158, 116, 56, 0.20);
  --fl-orn-inset: rgba(158, 116, 56, 0.12);
  --fl-orn-pattern-opacity: 0.088;
  --fl-orn-detail-opacity: 0.92;
  --fl-jewel-1: #B8293D;
  --fl-jewel-2: #9E7438;
  --fl-jewel-3: #497FAE;
  --fl-ver-ink: #6E4B19;
  --fl-ui-muted: #564249;
  --fl-paper-base: #FAF4EE;
  --fl-sidebar-base: #ECE1D4;
  --fl-composer-base: #FAF4EE;
  --fl-wash-base: #F4ECE2;
  --fl-bottom-scrim-rgb: 239, 228, 215;
  --fl-card-shadow: rgba(38, 26, 29, 0.11);
  --fl-card-ring: rgba(158, 116, 56, 0.10);
  --fl-prism-line: linear-gradient(90deg, transparent 0%, rgba(184, 66, 84, 0.30) 22%, rgba(168, 124, 56, 0.38) 50%, rgba(73, 127, 174, 0.28) 78%, transparent 100%);
  --fl-heading: #B8293D;
  --fl-inline-code-ink: #523239;
  --fl-quote-bar: #7E22CE;
  --fl-quote-bg: rgba(126, 34, 206, 0.065);
  --fl-tech-floor-bg: rgba(250, 244, 238, 0.84);
  --fl-perm-ro: #15804E;
  --fl-perm-ww: #1D6FA8;
  --fl-perm-ar: #C86B0A;
  --fl-perm-fa: #C8233E;
  --fl-damask: ${LIGHT_SVG.damask};
  --fl-corner-tl: ${LIGHT_SVG.corners.tl};
  --fl-corner-tr: ${LIGHT_SVG.corners.tr};
  --fl-corner-bl: ${LIGHT_SVG.corners.bl};
  --fl-corner-br: ${LIGHT_SVG.corners.br};
  --fl-corner-sm-tl: ${LIGHT_SVG.cornersCompact.tl};
  --fl-corner-sm-tr: ${LIGHT_SVG.cornersCompact.tr};
  --fl-corner-sm-bl: ${LIGHT_SVG.cornersCompact.bl};
  --fl-corner-sm-br: ${LIGHT_SVG.cornersCompact.br};
  --fl-wing-l: ${LIGHT_SVG.wingL};
  --fl-wing-r: ${LIGHT_SVG.wingR};
  --fl-bat-sprite: ${BAT_SPRITE_LIGHT_URI};
}

/* Plan A (Editorial AGY) & Plan B (Literary): override DSH's fallback font defaults while strictly respecting any user-configured DSH text/code font (--dsh-font-family-text / --dsh-font-family-code) */
${R}:not([data-flandre-font="native"]) {
  --dsh-font-family-text-default: var(--fl-font-sans);
  --dsh-font-family-code-default: var(--fl-font-mono);
  --dsw-font-family: var(--dsh-font-family-text, var(--fl-font-sans)), var(--fl-font-sans);
  --ds-font-family-code: var(--dsh-font-family-code, var(--fl-font-mono)), var(--fl-font-mono);
}

/* Literary Parchment mode: flat tag-bucketed selectors (zero universal-bucket rightmost :is() during Shiki streaming!) */
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] h1,
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] h2,
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] h3 {
  font-family: var(--fl-font-serif);
  font-weight: 600;
  font-variant-numeric: lining-nums;
  letter-spacing: 0.02em;
}

${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] blockquote,
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] blockquote p,
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] blockquote li {
  font-family: var(--fl-font-serif);
  font-variant-numeric: lining-nums;
  letter-spacing: 0.015em;
}

${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] p,
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] li,
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] td,
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] th,
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] dd,
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] dt,
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] h4,
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] h5,
${R}[data-flandre-font="literary"] [data-phase="active"] [data-chat-group-part="response"] h6 {
  font-family: var(--fl-font-serif);
  font-variant-numeric: lining-nums;
  letter-spacing: 0.012em;
}

${DARK} {
  --fl-accent: #E84A5F;
  --fl-accent-soft: rgba(214, 56, 75, 0.22);
  --fl-orn-primary: rgba(216, 182, 128, 0.44);
  --fl-orn-primary-soft: rgba(216, 182, 128, 0.22);
  --fl-orn-diamond: rgba(216, 182, 128, 0.66);
  --fl-orn-secondary: rgba(214, 68, 86, 0.48);
  --fl-orn-frame: rgba(216, 182, 128, 0.18);
  --fl-orn-inset: rgba(216, 182, 128, 0.10);
  --fl-orn-pattern-opacity: 0.072;
  --fl-orn-detail-opacity: 0.92;
  --fl-jewel-1: #D64456;
  --fl-jewel-2: #D8B680;
  --fl-jewel-3: #6FA9D8;
  --fl-ver-ink: #E2C591;
  --fl-ui-muted: #B7A2A8;
  --fl-paper-base: #1B1316;
  --fl-sidebar-base: #181013;
  --fl-composer-base: #21171B;
  --fl-wash-base: #140E10;
  --fl-bottom-scrim-rgb: 14, 8, 10;
  --fl-card-shadow: rgba(6, 2, 4, 0.50);
  --fl-card-ring: rgba(0, 0, 0, 0.24);
  --fl-prism-line: linear-gradient(90deg, transparent 0%, rgba(216, 90, 106, 0.38) 22%, rgba(216, 178, 114, 0.46) 50%, rgba(111, 169, 216, 0.34) 78%, transparent 100%);
  --fl-heading: #E84A5F;
  --fl-inline-code-ink: #E6D5C9;
  --fl-quote-bar: #A855F7;
  --fl-quote-bg: rgba(168, 85, 247, 0.09);
  --fl-tech-floor-bg: rgba(20, 13, 17, 0.80);
  --fl-perm-ro: #52D196;
  --fl-perm-ww: #56BDF5;
  --fl-perm-ar: #F59E0B;
  --fl-perm-fa: #FF4D6D;
  --fl-damask: ${DARK_SVG.damask};
  --fl-corner-tl: ${DARK_SVG.corners.tl};
  --fl-corner-tr: ${DARK_SVG.corners.tr};
  --fl-corner-bl: ${DARK_SVG.corners.bl};
  --fl-corner-br: ${DARK_SVG.corners.br};
  --fl-corner-sm-tl: ${DARK_SVG.cornersCompact.tl};
  --fl-corner-sm-tr: ${DARK_SVG.cornersCompact.tr};
  --fl-corner-sm-bl: ${DARK_SVG.cornersCompact.bl};
  --fl-corner-sm-br: ${DARK_SVG.cornersCompact.br};
  --fl-wing-l: ${DARK_SVG.wingL};
  --fl-wing-r: ${DARK_SVG.wingR};
  --fl-bat-sprite: ${BAT_SPRITE_DARK_URI};
  --shiki-token-keyword: #F2526B;
  --shiki-token-string: #F28C38;
  --shiki-token-string-expression: #52B788;
  --shiki-token-constant: #38BDF8;
  --shiki-token-function: #C084FC;
  --shiki-token-parameter: #E8B858;
  --shiki-token-comment: #7D676E;
  --shiki-token-link: #38BDF8;
}

/* Ornament strength tiers (轻 / 中 / 浓) */
${R}[data-flandre-ornament-strength="subtle"] {
  --fl-orn-pattern-opacity: 0.056;
  --fl-orn-detail-opacity: 0.66;
}
${DARK}[data-flandre-ornament-strength="subtle"] {
  --fl-orn-pattern-opacity: 0.044;
  --fl-orn-detail-opacity: 0.66;
}
${R}[data-flandre-ornament-strength="rich"] {
  --fl-orn-pattern-opacity: 0.122;
  --fl-orn-detail-opacity: 1;
  --fl-orn-frame: rgba(158, 116, 56, 0.30);
  --fl-orn-primary: rgba(158, 116, 56, 0.58);
}
${DARK}[data-flandre-ornament-strength="rich"] {
  --fl-orn-pattern-opacity: 0.105;
  --fl-orn-detail-opacity: 1;
  --fl-orn-frame: rgba(216, 182, 128, 0.28);
  --fl-orn-primary: rgba(216, 182, 128, 0.58);
}

/* Shiki 7-color crystal syntax palette (Light) */
${LIGHT} {
  --shiki-token-keyword: #B8293D;
  --shiki-token-string: #B45309;
  --shiki-token-string-expression: #1F7A53;
  --shiki-token-constant: #0369A1;
  --shiki-token-function: #7E22CE;
  --shiki-token-parameter: #9A4809;
  --shiki-token-comment: #8D787E;
  --shiki-token-link: #0369A1;
}

/* ── 1. Top 2px 7-color Crystal Prism Bar (Zero 240Hz Streaming Overhead; 200% Width Only During 1s Completion Sweep!) ── */
.fl-prism-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  pointer-events: none;
  contain: strict;
  z-index: 9999;
  background: linear-gradient(90deg, ${PRISM_STOPS});
  opacity: 0.86;
  transition: opacity var(--fl-dur-effects-default) var(--fl-ease-effects-default);
}

.fl-prism-bar[data-visible="0"] {
  display: none;
}

.fl-prism-bar[data-streaming="1"] {
  opacity: 1;
}

.fl-prism-bar[data-sweeping="1"] {
  width: 200%;
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
  will-change: transform;
}

/* ── 2. AGY Unified Scarlet Shell Frame (Left + Top + Right) × Inset Rounded-Left Conversation Canvas ── */
${R} body {
  position: relative;
  z-index: 0;
  background: var(--fl-sidebar-base) !important;
}

${R} #root {
  position: relative;
}

/* Unified seamless shell background connecting Left Sidebar, Top Header Bar, Right Sidebar & Bottom Bar */
${R} [data-fl-app-frame="1"],
${R} [data-phase="hero"],
${R} [data-phase="active"] {
  background: var(--fl-sidebar-base) !important;
}

${R} [data-phase="hero"],
${R} [data-phase="active"] {
  position: relative;
  isolation: isolate;
}

/* Continuous 48x48 Gothic damask across Top Title Bar & corner wedges around the inset conversation canvas */
${ORN} [data-phase="hero"]::before,
${ORN} [data-phase="active"]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  user-select: none;
  opacity: var(--fl-orn-pattern-opacity);
  background-image: var(--fl-damask);
  background-size: 48px 48px;
  background-repeat: repeat;
}

/* Global full-page panels (Plugins / Schedules) adopt the same inset left-rounded AGY canvas geometry */
${R}[data-flandre-floating-sidebar="1"] [data-global-panel="true"] {
  margin: 10px 0 4px 0;
  border-radius: 14px 0 0 14px;
  border-top: 1px solid var(--fl-orn-primary-soft);
  border-left: 1px solid var(--fl-orn-primary-soft);
  border-bottom: 1px solid var(--fl-orn-primary-soft);
  background: var(--fl-paper-base);
  overflow: hidden;
  box-shadow: inset 0 1px 0 var(--fl-orn-inset);
}

/* The Inset Conversation Viewport: framed by Left Sidebar + Top Title Bar + Right Sidebar!
   Performance-critical: keep [data-conversation-content] free of border-radius + overflow:hidden clipping
   so Chromium uses fast rectangular HitTest & Paint culling during rapid long-chat scrolling (+24 FPS, -40ms HitTest).
   The crisp 14px 0 0 14px rounded-left geometry lives on the isolated .fl-canvas-wallpaper layer + pointer-events:none frame ::after! */
${R} [data-conversation-content][data-conversation-variant="main"] {
  position: relative;
  isolation: isolate;
  z-index: 1;
  background: var(--fl-wash-base) !important;
}

${R}[data-flandre-floating-sidebar="1"] [data-conversation-content][data-conversation-variant="main"] {
  margin: 0 0 4px 0;
}

${R}[data-flandre-floating-sidebar="1"][data-flandre-wallpaper="1"] [data-conversation-content][data-conversation-variant="main"] {
  background: var(--fl-sidebar-base) !important;
}

${R}[data-flandre-floating-sidebar="1"] [data-conversation-content][data-conversation-variant="main"]::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 8;
  pointer-events: none;
  border-radius: 14px 0 0 14px;
  border-top: 1px solid var(--fl-orn-primary-soft);
  border-left: 1px solid var(--fl-orn-primary-soft);
  border-bottom: 1px solid var(--fl-orn-primary-soft);
  border-right: none;
  box-shadow:
    inset 0 1px 0 var(--fl-orn-inset),
    inset 1px 0 0 var(--fl-orn-inset);
}

/* Wallpaper canvas lives directly inside [data-conversation-content] and owns the 14px 0 0 14px rounded-left clip on its own contain:strict GPU layer. */
.fl-canvas-wallpaper {
  position: absolute;
  inset: 0;
  z-index: 0;
  contain: strict;
  isolation: isolate;
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
  pointer-events: none;
  overflow: hidden;
  user-select: none;
  border-radius: 0;
  background: var(--fl-wash-base);
}

${R}[data-flandre-floating-sidebar="1"] .fl-canvas-wallpaper {
  border-radius: 14px 0 0 14px;
}

[data-conversation-content][data-conversation-variant="embedded"] .fl-canvas-wallpaper {
  display: none !important;
}

.fl-wallpaper-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-repeat: no-repeat;
  --fl-layer-scale: 1;
  transform: translate3d(0, 0, 0) scale(calc(var(--fl-wallpaper-scale, 1) * var(--fl-layer-scale, 1)));
  backface-visibility: hidden;
  transition:
    opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.82s cubic-bezier(0.22, 1, 0.36, 1),
    visibility 0s linear 0.72s;
}

/* Only create a GPU filter pass when user explicitly raises wallpaper blur > 0px */
${R}[data-flandre-wp-blur="1"] .fl-wallpaper-img {
  filter: blur(var(--fl-wallpaper-blur, 0px));
}

.fl-wallpaper-hero {
  background-position: var(--fl-hero-pos-light, right center);
  background-image: var(--fl-hero-wp-light);
  opacity: 0;
  visibility: hidden;
  --fl-layer-scale: 1.032;
}

${DARK} .fl-wallpaper-hero {
  background-position: var(--fl-hero-pos-dark, right center);
  background-image: var(--fl-hero-wp-dark);
}

.fl-wallpaper-chat {
  background-position: center center;
  background-image: var(--fl-chat-wp-light);
  opacity: 1;
  visibility: visible;
  --fl-layer-scale: 1;
  transition:
    opacity 0.76s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.84s cubic-bezier(0.22, 1, 0.36, 1),
    visibility 0s;
}

${DARK} .fl-wallpaper-chat {
  background-image: var(--fl-chat-wp-dark);
}

/* Freeze animated dark chat WebP to its exact Frame-0 still poster during active AI streaming (zero visual flash, cuts ~590 GPU tile rasters / 5s!) */
${DARK}[data-flandre-ai-running="1"] .fl-wallpaper-chat {
  background-image: var(--fl-chat-wp-dark-still, var(--fl-chat-wp-dark));
}

/* Belt-and-suspenders boot gate: prevent Chromium from fetching/decoding off-screen chat wallpaper or parchment Chibi behind #fl-boot-splash */
${R}[data-fl-boot-active="1"] .fl-wallpaper-chat,
${R}[data-fl-boot-active="1"] [data-chat-flow]:not([data-step-process-content])::before {
  background-image: none !important;
}

${R}[data-flandre-chat-pixel="1"] .fl-wallpaper-chat {
  image-rendering: pixelated;
}

.fl-canvas-wallpaper[data-mode="hero"] .fl-wallpaper-hero {
  opacity: 1;
  visibility: visible;
  --fl-layer-scale: 1;
  transition:
    opacity 0.64s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.78s cubic-bezier(0.22, 1, 0.36, 1),
    visibility 0s;
}

.fl-canvas-wallpaper[data-mode="hero"] .fl-wallpaper-chat {
  opacity: 0;
  visibility: hidden;
  --fl-layer-scale: 1.036;
  transition:
    opacity 0.62s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.76s cubic-bezier(0.22, 1, 0.36, 1),
    visibility 0s linear 0.62s;
}

/* Hero stage keeps 100% vivid edge-to-edge clarity (zero wash veil & zero mid-canvas fade-out);
   entering Active Chat smoothly draws the reading veil + gentle depth scale-settle! */

/* Native Hero live atmosphere canvas (god-rays / autumn leaves / moonlight sparks; 0 Hz in active chat) */
.fl-wallpaper-atmosphere {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  user-select: none;
  contain: strict;
  opacity: 0;
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
  transition: opacity 0.54s cubic-bezier(0.22, 1, 0.36, 1);
  -webkit-mask-image: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 1) 0%,
    rgba(0, 0, 0, 1) 86%,
    rgba(0, 0, 0, 0.42) 96%,
    rgba(0, 0, 0, 0) 100%
  );
  mask-image: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 1) 0%,
    rgba(0, 0, 0, 1) 86%,
    rgba(0, 0, 0, 0.42) 96%,
    rgba(0, 0, 0, 0) 100%
  );
}

.fl-wallpaper-atmosphere[data-visible="1"] {
  opacity: 1;
}

/* Hardware-decoded H.264 MP4 live Hero wallpaper layer (zero VP8 color banding & zero CPU decode load) */
.fl-wallpaper-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  user-select: none;
  opacity: 0;
  --fl-layer-scale: 1;
  transform: translate3d(0, 0, 0) scale(calc(var(--fl-wallpaper-scale, 1) * var(--fl-layer-scale, 1)));
  backface-visibility: hidden;
  transition:
    opacity 0.16s ease,
    transform 0.82s cubic-bezier(0.22, 1, 0.36, 1);
}

.fl-wallpaper-video[data-ready="1"] {
  opacity: 1;
}

.fl-canvas-wallpaper[data-mode="active"] .fl-wallpaper-video {
  --fl-layer-scale: 1.022;
}

${R}[data-flandre-wp-blur="1"] .fl-wallpaper-video {
  filter: blur(var(--fl-wallpaper-blur, 0px));
}

/* Cinematic Hero (0% crystal-clear) <-> Active Chat (configured wash %) veil dissolve */
.fl-wallpaper-wash {
  position: absolute;
  inset: 0;
  background: var(--fl-wash-base);
  opacity: var(--fl-wash-opacity, 0.32);
  transition: opacity 0.74s cubic-bezier(0.22, 1, 0.36, 1);
}

.fl-canvas-wallpaper[data-mode="hero"] .fl-wallpaper-wash {
  opacity: 0;
  transition: opacity 0.56s cubic-bezier(0.22, 1, 0.36, 1);
}

.fl-wallpaper-vignette {
  position: absolute;
  inset: 0;
  opacity: 1;
  background: linear-gradient(
    90deg,
    color-mix(in srgb, var(--fl-wash-base) 20%, transparent) 0%,
    color-mix(in srgb, var(--fl-wash-base) 6%, transparent) 48%,
    transparent 100%
  );
  transition: opacity 0.70s cubic-bezier(0.22, 1, 0.36, 1);
}

.fl-canvas-wallpaper[data-mode="hero"] .fl-wallpaper-vignette {
  opacity: 0;
  transition: opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Full-width bottom dark-feather band spanning 100% of [data-conversation-content] edge-to-edge
   (matches [data-composer-seat]'s bottom scrim pixel-for-pixel across the right scrollbar gutter!) */
.fl-canvas-wallpaper[data-mode="active"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 140px;
  pointer-events: none;
  background: linear-gradient(
    to top,
    rgba(var(--fl-bottom-scrim-rgb, 14, 8, 10), 0.96) 0px,
    rgba(var(--fl-bottom-scrim-rgb, 14, 8, 10), 0.88) 38px,
    rgba(var(--fl-bottom-scrim-rgb, 14, 8, 10), 0.48) 76px,
    transparent 136px
  );
}

/* Soft bottom atmospheric runway scrim for Option A Hero Showcase (ultra-light so full art stays vivid, only cradling the docked glass box) */
${R}[data-flandre-hero-showcase="1"] .fl-canvas-wallpaper[data-mode="hero"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 176px;
  pointer-events: none;
  background: linear-gradient(
    to top,
    rgba(var(--fl-bottom-scrim-rgb, 239, 228, 215), 0.44) 0%,
    rgba(var(--fl-bottom-scrim-rgb, 239, 228, 215), 0.14) 50%,
    transparent 100%
  );
  transition: opacity 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes fl-chat-stage-in {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

${R} [data-phase="active"] [data-chat-flow] {
  animation: fl-chat-stage-in var(--fl-dur-spatial-default) var(--fl-spring-spatial-default);
}

@media (prefers-reduced-motion: reduce) {
  .fl-wallpaper-img,
  .fl-wallpaper-video,
  .fl-wallpaper-wash,
  .fl-wallpaper-vignette,
  .fl-wallpaper-atmosphere {
    transition-duration: 0.01ms !important;
    --fl-layer-scale: 1 !important;
  }
  ${R} [data-phase="active"] [data-chat-flow] {
    animation: none !important;
  }
}

${R}[data-flandre-hero-zen="1"] .fl-canvas-wallpaper[data-mode="hero"]::after {
  opacity: 0;
}

/* ── 3. Optional Custom Sidebar Width Override ── */
${R}[data-flandre-sidebar-width="custom"] [data-fl-app-frame="1"]:not([data-sidebar-collapsed]):not([data-sidebar-drawer]) {
  grid-template-columns: var(--fl-sidebar-width-px, 280px) minmax(400px, 1fr) minmax(0px, auto) !important;
}
${R}[data-flandre-sidebar-width="custom"] [data-fl-app-frame="1"][data-rightbar-collapsed]:not([data-sidebar-collapsed]):not([data-sidebar-drawer]) {
  grid-template-columns: var(--fl-sidebar-width-px, 280px) minmax(0px, 1fr) 0px !important;
}

/* ── 4. Left Sidebar: Flush Unified AGY Shell + 4.1 Damask + 4.2 Divider + Frosted Rounded Glass Pills ── */
${R} [data-fl-sidebar-col="1"] {
  position: relative;
  isolation: isolate;
  margin: 0;
  border-radius: 0;
  background: var(--fl-sidebar-base);
  border-right: none !important;
  box-shadow: none;
}

/* Non-framed classic flat mode keeps a crisp subtle divider */
${R}[data-flandre-floating-sidebar="0"] [data-fl-sidebar-col="1"] {
  border-right: 0.5px solid var(--fl-orn-primary-soft) !important;
}

${R} [data-slot="sidebar"] > div {
  background: transparent !important;
}

${ORN} [data-fl-sidebar-col="1"]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  user-select: none;
  opacity: var(--fl-orn-pattern-opacity);
  background-image: var(--fl-damask);
  background-size: 48px 48px;
  background-repeat: repeat;
}

/* ── 4.2 Liquid Crystal Glass Sidebar Pills (Apple Liquid Glass Specular Rim × Fluent 2 Acrylic & Active Bar × M3 Tonal Elevation × Atlassian 4/8px Rhythm) ── */
${R} [data-slot="sidebar"] {
  --fl-glass-boost: clamp(0.22, calc(var(--fl-sidebar-opacity, 78) / 78), 1.32);
}

/* Wide-only M3 / Atlassian 4px micro-rhythm between nav rows & clean breathing room between workspace folders
   (keeps collapsed rail's native 12px icon spacing untouched!) */
${R} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-slot="sidebar"] nav {
  gap: var(--fl-space-1);
}

/* Primary CTA (+ 新会话): Illuminated Liquid Velvet-Ruby Crystal Pill (zero-readback optical specular glass -> 190+ FPS!) */
${R} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-slot="sidebar.session.action"] button {
  position: relative;
  border-radius: 12px !important;
  background-color: transparent !important;
  background-image:
    radial-gradient(ellipse 80% 130% at 50% 0%, rgb(255 255 255 / calc(0.62 * var(--fl-glass-boost))) 0%, transparent 66%),
    linear-gradient(
      155deg,
      rgb(255 250 246 / calc(0.88 * var(--fl-glass-boost))) 0%,
      rgb(246 224 214 / calc(0.72 * var(--fl-glass-boost))) 52%,
      rgb(230 192 182 / calc(0.58 * var(--fl-glass-boost))) 100%
    ) !important;
  border: 1px solid rgba(184, 41, 61, 0.28) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.96),
    inset 0 -1px 0 rgba(158, 116, 56, 0.20),
    inset 0 0 0 1px rgba(255, 255, 255, 0.38),
    0 4px 12px rgba(84, 34, 42, 0.10);
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    background-image var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    box-shadow var(--fl-dur-effects-default) var(--fl-ease-effects-default);
}

${R} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-slot="sidebar.session.action"] button:active {
  transform: scale(0.975);
}

${DARK} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-slot="sidebar.session.action"] button {
  background-image:
    radial-gradient(ellipse 80% 130% at 50% 0%, rgb(255 240 232 / calc(0.16 * var(--fl-glass-boost))) 0%, transparent 64%),
    linear-gradient(
      155deg,
      rgb(232 74 95 / calc(0.26 * var(--fl-glass-boost))) 0%,
      rgb(146 36 56 / calc(0.28 * var(--fl-glass-boost))) 54%,
      rgb(44 22 30 / calc(0.56 * var(--fl-glass-boost))) 100%
    ) !important;
  border-color: rgba(216, 182, 128, 0.32) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 248, 242, 0.34),
    inset 0 -1px 0 rgba(6, 1, 4, 0.48),
    inset 0 0 0 1px rgba(232, 74, 95, 0.18),
    0 5px 14px rgba(6, 1, 4, 0.36),
    0 0 14px rgba(232, 74, 95, 0.10);
}

${R} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-slot="sidebar.session.action"] button:hover {
  transform: translateY(-0.5px);
  border-color: var(--fl-accent) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.98),
    inset 0 -1px 0 rgba(158, 116, 56, 0.22),
    0 6px 16px rgba(184, 41, 61, 0.15);
}

${DARK} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-slot="sidebar.session.action"] button:hover {
  border-color: rgba(232, 184, 128, 0.52) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 248, 242, 0.42),
    inset 0 -1px 0 rgba(6, 1, 4, 0.52),
    inset 0 0 0 1px rgba(232, 74, 95, 0.28),
    0 7px 18px rgba(6, 1, 4, 0.44),
    0 0 18px rgba(232, 74, 95, 0.20);
}

/* Base geometry & smooth tactile glide for all sidebar nav entries (including "更多" Menu anchor), workspace folders & session rows */
${R} [data-fl-nav-item="1"],
${R} [data-slot="sidebar.workspaces"] [data-row-key^="session:"],
${R} [data-slot="sidebar.workspaces"] [data-row-key^="workspace:"],
${R} [data-slot="sidebar.workspaces"] [role="treeitem"] {
  position: relative;
  border-radius: 12px;
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    box-shadow var(--fl-dur-effects-default) var(--fl-ease-effects-default),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

${R} [data-fl-nav-item="1"]:active,
${R} [data-slot="sidebar.workspaces"] [data-row-key^="session:"]:active,
${R} [data-slot="sidebar.workspaces"] [data-row-key^="workspace:"]:active {
  transform: scale(0.985);
}

/* Wide mode: convert DSH's 3px transparent border-inline paint inset into margin-inline so border-box === padding-box.
   This eliminates the 3px shadow moat on Light/Dark glass pills and keeps true circular 12px corners aligned with + 新会话! */
${R} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-fl-nav-item="1"],
${R} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-slot="sidebar.workspaces"] [data-row-key^="session:"],
${R} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-slot="sidebar.workspaces"] [data-row-key^="workspace:"] {
  border-inline: 0 !important;
  margin-inline: var(--dsh-sidebar-paint-inset, 3px);
  background-clip: border-box;
}

/* Wide mode nav items (including "更多" popover anchor): unify padding-inline-start to 13px with border-inline: 0
   so every nav icon shares the exact same vertical axis and keeps a crisp 6px optical gap from the Fluent 2 light bar */
${R} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-slot="sidebar"] nav button:first-child {
  border-inline: 0 !important;
  padding-inline-start: 13px;
}

/* M3 Level-1 Hover Glass Glint (non-active function panels, "更多", workspace folders & session rows) */
@media (hover: hover) {
  ${R} [data-fl-nav-item="1"]:not([data-fl-nav-active="1"]):hover,
  ${R} [data-slot="sidebar.workspaces"] [data-row-key^="session:"]:not([aria-selected="true"]):hover,
  ${R} [data-slot="sidebar.workspaces"] [data-row-key^="workspace:"]:hover {
    background-color: transparent !important;
    background-image: linear-gradient(
      145deg,
      rgb(255 255 255 / calc(0.64 * var(--fl-glass-boost))) 0%,
      rgb(246 232 222 / calc(0.38 * var(--fl-glass-boost))) 100%
    ) !important;
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.86),
      inset 0 0 0 1px rgba(158, 116, 56, 0.16);
  }

  ${DARK} [data-fl-nav-item="1"]:not([data-fl-nav-active="1"]):hover,
  ${DARK} [data-slot="sidebar.workspaces"] [data-row-key^="session:"]:not([aria-selected="true"]):hover,
  ${DARK} [data-slot="sidebar.workspaces"] [data-row-key^="workspace:"]:hover {
    background-color: transparent !important;
    background-image: linear-gradient(
      145deg,
      rgb(255 246 240 / calc(0.11 * var(--fl-glass-boost))) 0%,
      rgb(232 74 95 / calc(0.10 * var(--fl-glass-boost))) 62%,
      rgb(216 182 128 / calc(0.06 * var(--fl-glass-boost))) 100%
    ) !important;
    box-shadow:
      inset 0 1px 0 rgba(255, 248, 242, 0.24),
      inset 0 -1px 0 rgba(6, 1, 4, 0.28),
      inset 0 0 0 1px rgba(216, 182, 128, 0.16);
  }

  /* Prevent inner "更多" .panelRow from painting a second stacked native hover layer inside the glass pill */
  ${R} [data-slot="sidebar"] nav button:first-child:hover {
    background-color: transparent !important;
  }
}

/* M3 Level-2 + Optical Liquid Crystal Glass + Fluent 2 Active Pill (zero GPU readback stall!) */
${R} [data-slot="sidebar.workspaces"] [data-row-key^="session:"][aria-selected="true"],
${R} [data-slot="sidebar.workspaces"] [role="treeitem"][aria-selected="true"],
${R} [data-fl-nav-active="1"] {
  border-radius: 12px !important;
  background-color: transparent !important;
  background-image:
    radial-gradient(ellipse 56% 145% at 4% 50%, rgb(212 155 42 / calc(0.16 * var(--fl-glass-boost))) 0%, transparent 66%),
    linear-gradient(
      152deg,
      rgb(255 255 255 / calc(0.92 * var(--fl-glass-boost))) 0%,
      rgb(252 242 236 / calc(0.76 * var(--fl-glass-boost))) 46%,
      rgb(236 206 192 / calc(0.56 * var(--fl-glass-boost))) 100%
    ) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.98),
    inset 0 -1px 0 rgba(158, 116, 56, 0.22),
    inset 1px 0 0 rgba(255, 255, 255, 0.74),
    inset 0 0 0 1px rgba(184, 41, 61, 0.28),
    0 4px 12px rgba(84, 38, 44, 0.10),
    0 0 8px rgba(184, 41, 61, 0.07);
}

${DARK} [data-slot="sidebar.workspaces"] [data-row-key^="session:"][aria-selected="true"],
${DARK} [data-slot="sidebar.workspaces"] [role="treeitem"][aria-selected="true"],
${DARK} [data-fl-nav-active="1"] {
  background-image:
    radial-gradient(ellipse 52% 145% at 4% 50%, rgb(244 201 107 / calc(0.20 * var(--fl-glass-boost))) 0%, transparent 64%),
    linear-gradient(
      152deg,
      rgb(255 246 240 / calc(0.19 * var(--fl-glass-boost))) 0%,
      rgb(232 74 95 / calc(0.24 * var(--fl-glass-boost))) 38%,
      rgb(114 30 48 / calc(0.26 * var(--fl-glass-boost))) 72%,
      rgb(216 182 128 / calc(0.12 * var(--fl-glass-boost))) 100%
    ) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 248, 242, 0.40),
    inset 0 -1px 0 rgba(8, 2, 5, 0.52),
    inset 1px 0 0 rgba(255, 244, 236, 0.17),
    inset 0 0 0 1px rgba(216, 182, 128, 0.34),
    0 5px 15px rgba(6, 1, 4, 0.36),
    0 0 14px rgba(232, 74, 95, 0.15);
}

/* Fluent 2 Luminous Pure-Gold Vertical Indicator Bar on Active Wide Sidebar Pill (preserves drag dropBefore indicator!) */
${R} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-slot="sidebar.workspaces"] [data-row-key^="session:"][aria-selected="true"]:not([class*="dropBefore"])::before,
${R} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-fl-nav-active="1"]::before {
  content: "";
  position: absolute;
  left: 4px;
  top: 50%;
  width: 3px;
  height: 52%;
  transform: translateY(-50%);
  border-radius: 999px;
  pointer-events: none;
  z-index: 2;
  background: #D49B2A;
  box-shadow: 0 0 6px rgba(212, 155, 42, 0.44);
}

${DARK} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-slot="sidebar.workspaces"] [data-row-key^="session:"][aria-selected="true"]:not([class*="dropBefore"])::before,
${DARK} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-fl-nav-active="1"]::before {
  background: #F4C96B;
  box-shadow: 0 0 8px rgba(244, 201, 107, 0.68), 0 0 2px rgba(255, 245, 214, 0.72);
}

/* Active nav icon & label: warm gilded contrast in Dark & deep garnet in Light so icon pops cleanly off the glass */
${R} [data-fl-nav-active="1"] button {
  color: var(--dsw-alias-label-primary) !important;
  font-weight: 600;
}
${R} [data-fl-nav-active="1"] svg {
  color: #9E1E32;
}
${DARK} [data-fl-nav-active="1"] svg {
  color: #F4D396;
}

/* Qmarkdownx 4.2: Sidebar gradient gold-crimson divider + centered 45deg diamond (wide mode only) */
${ORN} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-fl-workspaces-wrap="1"] {
  position: relative;
  margin-top: 6px;
  padding-top: 14px;
}

${ORN} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-fl-workspaces-wrap="1"]::after {
  content: "";
  position: absolute;
  top: 4px;
  left: 10px;
  right: 10px;
  height: 1px;
  pointer-events: none;
  opacity: var(--fl-orn-detail-opacity);
  background: linear-gradient(
    90deg,
    transparent 0%,
    var(--fl-orn-secondary) 28%,
    var(--fl-orn-primary) 50%,
    var(--fl-orn-secondary) 72%,
    transparent 100%
  );
}

${ORN} [data-fl-app-frame="1"]:not([data-sidebar-collapsed]) [data-fl-workspaces-wrap="1"]::before {
  content: "";
  position: absolute;
  top: 1px;
  left: 50%;
  width: 6px;
  height: 6px;
  transform: translateX(-50%) rotate(45deg);
  border: 1px solid var(--fl-orn-diamond);
  background: var(--fl-sidebar-base);
  pointer-events: none;
  z-index: 1;
  opacity: var(--fl-orn-detail-opacity);
}

/* ── B2. Vector 7-Color Crystal Wing Brand Crest & Wordmark ── */
.fl-brand-crest {
  display: block;
  flex: none;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.22));
}

.fl-brand-wordmark {
  display: inline-flex;
  align-items: center;
  margin-left: 2px;
  line-height: 1;
  user-select: none;
}

.fl-brand-title {
  display: inline-block;
  font-family: var(--fl-font-serif);
  font-variant-numeric: lining-nums;
  font-size: 22px;
  font-weight: 700;
  font-style: normal;
  font-variant-ligatures: common-ligatures;
  letter-spacing: 0.075em;
  line-height: 1.1;
  transform: translateY(-0.5px);
  background-image: linear-gradient(180deg, #7A1A2B 0%, #44121D 56%, #240A11 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 1px 0 rgba(255, 255, 255, 0.80));
  transition: filter 0.18s ease, letter-spacing 0.18s ease;
}

${DARK} .fl-brand-title {
  background-image: linear-gradient(180deg, #FFFBF5 0%, #F5E1C6 54%, #D4A974 100%);
  filter:
    drop-shadow(0 1px 0 rgba(8, 2, 5, 0.78))
    drop-shadow(0 0 8px rgba(232, 74, 95, 0.24));
}

${R} [data-slot="sidebar"] button:hover .fl-brand-title {
  filter: drop-shadow(0 1px 4px rgba(184, 41, 61, 0.24));
}

${DARK} [data-slot="sidebar"] button:hover .fl-brand-title {
  filter:
    drop-shadow(0 1px 0 rgba(8, 2, 5, 0.82))
    drop-shadow(0 0 11px rgba(232, 74, 95, 0.42));
}

/* ── 5. Unified Seamless Top Header Bar + 4.5 View Tabs Wing & Diamond ── */
${R} [data-phase="active"] > [data-slot="conversation.header"] > header,
${R} [data-phase="active"] > [data-slot="conversation.header"] > div,
${R} [data-phase="hero"] > [data-slot="conversation.header"] > header,
${R} [data-phase="hero"] > [data-slot="conversation.header"] > div {
  position: relative;
  background: transparent !important;
  backdrop-filter: none !important;
  border-bottom-color: transparent !important;
}

${R} [data-phase="hero"] > [data-slot="conversation.header"] > header {
  padding-bottom: 8px;
}

${R} [data-phase="hero"] > [data-slot="conversation.header"],
${R} [data-phase="active"] > [data-slot="conversation.header"] {
  position: relative;
  z-index: 6;
}

/* Non-framed classic flat mode keeps a delicate bottom prism hairline on active header */
${ORN}[data-flandre-floating-sidebar="0"] [data-phase="active"] > [data-slot="conversation.header"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  pointer-events: none;
  opacity: var(--fl-orn-detail-opacity);
  background: var(--fl-prism-line);
}

/* Qmarkdownx 4.5 on Active Session view tabs (O(1) anchor, zero :has()!) */
${ORN} [data-fl-tabs-tail="1"] {
  position: relative;
}

@media (min-width: 680px) {
  ${ORN} [data-fl-tabs-tail="1"]::after {
    content: "";
    position: absolute;
    left: calc(100% + 14px);
    top: 50%;
    width: 48px;
    height: 7px;
    transform: translateY(-50%);
    background-image: var(--fl-wing-r);
    background-repeat: no-repeat;
    background-size: 48px 7px;
    opacity: var(--fl-orn-detail-opacity);
    pointer-events: none;
    user-select: none;
  }
}

${ORN} [data-conversation-tabs] [role="tab"][aria-selected="true"] {
  color: var(--fl-accent) !important;
  padding-left: calc(var(--dsh-tab-hit-inline, 10px) + 10px);
}

${ORN} [data-conversation-tabs] [role="tab"][aria-selected="true"]::before {
  content: "";
  position: absolute;
  left: var(--dsh-tab-hit-inline, 10px);
  top: 50%;
  width: 4px;
  height: 4px;
  transform: translateY(-50%) rotate(45deg);
  background: var(--fl-orn-diamond);
  opacity: var(--fl-orn-detail-opacity);
  pointer-events: none;
}

${ORN} [data-conversation-tabs] [role="tab"][aria-selected="true"]::after {
  background: linear-gradient(90deg, var(--fl-accent) 0%, var(--fl-orn-primary) 100%) !important;
}

/* ── 6. Conversation Column Geometry (strict <length> math) & Native Width Handles ── */
${R}[data-flandre-col-width="custom"] [data-conversation-content][data-conversation-variant="main"] {
  --dsh-chat-content-width-resolved: var(
    --dsh-chat-user-width,
    clamp(320px, min(calc(var(--dsh-conversation-column-width) - 64px), var(--fl-col-max-width, 780px)), 1400px)
  );
  --dsh-chat-content-width: var(--dsh-chat-content-width-resolved);
}

/* Promote transparent scrollport onto Chromium's hardware GPU impl-thread scrolling layer
   (without this, transparent-over-wallpaper scrollers downgrade to main-thread repaint ~42fps -> with it: 120+ fps matching/beating vanilla!) */
${R} [data-conversation-scroll] {
  position: relative;
  z-index: 1;
  will-change: scroll-position;
}

/* Native DSH left/right conversation width drag handles default to z-index: 0;
   lift them above [data-conversation-scroll] (z-index: 1) and parchment edges so edge drag-to-resize works seamlessly! */
${R} [data-width-handle] {
  z-index: 6 !important;
  cursor: col-resize !important;
}

${R} [data-width-handle]::after {
  background: linear-gradient(
    to bottom,
    transparent calc(var(--dsh-width-handle-pointer-y, 50%) - 40px),
    var(--fl-orn-primary) calc(var(--dsh-width-handle-pointer-y, 50%) - 10px),
    var(--fl-orn-primary) calc(var(--dsh-width-handle-pointer-y, 50%) + 10px),
    transparent calc(var(--dsh-width-handle-pointer-y, 50%) + 40px)
  ) !important;
}

/* Suppress official home breaching whale canvas (belt-and-suspenders alongside slot shield) */
${R}[data-flandre-hide-whale="1"] [data-home-whale] {
  display: none !important;
}

/* Custom Hero headline ("探索未至之境") & superscript badge ("预览版") — O(1) direct span anchors, zero chat-span matching! */
${R}[data-flandre-custom-headline="1"] [data-fl-hero-title="1"] {
  display: inline-flex;
  align-items: center;
  font-size: 0;
  line-height: 0;
}

${R}[data-flandre-custom-headline="1"] [data-fl-hero-title="1"]::after {
  content: var(--fl-hero-headline);
  font-family: var(--fl-font-serif);
  font-variant-numeric: lining-nums;
  font-size: 28px;
  line-height: 34px;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--dsw-alias-label-primary);
  text-shadow: 0 2px 14px color-mix(in srgb, var(--fl-wash-base) 72%, transparent);
}

${LIGHT}[data-flandre-custom-headline="1"] [data-fl-hero-title="1"]::after {
  text-shadow:
    0 0 18px rgba(250, 244, 238, 0.96),
    0 1px 6px rgba(250, 244, 238, 0.94),
    0 0 2px rgba(255, 252, 248, 0.90);
}

${R}[data-flandre-custom-headline="1"] [data-fl-hero-badge="1"] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0;
  line-height: 0;
  padding: 3px 9px;
  border-color: var(--fl-orn-primary-soft);
  background: color-mix(in srgb, var(--fl-accent-soft) 84%, var(--fl-paper-base));
  box-shadow: inset 0 0 0 1px var(--fl-orn-inset);
}

${R}[data-flandre-custom-headline="1"] [data-fl-hero-badge="1"]::after {
  content: var(--fl-hero-badge);
  font-family: var(--fl-font-serif);
  font-size: 10.5px;
  line-height: 1.25;
  font-weight: 600;
  font-variant-numeric: lining-nums;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding-left: 0.1em;
  color: var(--dsw-alias-label-primary-bluish);
}

${R}[data-flandre-hide-hero-badge="1"] [data-fl-hero-badge="1"] {
  display: none !important;
}

.fl-hero-quote-wrap {
  position: absolute;
  top: clamp(24px, 7vh, 72px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  pointer-events: none;
  max-width: min(620px, calc(100% - 144px));
  display: flex;
  justify-content: center;
  transition:
    opacity var(--fl-dur-effects-default) var(--fl-ease-effects-default),
    transform var(--fl-dur-spatial-default) var(--fl-spring-spatial-default);
}

.fl-hero-quote-pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  max-width: 100%;
  padding: 7px 18px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--fl-paper-base) 74%, transparent);
  backdrop-filter: blur(12px);
  border: 1px solid var(--fl-orn-primary-soft);
  box-shadow:
    inset 0 0 0 1px var(--fl-orn-inset),
    0 8px 28px var(--fl-card-shadow),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  color: var(--dsw-alias-label-primary);
  font-size: 13.5px;
  line-height: 1.5;
  letter-spacing: 0.035em;
}

${R}:not([data-flandre-font="native"]) .fl-hero-quote-pill {
  font-family: var(--fl-font-serif);
  font-variant-numeric: lining-nums;
  letter-spacing: 0.04em;
}

.fl-hero-quote-text {
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Qmarkdownx 4.5 flanking 48x7px fading gold-crimson wings on Hero quote pill */
@media (min-width: 640px) {
  ${ORN} .fl-hero-quote-pill::before,
  ${ORN} .fl-hero-quote-pill::after {
    content: "";
    position: absolute;
    top: 50%;
    width: 48px;
    height: 7px;
    transform: translateY(-50%);
    background-repeat: no-repeat;
    background-size: 48px 7px;
    opacity: var(--fl-orn-detail-opacity);
    pointer-events: none;
    user-select: none;
  }
  ${ORN} .fl-hero-quote-pill::before {
    right: calc(100% + 12px);
    background-image: var(--fl-wing-l);
  }
  ${ORN} .fl-hero-quote-pill::after {
    left: calc(100% + 12px);
    background-image: var(--fl-wing-r);
  }
}

.fl-quote-diamond {
  width: 5px;
  height: 5px;
  transform: rotate(45deg);
  background: var(--fl-accent);
  box-shadow: 0 0 0 1px var(--fl-orn-primary-soft);
  opacity: 0.88;
  flex: none;
}

/* ── Option A: Hero Character Showcase (Bottom-Docked Stage + AGY Double-Shelled Liquid Glass Cradle + Slim Plaque + Zen View) ── */
${R}[data-flandre-hero-showcase="1"] [data-phase="hero"] [data-conversation-scroll] {
  justify-content: flex-end !important;
  padding-bottom: clamp(18px, 3vh, 30px) !important;
}

/* composerHero (O(1) style anchors — ZERO :has() in Hero or Active Chat!) */
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"] {
  padding-bottom: 4px !important;
  gap: 0 !important;
}

${R}[data-flandre-hero-showcase="1"] [data-fl-hero-brand-row="1"] {
  margin-bottom: 10px;
}

${R}[data-flandre-hero-showcase="1"] .fl-hero-quote-wrap {
  top: clamp(12px, 2vh, 22px);
  max-width: min(560px, calc(100% - 220px));
}

${R}[data-flandre-hero-showcase="1"] .fl-hero-quote-pill {
  padding: 5px 15px;
  font-size: 12.5px;
  background: color-mix(in srgb, var(--fl-paper-base) 62%, transparent);
  backdrop-filter: blur(12px) saturate(1.14);
}

${R}[data-flandre-hero-showcase="1"][data-flandre-custom-headline="1"] [data-fl-hero-mark-wrap="1"] {
  transform: scale(0.78);
  transform-origin: right center;
}

${R}[data-flandre-hero-showcase="1"][data-flandre-custom-headline="1"] [data-fl-hero-title="1"]::after {
  font-size: 23px;
  line-height: 28px;
  letter-spacing: 0.025em;
}

${R}[data-flandre-hero-showcase="1"][data-flandre-custom-headline="1"] [data-fl-hero-badge="1"] {
  background: color-mix(in srgb, var(--fl-paper-base) 84%, var(--fl-accent)) !important;
  backdrop-filter: blur(8px);
}

/* AGY Double-Shelled Outer Cradle — Top Context Strip (Workspace folder + Agent mode) fused cleanly over the inner card.
   Sleek AGY concentric geometry: Outer radius 20px - 5px bezel padding = Inner composer card radius 15px!
   Backdrop blur lives on ::before (mirroring DSH MenuSurface.material) so heroWorkspaceRow NEVER becomes a
   position:fixed containing block or backdrop root for anchored portal menus, toasts, or modals. */
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-tray="1"] {
  position: relative;
  z-index: 2;
  isolation: isolate;
  box-sizing: border-box;
  width: auto !important;
  margin: 0 calc(var(--dsh-composer-side-clearance, 16px) - 5px) 0 !important;
  padding: 5px 12px 4px 12px !important;
  min-height: 30px;
  gap: 8px !important;
  border-radius: 20px 20px 0 0 !important;
  border-top: 1px solid rgba(158, 116, 56, 0.38);
  border-left: 1px solid rgba(158, 116, 56, 0.38);
  border-right: 1px solid rgba(158, 116, 56, 0.38);
  border-bottom: none;
  background: transparent;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.72),
    0 -2px 18px rgba(38, 26, 29, 0.06);
  transition: border-color 0.22s ease;
}

${R}[data-flandre-hero-showcase="1"] [data-fl-hero-tray="1"]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: 19px 19px 0 0;
  pointer-events: none;
  background: rgba(235, 222, 206, 0.76);
  backdrop-filter: blur(16px) saturate(1.18);
  -webkit-backdrop-filter: blur(16px) saturate(1.18);
  transition: background-color 0.22s ease;
}

${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-tray="1"] {
  border-color: rgba(216, 182, 128, 0.28);
  box-shadow:
    inset 0 1px 0 rgba(255, 238, 224, 0.12),
    0 -2px 18px rgba(0, 0, 0, 0.24);
}

${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-tray="1"]::before {
  background: rgba(18, 11, 15, 0.78);
}

/* Clean AGY-style transparent chips inside the top tray — ONLY the leading SVG icon carries jewel color! */
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-tray="1"] button {
  min-height: 24px !important;
  height: 24px;
  padding: 0 7px !important;
  border-radius: 7px !important;
  border: none !important;
  background: transparent !important;
  font-weight: 500;
  font-size: 12.5px;
  transition: background-color 0.16s ease, color 0.16s ease, opacity 0.16s ease;
}

${R}[data-flandre-hero-showcase="1"] [data-fl-hero-tray="1"] button:not(:disabled) {
  color: var(--dsw-alias-label-primary) !important;
}

${R}[data-flandre-hero-showcase="1"] [data-fl-hero-tray="1"] button:disabled {
  opacity: 0.48;
  cursor: progress !important;
}

${R}[data-flandre-hero-showcase="1"] [data-fl-hero-tray="1"] button:not(:disabled):hover,
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-tray="1"] button[aria-expanded="true"] {
  background: color-mix(in srgb, var(--fl-orn-primary-soft) 48%, transparent) !important;
}

/* Workspace folder SVG: Warm Champagne Gold (icon only, chevron stays neutral) */
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-tray="1"] > button[aria-haspopup="menu"] > svg:first-of-type {
  color: #A67426 !important;
}
${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-tray="1"] > button[aria-haspopup="menu"] > svg:first-of-type {
  color: #E6C07B !important;
}

/* Agent Mode SVG: Scarlet Ruby Velvet (harmonizes with Champagne Gold folder in the gold × crimson mansion palette; chevron stays neutral) */
${R} [data-slot="conversation.hero.agentPreset"] button > svg:first-of-type,
${R} [data-composer-seat] [data-slot="conversation.input.left"] button > svg:first-of-type {
  color: #B83248 !important;
}
${DARK} [data-slot="conversation.hero.agentPreset"] button > svg:first-of-type,
${DARK} [data-composer-seat] [data-slot="conversation.input.left"] button > svg:first-of-type {
  color: #F07282 !important;
}

/* AGY Double-Shelled Outer Cradle — Lower Bezel Shell hugging [data-composer-card] with 5px concentric inset */
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-cradle="1"] {
  position: relative;
  z-index: 1;
  isolation: isolate;
  box-sizing: border-box;
  width: auto !important;
  margin: 0 calc(var(--dsh-composer-side-clearance, 16px) - 5px) !important;
  padding: 0 5px 5px 5px !important;
  border-radius: 0 0 20px 20px !important;
  border-top: none;
  border-left: 1px solid rgba(158, 116, 56, 0.38);
  border-right: 1px solid rgba(158, 116, 56, 0.38);
  border-bottom: 1px solid rgba(158, 116, 56, 0.38);
  background: transparent;
  box-shadow: 0 14px 36px rgba(38, 26, 29, 0.16);
  transition: border-color 0.22s ease, box-shadow 0.22s ease;
}

${R}[data-flandre-hero-showcase="1"] [data-fl-hero-cradle="1"]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: 0 0 19px 19px;
  pointer-events: none;
  background: rgba(235, 222, 206, 0.76);
  backdrop-filter: blur(16px) saturate(1.18);
  -webkit-backdrop-filter: blur(16px) saturate(1.18);
  transition: background-color 0.22s ease;
}

${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-cradle="1"] {
  border-color: rgba(216, 182, 128, 0.28);
  box-shadow: 0 16px 40px rgba(4, 1, 3, 0.50);
}

${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-cradle="1"]::before {
  background: rgba(18, 11, 15, 0.78);
}

/* Cohesive hover/focus lift across BOTH halves of the AGY outer cradle (O(1) attr + :focus-within, zero :has()!) */
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"][data-fl-cradle-hot="1"] [data-fl-hero-tray="1"],
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"]:focus-within [data-fl-hero-tray="1"],
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"][data-fl-cradle-hot="1"] [data-fl-hero-cradle="1"],
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"]:focus-within [data-fl-hero-cradle="1"] {
  border-color: rgba(158, 116, 56, 0.48);
}

${R}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"][data-fl-cradle-hot="1"] [data-fl-hero-tray="1"]::before,
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"]:focus-within [data-fl-hero-tray="1"]::before,
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"][data-fl-cradle-hot="1"] [data-fl-hero-cradle="1"]::before,
${R}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"]:focus-within [data-fl-hero-cradle="1"]::before {
  background: rgba(240, 229, 215, 0.90);
}

${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"][data-fl-cradle-hot="1"] [data-fl-hero-tray="1"],
${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"]:focus-within [data-fl-hero-tray="1"],
${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"][data-fl-cradle-hot="1"] [data-fl-hero-cradle="1"],
${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"]:focus-within [data-fl-hero-cradle="1"] {
  border-color: rgba(216, 182, 128, 0.42);
}

${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"][data-fl-cradle-hot="1"] [data-fl-hero-tray="1"]::before,
${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"]:focus-within [data-fl-hero-tray="1"]::before,
${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"][data-fl-cradle-hot="1"] [data-fl-hero-cradle="1"]::before,
${DARK}[data-flandre-hero-showcase="1"] [data-fl-hero-stage="1"]:focus-within [data-fl-hero-cradle="1"]::before {
  background: rgba(22, 13, 18, 0.90);
}

/* Inner Composer Card nestled inside the AGY cradle — slim AGY vertical profile (concentric 15px radius, single-line resting height) */
${R}[data-flandre-hero-showcase="1"] [data-phase="hero"] [data-composer-seat] [data-composer-card] {
  border-radius: 15px !important;
  padding: 5px 8px 3px !important;
  gap: 4px !important;
  background: rgba(253, 249, 244, 0.86) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.88),
    0 0 0 1px rgba(158, 116, 56, 0.30),
    0 2px 10px rgba(38, 26, 29, 0.06) !important;
  transition: background-color 0.22s ease, box-shadow 0.22s ease;
}

${R}[data-flandre-hero-showcase="1"] [data-phase="hero"] [data-composer-seat] [data-composer-card] [data-composer-input] {
  min-height: 28px !important;
}

${R}[data-flandre-hero-showcase="1"] [data-phase="hero"] [data-composer-seat] [data-composer-card] > div:last-child {
  padding: 2px 6px 3px !important;
}

${ORN}[data-flandre-hero-showcase="1"][data-flandre-composer-ornaments="1"] [data-phase="hero"] [data-composer-seat] [data-composer-card]::after {
  border-radius: 12px;
}

${R}[data-flandre-hero-showcase="1"] [data-phase="hero"] [data-composer-seat] [data-composer-card]:hover,
${R}[data-flandre-hero-showcase="1"] [data-phase="hero"] [data-composer-seat] [data-composer-card]:focus-within {
  background: rgba(254, 251, 248, 0.96) !important;
}

${DARK}[data-flandre-hero-showcase="1"] [data-phase="hero"] [data-composer-seat] [data-composer-card] {
  background: rgba(33, 22, 27, 0.84) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 238, 224, 0.14),
    0 0 0 1px rgba(216, 182, 128, 0.26),
    0 2px 10px rgba(0, 0, 0, 0.24) !important;
}

${DARK}[data-flandre-hero-showcase="1"] [data-phase="hero"] [data-composer-seat] [data-composer-card]:hover,
${DARK}[data-flandre-hero-showcase="1"] [data-phase="hero"] [data-composer-seat] [data-composer-card]:focus-within {
  background: rgba(38, 25, 31, 0.95) !important;
}

/* One-click Zen View toggle button (top-right of Hero canvas, zero collision with bottom-right widgets) */
.fl-hero-zen-btn {
  position: absolute;
  top: clamp(12px, 2vh, 22px);
  right: 16px;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--fl-orn-primary-soft);
  background: color-mix(in srgb, var(--fl-paper-base) 58%, transparent);
  backdrop-filter: blur(12px) saturate(1.14);
  -webkit-backdrop-filter: blur(12px) saturate(1.14);
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  opacity: 0.72;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 4px 16px var(--fl-card-shadow);
  transition:
    opacity var(--fl-dur-effects-default) var(--fl-ease-effects-default),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    background-color var(--fl-dur-effects-default) var(--fl-ease-effects-default),
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast);
}

.fl-hero-zen-btn:hover {
  opacity: 1;
  color: var(--dsw-alias-label-primary);
  border-color: var(--fl-orn-primary);
  background: color-mix(in srgb, var(--fl-paper-base) 82%, transparent);
  transform: translateY(-1px);
}

.fl-hero-zen-btn:active {
  transform: scale(0.95);
}

.fl-hero-zen-btn[data-active="1"] {
  opacity: 0.42;
  color: var(--dsw-alias-label-primary);
  border-color: var(--fl-accent);
  background: color-mix(in srgb, var(--fl-accent-soft) 68%, var(--fl-paper-base));
}

.fl-hero-zen-btn[data-active="1"]:hover {
  opacity: 1;
}

/* Smooth Zen View fade-out for Hero chrome (keeps wallpaper + live atmosphere 100% unobstructed) */
${R} [data-phase="hero"] [data-composer-seat] {
  transition:
    opacity var(--fl-dur-effects-default) var(--fl-ease-effects-default),
    transform var(--fl-dur-spatial-default) var(--fl-spring-spatial-default);
}

${R}[data-flandre-hero-zen="1"] [data-phase="hero"] [data-composer-seat],
${R}[data-flandre-hero-zen="1"] .fl-hero-quote-wrap,
${R}[data-flandre-hero-zen="1"] .fl-hero-sticker {
  opacity: 0 !important;
  pointer-events: none !important;
  transform: translateY(10px) !important;
}

${R}[data-flandre-hero-zen="1"] .fl-companion {
  opacity: 0 !important;
  pointer-events: none !important;
}

${R}[data-flandre-hero-zen="1"] .fl-hero-quote-wrap {
  transform: translateX(-50%) translateY(-8px) !important;
}

.fl-hero-sticker {
  position: absolute;
  left: 24px;
  bottom: 20px;
  z-index: 2;
  pointer-events: none;
  user-select: none;
  opacity: 0.88;
  transition:
    opacity var(--fl-dur-effects-default) var(--fl-ease-effects-default),
    transform var(--fl-dur-spatial-default) var(--fl-spring-spatial-default);
}

.fl-hero-sticker img {
  display: block;
  max-width: 146px;
  max-height: 112px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 10px 22px rgba(0, 0, 0, 0.24));
}

@media (max-width: 780px) {
  .fl-hero-sticker { display: none; }
  .fl-hero-quote-wrap { max-width: calc(100% - 48px); }
  .fl-hero-quote-pill { font-size: 12px; padding: 6px 14px; }
}

/* ── 7. Active Chat Parchment Reading Column ([data-chat-flow]:not([data-step-process-content])) — Scroll-Optimized 4-Corner Victorian Craft & Compact Chibi ── */
/* Note: DSH also puts data-chat-flow on nested [data-step-process-content] tool-call groups; exclude them so parchment & Chibi render once on the outer column only.
   Scroll performance architecture:
   - Zero repeating bitmap grain, zero blurred outer box-shadow, zero full-height ::after layer, and 0px default backdrop-filter on this tall scrolling container
     (eliminates 25,000px+ tile rasterization stalls when scrolling up in long sessions -> ~2.4x faster upward scroll!).
   - All 4 Victorian corners + top/bottom fading hairlines + watermark paint as no-repeat backgrounds directly on the column (skipped cleanly on middle tiles).
   - Chibi ::before is sized strictly to its 176x120 corner box instead of inset:0 so filter:drop-shadow never covers the full scroll height. */
${R} [data-phase="active"] [data-chat-flow]:not([data-step-process-content]) {
  position: relative;
  box-sizing: border-box;
  max-width: min(calc(var(--dsh-chat-content-width) + 64px), 100%);
  padding: var(--fl-space-6) var(--fl-space-8) var(--fl-space-8);
  border-radius: 20px;
  background-color: color-mix(in srgb, var(--fl-paper-base) calc(var(--fl-col-opacity, 64) * 1%), transparent);
  background-image: none;
  border: 1px solid var(--fl-orn-primary-soft);
  box-shadow: inset 0 0 0 1px var(--fl-orn-inset), 0 0 0 1px var(--fl-card-ring);
  transition: background-color 0.16s ease, border-color 0.16s ease;
}

/* Only attach backdrop-filter when user explicitly raises columnBlur > 0px and not in 0% full-clear mode */
${R}[data-flandre-col-blur="1"]:not([data-flandre-col-clear="1"]) [data-phase="active"] [data-chat-flow]:not([data-step-process-content]) {
  backdrop-filter: blur(var(--fl-col-blur, 0px));
}

/* Reserve clean zero-overlap parchment footer / header stage for Chibi Flandre */
${R}[data-flandre-parchment-chibi="bottom"] [data-phase="active"] [data-chat-flow]:not([data-step-process-content]) {
  padding-bottom: 140px;
}

${R}[data-flandre-parchment-chibi="top"] [data-phase="active"] [data-chat-flow]:not([data-step-process-content]) {
  padding-top: 120px;
}

/* 4 Victorian scrollwork corners + top/bottom center hairlines painted as zero-layer no-repeat backgrounds */
${ORN}:not([data-flandre-col-clear="1"]) [data-phase="active"] [data-chat-flow]:not([data-step-process-content]) {
  background-origin: border-box;
  background-repeat: no-repeat;
  background-position: left 6px top 6px, right 6px top 6px, left 6px bottom 6px, right 6px bottom 6px, center top 6px, center bottom 6px;
  background-size: 28px 28px, 28px 28px, 28px 28px, 28px 28px, 46% 1px, 46% 1px;
  background-image:
    var(--fl-corner-tl),
    var(--fl-corner-tr),
    var(--fl-corner-bl),
    var(--fl-corner-br),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent);
}

/* Subtle Scarlet Devil Mansion 7-crystal wing letterhead crest watermark at top-center beneath the gilded hairline */
${ORN}[data-flandre-parchment-watermark="1"]:not([data-flandre-parchment-chibi="top"]) [data-phase="active"] [data-chat-flow]:not([data-step-process-content]) {
  padding-top: 44px;
}

${ORN}[data-flandre-parchment-watermark="1"]:not([data-flandre-col-clear="1"]) [data-phase="active"] [data-chat-flow]:not([data-step-process-content]) {
  background-position: left 6px top 6px, right 6px top 6px, left 6px bottom 6px, right 6px bottom 6px, center top 6px, center bottom 6px, center top 14px;
  background-size: 28px 28px, 28px 28px, 28px 28px, 28px 28px, 46% 1px, 46% 1px, 68px 32px;
  background-image:
    var(--fl-corner-tl),
    var(--fl-corner-tr),
    var(--fl-corner-bl),
    var(--fl-corner-br),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent),
    ${WATERMARK_LIGHT_URI};
}

${DARK}[data-flandre-ornaments="1"][data-flandre-parchment-watermark="1"]:not([data-flandre-col-clear="1"]) [data-phase="active"] [data-chat-flow]:not([data-step-process-content]) {
  background-image:
    var(--fl-corner-tl),
    var(--fl-corner-tr),
    var(--fl-corner-bl),
    var(--fl-corner-br),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent),
    ${WATERMARK_DARK_URI};
}

/* During active streaming, suppress bottom-edge corner/hairline repaints as [data-chat-flow] grows line-by-line (top corners, hairline & watermark stay 100% crisp; zero layout change) */
${ORN}[data-flandre-ai-running="1"]:not([data-flandre-col-clear="1"]) [data-phase="active"] [data-chat-flow]:not([data-step-process-content]) {
  background-position: left 6px top 6px, right 6px top 6px, center top 6px;
  background-size: 28px 28px, 28px 28px, 46% 1px;
  background-image:
    var(--fl-corner-tl),
    var(--fl-corner-tr),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent);
}

${ORN}[data-flandre-ai-running="1"][data-flandre-parchment-watermark="1"]:not([data-flandre-col-clear="1"]) [data-phase="active"] [data-chat-flow]:not([data-step-process-content]) {
  background-position: left 6px top 6px, right 6px top 6px, center top 6px, center top 14px;
  background-size: 28px 28px, 28px 28px, 46% 1px, 68px 32px;
  background-image:
    var(--fl-corner-tl),
    var(--fl-corner-tr),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent),
    ${WATERMARK_LIGHT_URI};
}

${DARK}[data-flandre-ornaments="1"][data-flandre-ai-running="1"][data-flandre-parchment-watermark="1"]:not([data-flandre-col-clear="1"]) [data-phase="active"] [data-chat-flow]:not([data-step-process-content]) {
  background-image:
    var(--fl-corner-tl),
    var(--fl-corner-tr),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent),
    ${WATERMARK_DARK_URI};
}

/* At 0% column opacity: vanish outer paper card cleanly while keeping Chibi & technical blocks crisp */
${R}[data-flandre-col-clear="1"] [data-phase="active"] [data-chat-flow]:not([data-step-process-content]) {
  background-color: transparent;
  background-image: none;
  backdrop-filter: none;
  border-color: transparent;
  box-shadow: none;
}

/* Dedicated Parchment Chibi Flandre on compact corner ::before (2,000x smaller filter surface than inset:0; auto-switches idle <-> AI thinking) */
${R}:not([data-flandre-parchment-chibi="off"]) [data-phase="active"] [data-chat-flow]:not([data-step-process-content])::before {
  content: "";
  position: absolute;
  top: auto;
  left: auto;
  right: 22px;
  bottom: 14px;
  width: 176px;
  height: 120px;
  pointer-events: none;
  user-select: none;
  z-index: 2;
  opacity: calc(var(--fl-parchment-chibi-opacity, 90) / 100);
  background-image: var(--fl-parchment-chibi-idle, var(--fl-chibi-idle));
  background-repeat: no-repeat;
  background-position: right bottom;
  background-size: contain;
  filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.24));
  transition: opacity 0.22s ease;
}

${R}[data-flandre-parchment-chibi="top"] [data-phase="active"] [data-chat-flow]:not([data-step-process-content])::before {
  top: 12px;
  bottom: auto;
  width: 152px;
  height: 98px;
  background-position: right top;
}

${R}[data-flandre-ai-running="1"]:not([data-flandre-parchment-chibi="off"]) [data-phase="active"] [data-chat-flow]:not([data-step-process-content])::before {
  background-image: var(--fl-parchment-chibi-think, var(--fl-chibi-think));
  filter: none;
  contain: strict;
  will-change: transform;
}

/* Active Chat Thinking Chain crimson-gold jewel accent */
${ORN} [data-phase="active"] [data-variant="think"] {
  border-left: 2px solid var(--fl-orn-primary) !important;
  padding-left: 10px;
}

/* Replace official running blue whale tail with pure-compositor flapping Scarlet Devil Mansion bat (O(1) attr, zero :has()!) */
@keyframes fl-bat-flap {
  0%   { transform: translate3d(0%, 0, 0); }
  100% { transform: translate3d(-100%, 0, 0); }
}

/* Keep zero runtime filter:drop-shadow on the parent of the animated 3-bat sprite so it stays 100% on GPU compositor */
${R}[data-flandre-brand="1"] [data-flandre-running-prism="1"] {
  width: 24px !important;
  height: 22px !important;
  contain: strict;
  overflow: hidden;
}

${R}[data-flandre-brand="1"] [data-flandre-running-prism="1"] > span,
${R}[data-flandre-brand="1"] [data-flandre-running-prism="1"] > svg {
  display: none !important;
}

${R}[data-flandre-brand="1"] [data-flandre-running-prism="1"]::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 600%;
  height: 100%;
  background-image: var(--fl-bat-sprite);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  will-change: transform;
  animation: fl-bat-flap 0.84s steps(6, end) infinite;
}

/* ── 7.5 Low/0% Opacity Technical Block Readability Floor (Code, Tables, Thinking, Tool Calls) ── */
/* Paint-only translucent tint (ZERO per-item backdrop-filter & ZERO padding/border layout shift!)
   Prevents GPU DirectComposition render-pass overflow & scroll height jumps in long multi-tool sessions. */
${R}[data-flandre-col-clear="1"] [data-phase="active"] [data-chat-group-part="response"] {
  text-shadow: 0 1px 6px color-mix(in srgb, var(--fl-wash-base) 70%, transparent);
}

${R}[data-flandre-low-col="1"] [data-phase="active"] [data-chat-group-part="response"] .md-code-block,
${R}[data-flandre-low-col="1"] [data-phase="active"] [data-chat-group-part="response"] .md-code-block pre,
${R}[data-flandre-low-col="1"] [data-phase="active"] [data-chat-group-part="response"] .md-code-block pre.shiki {
  background: var(--fl-tech-floor-bg) !important;
}

${R}[data-flandre-low-col="1"] [data-phase="active"] [data-chat-group-part="response"] table {
  background: var(--fl-tech-floor-bg);
  border-radius: 10px;
  box-shadow: inset 0 0 0 1px var(--fl-orn-primary-soft);
}

${R}[data-flandre-low-col="1"] [data-phase="active"] [data-variant="think"] {
  background: var(--fl-tech-floor-bg);
  box-shadow: inset 0 0 0 1px var(--fl-orn-primary-soft);
  border-radius: 10px;
  padding: 6px 12px;
}

${R}[data-flandre-low-col="1"] [data-phase="active"] [data-chat-call-id] {
  background: var(--fl-tech-floor-bg);
  box-shadow: inset 0 0 0 1px var(--fl-orn-inset);
  border-radius: 10px;
  padding: 5px 12px;
}

/* Harmonize expanded reasoning sticky header with translucent parchment (no per-item backdrop-filter) */
${R} [data-phase="active"] [data-variant="think"][data-expanded] [data-disclosure-header] {
  background: color-mix(in srgb, var(--fl-paper-base) 92%, transparent) !important;
  border-radius: 8px;
}

/* ── 7.6 Turn Completion Summary Pill ("已完成，用时 XX ∨"): Compact Liquid Crystal Pill + Trailing Gold Hairline ── */
${R} [data-phase="active"] [data-chat-flow-kind="turn-process"]:not([hidden]):not([data-turn-process-hidden]) {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 2px 0 4px;
  background: transparent !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}

${R} [data-phase="active"] [data-chat-flow-kind="turn-process"][data-fl-turn-done="1"]:not([hidden]):not([data-turn-process-hidden])::after {
  content: "";
  flex: 1 1 auto;
  min-width: 24px;
  height: 1px;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    var(--fl-orn-primary-soft) 0%,
    color-mix(in srgb, var(--fl-orn-primary-soft) 40%, transparent) 55%,
    transparent 100%
  );
}

${R} [data-phase="active"] button[data-turn-process] {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 0 1 auto;
  width: auto !important;
  max-width: 100%;
  height: auto !important;
  min-height: 28px;
  padding: 4px 12px 4px 11px !important;
  gap: 6px;
  border: 1px solid var(--fl-orn-primary-soft) !important;
  border-radius: 999px !important;
  background-color: transparent !important;
  background-image: linear-gradient(
    155deg,
    rgba(255, 252, 248, 0.90) 0%,
    rgba(246, 232, 222, 0.78) 100%
  ) !important;
  color: var(--dsw-alias-label-secondary) !important;
  font-size: 12.5px;
  line-height: 1.35;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 -1px 0 rgba(158, 116, 56, 0.14),
    0 2px 8px rgba(84, 34, 42, 0.08);
  transition: border-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease, background-image 0.16s ease;
}

${DARK} [data-phase="active"] button[data-turn-process] {
  border-color: rgba(216, 182, 128, 0.28) !important;
  background-image: linear-gradient(
    155deg,
    rgba(48, 24, 32, 0.80) 0%,
    rgba(22, 12, 17, 0.86) 100%
  ) !important;
  color: rgba(242, 228, 224, 0.88) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 248, 242, 0.22),
    inset 0 -1px 0 rgba(6, 1, 4, 0.48),
    0 3px 10px rgba(6, 1, 4, 0.34);
}

/* Delicate leading gold diamond crest inside the completion pill */
${R} [data-phase="active"] button[data-turn-process]::before {
  content: "";
  flex: none;
  width: 5px;
  height: 5px;
  border-radius: 1px;
  transform: rotate(45deg);
  background: #D49B2A;
  box-shadow: 0 0 4px rgba(212, 155, 42, 0.45);
}

${DARK} [data-phase="active"] button[data-turn-process]::before {
  background: #F4C96B;
  box-shadow: 0 0 6px rgba(244, 201, 107, 0.65);
}

${R} [data-phase="active"] button[data-turn-process] > span {
  line-height: 1.35 !important;
}

${R} [data-phase="active"] button[data-turn-process] svg {
  margin-left: 1px !important;
  opacity: 0.78;
}

@media (hover: hover) {
  ${R} [data-phase="active"] button[data-turn-process]:hover:not(:disabled) {
    border-color: var(--fl-orn-primary) !important;
    color: var(--dsw-alias-label-primary) !important;
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.98),
      0 3px 10px rgba(184, 41, 61, 0.13);
  }

  ${DARK} [data-phase="active"] button[data-turn-process]:hover:not(:disabled) {
    border-color: rgba(244, 201, 107, 0.56) !important;
    color: #FFF7F4 !important;
    background-image: linear-gradient(
      155deg,
      rgba(68, 30, 42, 0.86) 0%,
      rgba(30, 15, 22, 0.90) 100%
    ) !important;
    box-shadow:
      inset 0 1px 0 rgba(255, 248, 242, 0.30),
      0 4px 12px rgba(6, 1, 4, 0.42),
      0 0 10px rgba(244, 201, 107, 0.12);
  }
}

${R} [data-phase="active"] button[data-turn-process][data-open] {
  border-color: var(--fl-orn-primary) !important;
}

/* ── 8. Antigravity Content Layering + 4.7 Qmarkdownx Markdown Prose & Code Block Ornaments ── */
/* Split user text bubble from image/file attachments: border wraps ONLY [data-message-bubble],
   while images inside [data-message-attachments] float independently right-aligned in sleek gallery frames! */
${R} [data-chat-flow] [data-message-bubble] {
  border-radius: 16px;
  border: 1px solid var(--fl-orn-primary-soft);
  box-shadow:
    inset 0 1px 0 var(--fl-orn-inset),
    0 2px 10px rgba(84, 34, 42, 0.08);
}

${DARK} [data-chat-flow] [data-message-bubble] {
  box-shadow:
    inset 0 1px 0 rgba(255, 248, 242, 0.14),
    inset 0 0 0 1px var(--fl-orn-inset),
    0 4px 14px rgba(6, 1, 4, 0.30);
}

${R} [data-chat-flow] [data-message-attachments] button[data-variant="single"],
${R} [data-chat-flow] [data-message-attachments] button[data-variant="tile"] {
  box-sizing: border-box;
  border-radius: 14px;
  border: 1px solid var(--fl-orn-primary-soft);
  box-shadow:
    0 4px 14px rgba(84, 34, 42, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.45);
  transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.16s ease, box-shadow 0.16s ease;
}

${DARK} [data-chat-flow] [data-message-attachments] button[data-variant="single"],
${DARK} [data-chat-flow] [data-message-attachments] button[data-variant="tile"] {
  border-color: rgba(216, 182, 128, 0.34);
  box-shadow:
    0 6px 18px rgba(6, 1, 4, 0.48),
    0 0 0 1px rgba(255, 248, 242, 0.06);
}

@media (hover: hover) {
  ${R} [data-chat-flow] [data-message-attachments] button[data-variant="single"]:hover,
  ${R} [data-chat-flow] [data-message-attachments] button[data-variant="tile"]:hover {
    transform: translateY(-1px);
    border-color: var(--fl-orn-primary);
  }
}

${R} [data-chat-group-part="response"] h1,
${R} [data-chat-group-part="response"] h2,
${R} [data-chat-group-part="response"] h3 {
  color: var(--fl-heading);
}

${R} [data-chat-group-part="response"] h1 {
  padding-bottom: var(--fl-space-2);
  border-bottom: 1px solid transparent;
  border-image: linear-gradient(90deg, var(--fl-orn-secondary) 0%, var(--fl-orn-primary) 55%, transparent 100%) 1;
}

${ORN} [data-chat-group-part="response"] h2 {
  position: relative;
  padding-left: 14px;
}

${ORN} [data-chat-group-part="response"] h2::before {
  content: "";
  position: absolute;
  left: 2px;
  top: 50%;
  width: 5px;
  height: 5px;
  transform: translateY(-50%) rotate(45deg);
  background: var(--fl-orn-diamond);
  opacity: var(--fl-orn-detail-opacity);
}

${R} [data-chat-group-part="response"] :not(pre) > code {
  color: var(--fl-inline-code-ink);
  border: none;
  border-radius: 4px;
  font-size: 0.88em;
  padding: 0.1em 0.38em;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

${R} [data-chat-group-part="response"] a > code {
  color: inherit;
}

/* Qmarkdownx 4.7: Blockquote vertical crimson-purple-gold gradient bar */
${R} [data-chat-group-part="response"] blockquote {
  position: relative;
  border-left: 0;
  padding: var(--fl-space-3) var(--fl-space-4) var(--fl-space-3) var(--fl-space-5);
  background: var(--fl-quote-bg);
  border: 1px solid var(--fl-orn-inset);
  border-left-width: 0;
  border-radius: 0 12px 12px 0;
}

${R} [data-chat-group-part="response"] blockquote::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  border-radius: 2px;
  background: linear-gradient(180deg, var(--fl-quote-bar) 0%, var(--fl-accent) 62%, var(--fl-jewel-2) 100%);
}

/* Qmarkdownx 4.7: <hr> gradient rule + centered 45deg hollow diamond */
${ORN} [data-chat-group-part="response"] hr {
  border: 0;
  height: 1px;
  position: relative;
  overflow: visible;
  opacity: var(--fl-orn-detail-opacity);
  background: linear-gradient(
    90deg,
    transparent 0%,
    var(--fl-orn-secondary) 28%,
    var(--fl-orn-primary) 50%,
    var(--fl-orn-secondary) 72%,
    transparent 100%
  );
}

${ORN} [data-chat-group-part="response"] hr::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 6px;
  height: 6px;
  transform: translate(-50%, -50%) rotate(45deg);
  border: 1px solid var(--fl-orn-diamond);
  background: var(--fl-paper-base);
}

/* Fenced code blocks: Gothic gold frame + banner prism hairline (zero blurred outer shadow to preserve 120+ FPS scrolling) */
${R} [data-chat-group-part="response"] .md-code-block {
  border: 1px solid var(--fl-orn-primary-soft);
  box-shadow: inset 0 1px 0 var(--fl-orn-inset);
}

${ORN} [data-chat-group-part="response"] .md-code-block [data-code-block-banner] {
  position: relative;
  border-bottom: 1px solid var(--fl-orn-inset);
}

${ORN} [data-chat-group-part="response"] .md-code-block [data-code-block-banner]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1px;
  pointer-events: none;
  opacity: var(--fl-orn-detail-opacity);
  background: var(--fl-prism-line);
}

/* Tables & lists subtle gold harmony */
${R} [data-chat-group-part="response"] table th {
  border-bottom-color: var(--fl-orn-primary);
  color: var(--fl-heading);
  background: color-mix(in srgb, var(--fl-accent-soft) 38%, transparent);
}
${R} [data-chat-group-part="response"] table th:first-child {
  padding-left: 12px;
  border-top-left-radius: 8px;
}
${R} [data-chat-group-part="response"] table th:last-child {
  padding-right: 12px;
  border-top-right-radius: 8px;
}
${R} [data-chat-group-part="response"] table td {
  border-bottom-color: var(--fl-orn-primary-soft);
}
${R} [data-chat-group-part="response"] table td:first-child {
  padding-left: 12px;
}
${R} [data-chat-group-part="response"] table td:last-child {
  padding-right: 12px;
}
${R} [data-chat-group-part="response"] ul > li::marker {
  color: var(--fl-orn-primary);
}

/* ── 9. Floating Rounded Composer Card ([data-composer-card]) + Deep Seamless Bottom Scrim + 4.6 Jewel Stats ── */
/* Smooth bottom-anchored dark gradient behind the composer & stats dock masks scrolling transcript text underneath
   so stats (rounds / tok/s / cache %) stay crisp and legible; NEVER override native position: sticky / bottom: 0 / z-index: 9! */
${R} [data-phase="active"] [data-composer-seat] {
  background: linear-gradient(
    to top,
    rgba(var(--fl-bottom-scrim-rgb, 14, 8, 10), 0.96) 0px,
    rgba(var(--fl-bottom-scrim-rgb, 14, 8, 10), 0.90) 38px,
    rgba(var(--fl-bottom-scrim-rgb, 14, 8, 10), 0.56) 76px,
    transparent 136px
  ) !important;
  padding-top: 14px;
  padding-bottom: 8px;
}

/* Omit backdrop-filter on sticky composer card: blurring scrolling text + animated wallpaper every frame costs 30-50 FPS on high-Hz monitors */
${R} [data-composer-seat] [data-composer-card] {
  position: relative;
  isolation: isolate;
  border-radius: 20px !important;
  background: color-mix(in srgb, var(--fl-composer-base) min(98%, calc(var(--fl-composer-opacity, 84) * 1% + 8%)), transparent) !important;
  box-shadow:
    inset 0 0 0 1px var(--fl-orn-inset),
    0 0 0 1px var(--fl-orn-primary-soft),
    0 8px 24px var(--fl-card-shadow) !important;
  transition: box-shadow 0.2s ease, background-color 0.2s ease;
}

${ORN}[data-flandre-composer-ornaments="1"] [data-composer-seat] [data-composer-card] {
  padding: 7px 8px 5px !important;
  gap: 5px !important;
}

${R} [data-phase="active"] [data-composer-seat] [data-composer-card] [data-composer-input] {
  min-height: 28px !important;
}

${R} [data-phase="active"] [data-composer-seat] [data-composer-card] > div:last-of-type {
  padding: 2px 6px 4px !important;
}

/* 9.1b 4-Tier Semantic Permission Severity Colors — Shield SVG Icon Only (4 variable-driven rules; 4x fewer :has() checks while preserving 100% synchronous CSS fixture support!) */
${R} :is([data-slot="conversation.input.permission"], [role="menuitem"]) svg:has(path[d^="M5.08545 8.13775"]) {
  color: var(--fl-perm-ro) !important;
}
${R} :is([data-slot="conversation.input.permission"], [role="menuitem"]) svg:has(path[d^="M14 6.68994V4"]) {
  color: var(--fl-perm-ww) !important;
}
${R} :is([data-slot="conversation.input.permission"], [role="menuitem"]) svg:has(path[d^="M5.75 10.15L8 4.95"]) {
  color: var(--fl-perm-ar) !important;
}
${R} :is([data-slot="conversation.input.permission"], [role="menuitem"]) svg:has(path[d="M8 4.5V10"]) {
  color: var(--fl-perm-fa) !important;
}

${ORN}[data-flandre-composer-ornaments="1"] [data-composer-seat] [data-composer-card]::after {
  content: "";
  position: absolute;
  inset: 3px;
  border-radius: 17px;
  border: 1px solid var(--fl-orn-frame);
  pointer-events: none;
  user-select: none;
  z-index: -1;
  opacity: var(--fl-orn-detail-opacity);
  background-origin: border-box;
  background-repeat: no-repeat;
  background-position: top left, top right, bottom left, bottom right, top center, bottom center;
  background-size: 16px 16px, 16px 16px, 16px 16px, 16px 16px, 38% 1px, 38% 1px;
  background-image:
    var(--fl-corner-sm-tl),
    var(--fl-corner-sm-tr),
    var(--fl-corner-sm-bl),
    var(--fl-corner-sm-br),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent);
}

${R} [data-composer-seat] [data-composer-card]:focus-within {
  box-shadow:
    inset 0 0 0 1px var(--fl-orn-inset),
    0 0 0 1px var(--fl-accent),
    0 0 0 3px var(--fl-accent-soft),
    0 16px 42px var(--fl-card-shadow) !important;
}

/* 9.2 Floating Unified Liquid Crystal Glass Stats Capsule (Scheme B) + Silent Whisper-to-Reveal (Scheme C) — O(1) anchors, zero :has()! */
${R} [data-phase="active"] [data-composer-dock][data-fl-dock-active="1"] {
  box-sizing: border-box;
  width: fit-content;
  max-width: 100%;
  margin: 7px auto 0;
  padding: 2px 5px !important;
  min-height: 26px !important;
  gap: 0 !important;
  border-radius: 999px;
  border: 1px solid rgba(184, 41, 61, 0.22);
  background-color: transparent;
  background-image:
    radial-gradient(ellipse 64% 135% at 50% 0%, rgba(255, 255, 255, 0.94) 0%, transparent 66%),
    linear-gradient(155deg, rgba(255, 252, 248, 0.92) 0%, rgba(246, 232, 224, 0.82) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.98),
    inset 0 -1px 0 rgba(158, 116, 56, 0.18),
    0 4px 12px rgba(84, 38, 44, 0.10);
  opacity: 0.48;
  transition: opacity 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

${DARK} [data-phase="active"] [data-composer-dock][data-fl-dock-active="1"] {
  border-color: rgba(216, 182, 128, 0.28);
  background-image:
    radial-gradient(ellipse 64% 135% at 50% 0%, rgba(255, 244, 236, 0.15) 0%, transparent 66%),
    linear-gradient(155deg, rgba(64, 30, 42, 0.64) 0%, rgba(26, 15, 20, 0.78) 56%, rgba(48, 28, 32, 0.64) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 248, 242, 0.30),
    inset 0 -1px 0 rgba(6, 1, 4, 0.50),
    0 5px 14px rgba(6, 1, 4, 0.38);
}

/* Smoothly illuminate capsule when hovering the composer card or stats pill, focusing via keyboard, or opening any detail dialog */
${R} [data-phase="active"] [data-composer-card]:hover ~ [data-composer-dock][data-fl-dock-active="1"],
${R} [data-phase="active"] [data-composer-dock][data-fl-dock-active="1"]:hover,
${R} [data-phase="active"] [data-composer-dock][data-fl-dock-active="1"]:focus-within,
${R} [data-phase="active"] [data-composer-dock][data-fl-dock-open="1"] {
  opacity: 1;
  border-color: rgba(184, 41, 61, 0.34);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.98),
    inset 0 -1px 0 rgba(158, 116, 56, 0.22),
    0 5px 16px rgba(84, 38, 44, 0.14);
}

${DARK} [data-phase="active"] [data-composer-card]:hover ~ [data-composer-dock][data-fl-dock-active="1"],
${DARK} [data-phase="active"] [data-composer-dock][data-fl-dock-active="1"]:hover,
${DARK} [data-phase="active"] [data-composer-dock][data-fl-dock-active="1"]:focus-within,
${DARK} [data-phase="active"] [data-composer-dock][data-fl-dock-open="1"] {
  border-color: rgba(216, 182, 128, 0.44);
  box-shadow:
    inset 0 1px 0 rgba(255, 248, 242, 0.36),
    inset 0 -1px 0 rgba(6, 1, 4, 0.54),
    0 6px 18px rgba(6, 1, 4, 0.44),
    0 0 12px rgba(232, 74, 95, 0.10);
}

@media (hover: none) {
  ${R} [data-phase="active"] [data-composer-dock][data-fl-dock-active="1"] {
    opacity: 0.86;
  }
}

/* Inner pill typography, pill-in-pill hover glow, and restrained middle dot */
${R} [data-phase="active"] [data-composer-dock] [data-composer-stat],
${R} [data-phase="active"] [data-composer-dock] > [data-fl-dock-slot="1"] {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  font-variant-numeric: tabular-nums;
}

${R} [data-phase="active"] [data-composer-dock] button,
${R} [data-phase="active"] [data-composer-dock] [data-fl-dock-pill="1"] {
  border-radius: 999px !important;
  padding: 1px 9px;
  color: color-mix(in srgb, var(--dsw-alias-label-primary) 82%, transparent);
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

${R} [data-phase="active"] [data-composer-dock] button:active {
  transform: scale(0.955);
}

@media (hover: hover) {
  ${R} [data-phase="active"] [data-composer-dock] button:hover,
  ${R} [data-phase="active"] [data-composer-dock] button[aria-expanded="true"] {
    background-color: rgba(184, 41, 61, 0.10) !important;
    color: var(--dsw-alias-label-primary) !important;
  }

  ${DARK} [data-phase="active"] [data-composer-dock] button:hover,
  ${DARK} [data-phase="active"] [data-composer-dock] button[aria-expanded="true"] {
    background-color: rgba(232, 74, 95, 0.18) !important;
    color: var(--dsw-alias-label-primary) !important;
  }
}

${R} [data-composer-stat] span[aria-hidden="true"] {
  margin: 0 5px !important;
  opacity: 0.46;
}

/* Crisp 1px x 11px gilded vertical hairlines strictly between visible items (pure CSS ~ sibling combinator, zero :has()!) */
${R} [data-phase="active"] [data-composer-dock] [data-composer-stat="activity"] ~ [data-composer-stat="usage"]::before,
${R} [data-phase="active"] [data-composer-dock] [data-composer-stat] ~ [data-fl-dock-slot="1"]::before {
  content: "";
  display: block;
  width: 1px;
  height: 11px;
  margin: 0 2px;
  flex: none;
  background: linear-gradient(180deg, transparent 0%, var(--fl-orn-primary) 50%, transparent 100%);
  pointer-events: none;
}

/* ── B1. 24px Scarlet Devil Mansion Bottom Status Bar (shell.bottom, priority 10) ── */
${R} [data-shell-bottom] {
  background: transparent !important;
  overflow: visible !important;
}

.fl-bottom-bar {
  position: relative;
  height: 24px;
  padding: 0 calc(var(--fl-space-4) + var(--fl-bottom-right-avoid, 0px)) 0 var(--fl-space-4);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: var(--fl-sidebar-base);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  user-select: none;
  box-sizing: border-box;
  transition: padding-right 0.18s ease;
}

.fl-bottom-bar::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 1px;
  pointer-events: none;
  background: var(--fl-prism-line);
}

.fl-bottom-group {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.fl-bottom-item {
  white-space: nowrap;
  color: var(--dsw-alias-label-secondary);
}

.fl-bottom-btn {
  padding: 2px 6px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11px;
  line-height: 1.2;
  cursor: pointer;
  white-space: nowrap;
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-bottom-btn:active {
  transform: scale(0.95);
}

.fl-bottom-btn:hover,
.fl-bottom-btn[data-active="1"] {
  background: var(--fl-accent-soft);
  border-color: var(--fl-orn-primary-soft);
  color: var(--dsw-alias-label-primary);
}

.fl-jewel-sep {
  display: inline-block;
  width: 4.5px;
  height: 4.5px;
  transform: rotate(45deg);
  flex: none;
  opacity: 0.85;
  background: var(--fl-jewel-1);
}
.fl-jewel-sep[data-jewel="2"] { background: var(--fl-jewel-2); }
.fl-jewel-sep[data-jewel="3"] { background: var(--fl-jewel-3); }

/* ── 10. Right Sidebar: Flush Square Unified AGY Shell (Sharp 90deg Seam Meeting Conversation Canvas) ── */
${R} [data-rightbar-col] {
  border-left-color: transparent;
}

/* Flush square surface matching Left Sidebar & Top Title Bar continuously — zero outer gaps or rounded corners */
${R} [data-rightbar-col] [data-sidebar-right-panel="push"] [data-dockkit-host="dock"] {
  padding: 0;
}

${R} [data-rightbar-col] [data-sidebar-right-panel="push"] [data-dockkit-pane],
${R} [data-rightbar-col] [data-sidebar-right-panel="push"] [data-dockkit-empty] {
  position: relative;
  isolation: isolate;
  margin: 0;
  border-radius: 0 !important;
  background: var(--fl-sidebar-base) !important;
  backdrop-filter: none;
  box-shadow: none;
}

/* Clean vertical hairline along the sharp 90deg right edge of the conversation canvas */
${R} [data-rightbar-col] [data-sidebar-right-panel="push"] [data-dockkit-host="dock"][data-dockkit-column="0"] > [data-dockkit-pane],
${R} [data-rightbar-col] [data-sidebar-right-panel="push"] [data-dockkit-empty] {
  border-left: 1px solid var(--fl-orn-primary-soft) !important;
}

/* Matching 48x48 Gothic damask across Right Sidebar (zero conflict with ::after flash glow) */
${ORN} [data-rightbar-col] [data-sidebar-right-panel="push"] [data-dockkit-pane]::before,
${ORN} [data-rightbar-col] [data-sidebar-right-panel="push"] [data-dockkit-empty]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  user-select: none;
  opacity: var(--fl-orn-pattern-opacity);
  background-image: var(--fl-damask);
  background-size: 48px 48px;
  background-repeat: repeat;
}

${ORN} [data-rightbar-col] [data-sidebar-right-panel="push"] [data-dockkit-pane] [data-dockkit-strip] {
  position: relative;
  padding-bottom: 8px;
}

${ORN} [data-rightbar-col] [data-sidebar-right-panel="push"] [data-dockkit-pane] [data-dockkit-strip]::after {
  content: "";
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 0;
  height: 1px;
  pointer-events: none;
  opacity: var(--fl-orn-detail-opacity);
  background: var(--fl-prism-line);
}

/* Fullscreen rightbar stays full-bleed unified shell; detached floating dock windows keep rounded glass */
${R} [data-rightbar-col] [data-sidebar-right-panel="fullscreen"] [data-dockkit-pane],
${R} [data-rightbar-col] [data-sidebar-right-panel="fullscreen"] [data-dockkit-empty] {
  background: var(--fl-paper-base) !important;
}

${R} [data-rightbar-col] [data-dockkit-float] {
  border-radius: 14px;
  border: 1px solid var(--fl-orn-primary-soft);
  background: color-mix(in srgb, var(--fl-paper-base) 92%, transparent);
  backdrop-filter: blur(18px);
}

/* ── 12. Pixel Flandre Composer Companion (DOM-welded to active composer/tray via position: absolute) ── */
.fl-companion {
  position: absolute;
  top: -33px;
  left: 0;
  z-index: 6;
  display: block;
  width: 38px;
  height: 38px;
  pointer-events: none;
  cursor: pointer;
  user-select: none;
  opacity: 0;
  will-change: transform, opacity;
  transition: opacity 0.2s ease;
}

[data-fl-hero-tray="1"] > .fl-companion {
  top: -34px;
}

.fl-companion[data-visible="1"] {
  opacity: 1;
  pointer-events: auto;
}

.fl-companion-sprite {
  position: relative;
  display: block;
  width: 38px;
  height: 38px;
  overflow: hidden;
  contain: strict;
  background-repeat: no-repeat;
  background-position: 0 0;
  background-size: 100% 100%;
  background-image: var(--fl-caret-idle);
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  transform-origin: center bottom;
}

.fl-companion[data-dir="left"] .fl-companion-sprite {
  transform: scaleX(-1);
}

/* Pure GPU compositor sprite-sheet run (transform: translate3d on ::before instead of main-thread background-position!) */
.fl-companion[data-state="run"] .fl-companion-sprite {
  background-image: none;
}

.fl-companion[data-state="run"] .fl-companion-sprite::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 304px;
  height: 38px;
  background-image: var(--fl-caret-run);
  background-repeat: no-repeat;
  background-position: 0 0;
  background-size: 304px 38px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  will-change: transform;
  animation: fl-companion-run-strip 0.52s steps(8, end) infinite;
}

.fl-companion[data-hop="1"] .fl-companion-sprite {
  animation: fl-companion-hop 0.36s cubic-bezier(0.22, 1, 0.36, 1) 1;
}

@keyframes fl-companion-run-strip {
  from { transform: translate3d(0px, 0, 0); }
  to   { transform: translate3d(-304px, 0, 0); }
}

@keyframes fl-companion-hop {
  0%, 100% { transform: translateY(0); }
  42% { transform: translateY(-10px) scale(1.06); }
}

/* ── 13. Scarlet Red-Wine Click Splash ── */
.fl-click-splash-host {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9998;
  overflow: hidden;
}

.fl-splash-burst {
  position: fixed;
  width: 0;
  height: 0;
  pointer-events: none;
}

.fl-splash-ring {
  position: absolute;
  left: -10px;
  top: -10px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1.5px solid var(--fl-splash-ring, var(--fl-accent));
  box-sizing: border-box;
  will-change: transform, opacity;
}

.fl-splash-drop {
  position: absolute;
  left: 0;
  top: 0;
  border-radius: 50% 50% 50% 15%;
  will-change: transform, opacity;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.24);
}

/* ── 14. Custom Crimson Spearhead Cursor (full semantic protection: text / pointer / col-resize) ── */
${R}[data-flandre-cursor="1"],
${R}[data-flandre-cursor="1"] body {
  cursor: var(--fl-cursor-url, auto);
}
${R}[data-flandre-cursor="1"] [contenteditable="true"],
${R}[data-flandre-cursor="1"] input[type="text"],
${R}[data-flandre-cursor="1"] input[type="search"],
${R}[data-flandre-cursor="1"] input[type="url"],
${R}[data-flandre-cursor="1"] textarea,
${R}[data-flandre-cursor="1"] pre,
${R}[data-flandre-cursor="1"] code,
${R}[data-flandre-cursor="1"] .cm-content {
  cursor: text !important;
}
${R}[data-flandre-cursor="1"] a[href],
${R}[data-flandre-cursor="1"] button:not(:disabled),
${R}[data-flandre-cursor="1"] [role="button"],
${R}[data-flandre-cursor="1"] [role="tab"],
${R}[data-flandre-cursor="1"] summary,
${R}[data-flandre-cursor="1"] .fl-toggle-row,
${R}[data-flandre-cursor="1"] .fl-power-pill,
${R}[data-flandre-cursor="1"] .fl-mini-switch,
${R}[data-flandre-cursor="1"] input[type="range"] {
  cursor: pointer !important;
}
${R}[data-flandre-cursor="1"] [data-side="sidebar"],
${R}[data-flandre-cursor="1"] [data-side="rightbar"],
${R}[data-flandre-cursor="1"] [data-side="left"],
${R}[data-flandre-cursor="1"] [data-side="right"] {
  cursor: col-resize !important;
}

/* ── 15. Antigravity-Style Floating Live Tuner Drawer (right-docked, auto-avoids rightbar & sits cleanly above floating corner widgets) ── */
${R}[data-flandre-tuner-open="1"] [data-shell-overlay] {
  z-index: 10050 !important;
}

${R}[data-flandre-tuner-open="1"] .dshwv-root {
  z-index: 9990 !important;
}

${ORN} .fl-tuner-drawer::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  user-select: none;
  z-index: -1;
  background-image: var(--fl-grain-tile);
  background-size: 128px 128px;
  background-repeat: repeat;
}

${ORN} .fl-tuner-drawer::after {
  content: "";
  position: absolute;
  inset: 5px;
  border-radius: 15px;
  border: 1px solid var(--fl-orn-frame);
  pointer-events: none;
  user-select: none;
  z-index: 2;
  opacity: var(--fl-orn-detail-opacity);
  background-origin: border-box;
  background-repeat: no-repeat;
  background-position: top left, top right, bottom left, bottom right;
  background-size: 20px 20px, 20px 20px, 20px 20px, 20px 20px;
  background-image:
    var(--fl-corner-sm-tl),
    var(--fl-corner-sm-tr),
    var(--fl-corner-sm-bl),
    var(--fl-corner-sm-br);
}

/* ── 15.5 Native Settings Modal: 4-Layer Scarlet Devil Mansion Gothic Beautification ── */
/* Layer 1: Whole 824x800 Settings modal parchment/velvet frame + 28x28 Victorian corners + grain */
${R} [data-shortcut-modal="settings"] {
  isolation: isolate;
  border-radius: 20px !important;
  background: color-mix(in srgb, var(--fl-paper-base) 93%, transparent) !important;
  backdrop-filter: blur(22px);
  border: 1px solid var(--fl-orn-primary-soft);
  box-shadow:
    inset 0 0 0 1px var(--fl-orn-inset),
    0 28px 80px rgba(0, 0, 0, 0.44) !important;
}

${ORN} [data-shortcut-modal="settings"]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  user-select: none;
  z-index: 0;
  background-image: var(--fl-grain-tile);
  background-size: 128px 128px;
  background-repeat: repeat;
}

${ORN} [data-shortcut-modal="settings"]::after {
  content: "";
  position: absolute;
  inset: 6px;
  border-radius: 14px;
  border: 1px solid var(--fl-orn-frame);
  pointer-events: none;
  user-select: none;
  z-index: 6;
  opacity: var(--fl-orn-detail-opacity);
  background-origin: border-box;
  background-repeat: no-repeat;
  background-position: top left, top right, bottom left, bottom right, top center, bottom center;
  background-size: 28px 28px, 28px 28px, 28px 28px, 28px 28px, 46% 1px, 46% 1px;
  background-image:
    var(--fl-corner-tl),
    var(--fl-corner-tr),
    var(--fl-corner-bl),
    var(--fl-corner-br),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent),
    linear-gradient(90deg, transparent, var(--fl-orn-primary), transparent);
}

/* Layer 2: Left Settings navigation rail — O(1) anchors, zero :has() when Settings is closed! */
${R} [data-fl-settings-head="1"],
${R} [data-shortcut-modal="settings"] > nav {
  position: relative;
  z-index: 1;
  background: color-mix(in srgb, var(--fl-sidebar-base) 68%, transparent);
  border-right: 1px solid var(--fl-orn-primary-soft);
}

${R} [data-fl-settings-head="1"] {
  padding-bottom: 14px !important;
}

${ORN} [data-fl-settings-head="1"]::after {
  content: "";
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 2px;
  height: 1px;
  pointer-events: none;
  opacity: var(--fl-orn-detail-opacity);
  background: linear-gradient(
    90deg,
    transparent 0%,
    var(--fl-orn-secondary) 28%,
    var(--fl-orn-primary) 50%,
    var(--fl-orn-secondary) 72%,
    transparent 100%
  );
}

${ORN} [data-fl-settings-head="1"]::before {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -1px;
  width: 6px;
  height: 6px;
  transform: translateX(-50%) rotate(45deg);
  border: 1px solid var(--fl-orn-diamond);
  background: var(--fl-sidebar-base);
  pointer-events: none;
  z-index: 2;
  opacity: var(--fl-orn-detail-opacity);
}

${R} [data-shortcut-modal="settings"] > nav {
  isolation: isolate;
}

${ORN} [data-shortcut-modal="settings"] > nav::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  user-select: none;
  opacity: var(--fl-orn-pattern-opacity);
  background-image: var(--fl-damask);
  background-size: 48px 48px;
  background-repeat: repeat;
}

${R} [data-shortcut-modal="settings"] > nav button[aria-current="true"] {
  position: relative;
  background: var(--fl-accent-soft) !important;
  border: 1px solid var(--fl-orn-primary-soft) !important;
  box-shadow: inset 0 0 0 1px var(--fl-orn-inset);
  color: var(--dsw-alias-label-primary) !important;
  font-weight: 600 !important;
}

${ORN} [data-shortcut-modal="settings"] > nav button[aria-current="true"]::after {
  content: "";
  position: absolute;
  right: 12px;
  top: 50%;
  width: 4px;
  height: 4px;
  transform: translateY(-50%) rotate(45deg);
  background: var(--fl-orn-diamond);
  opacity: var(--fl-orn-detail-opacity);
  pointer-events: none;
}

/* Layer 3: Top header 1px prism hairline + Section h2 underline + Group h3 gold diamond */
${R} [data-fl-settings-action="1"] {
  position: relative;
  z-index: 1;
}

${R} [data-fl-settings-view="1"] {
  margin-bottom: 12px;
}

${ORN} [data-fl-settings-action="1"]::after {
  content: "";
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 0;
  height: 1px;
  pointer-events: none;
  opacity: var(--fl-orn-detail-opacity);
  background: var(--fl-prism-line);
}

${R} [data-shortcut-modal="settings"] [data-slot-factory="settings.section.view"] h2 {
  color: var(--fl-heading);
  padding-bottom: 8px;
  border-bottom: 1px solid transparent;
  border-image: linear-gradient(90deg, var(--fl-orn-secondary) 0%, var(--fl-orn-primary) 52%, transparent 100%) 1;
}

${ORN} [data-shortcut-modal="settings"] [data-slot-factory="settings.section.view"] section > h3 {
  position: relative;
  padding-left: 13px;
}

${ORN} [data-shortcut-modal="settings"] [data-slot-factory="settings.section.view"] section > h3::before {
  content: "";
  position: absolute;
  left: 1px;
  top: 50%;
  width: 4.5px;
  height: 4.5px;
  transform: translateY(-50%) rotate(45deg);
  background: var(--fl-orn-diamond);
  opacity: var(--fl-orn-detail-opacity);
}

/* Layer 4: Settings group cards — frosted velvet/parchment + gold hairline border */
${R} [data-fl-settings-card="1"] {
  background: color-mix(in srgb, var(--fl-paper-base) 68%, transparent) !important;
  border: 1px solid var(--fl-orn-primary-soft) !important;
  border-radius: 14px !important;
  box-shadow: inset 0 1px 0 var(--fl-orn-inset), 0 6px 18px rgba(0, 0, 0, 0.08);
}

/* Immediate visual feedback while DSH reconciles an Agent Preset switch (non-active cards disabled during state.saving) */
${R} [data-shortcut-modal="settings"] [data-agent-preset-id] button[aria-pressed="false"]:disabled:not([aria-disabled="true"]) {
  opacity: 0.62;
  cursor: progress !important;
  transition: opacity var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

/* ── 15.8 Native DSH SVG Component Harmonization (Zero :has(), Zero CSS-Module Hash Dependency) ── */
/* 1. Drag-and-drop Upload Overlay illustrations (DropOverlay.tsx, viewBox 0 0 115 84) */
${R} svg[viewBox="0 0 115 84"] rect[fill="#9CE5ED"] {
  fill: var(--fl-jewel-2) !important;
}
${R} svg[viewBox="0 0 115 84"] rect[fill="#679EFE"] {
  fill: var(--dsw-alias-state-done-primary) !important;
}
${R} svg[viewBox="0 0 115 84"] rect[fill="#3964FE"] {
  fill: var(--fl-accent) !important;
}
${R} svg[viewBox="0 0 115 84"] path[fill="#979DA6"] {
  fill: #B5A097 !important;
}
${DARK} svg[viewBox="0 0 115 84"] path[fill="#979DA6"] {
  fill: #5E4950 !important;
}
${R} svg[viewBox="0 0 115 84"] path[fill="#F59E0B"] {
  fill: #C87A2B !important;
}

/* 2. Traditional FileTypeIcon badges (markdown / code / html / word / other, viewBox 0 0 28 28) */
${R} svg[viewBox="0 0 28 28"] {
  --dsw-static-deepseek-500: #B8293D;
  --dsw-static-deepseek-450: #3A72A8;
  --dsw-static-neutral-bluish-300: #A49088;
}
${DARK} svg[viewBox="0 0 28 28"] {
  --dsw-static-deepseek-500: #D64456;
  --dsw-static-deepseek-450: #5B98CF;
  --dsw-static-neutral-bluish-300: #8D777D;
}

/* 3. Right Sidebar Terminal empty-state badge */
${R} [data-sidebar-terminal] svg[viewBox="0 0 28 28"] rect[fill="#17191d"] {
  fill: #3A242B !important;
  stroke: var(--fl-orn-primary-soft);
  stroke-width: 1px;
}
${DARK} [data-sidebar-terminal] svg[viewBox="0 0 28 28"] rect[fill="#17191d"] {
  fill: #26181E !important;
}
${R} [data-sidebar-terminal] svg[viewBox="0 0 28 28"] path[stroke="#fff"] {
  stroke: #FAF4EE !important;
}

/* 4. Right Sidebar Guide & Plugin Center fixed-palette artworks (scoped off chat-flow so Blink bloom-filter rejects chat <path>s in O(1)!) */
${R} :is([data-rightbar-col], [data-global-panel="true"], [data-shortcut-modal="settings"]) svg[viewBox="0 0 36 36"] path[stroke="#539CFA"] {
  stroke: var(--fl-jewel-3) !important;
}
${R} :is([data-rightbar-col], [data-global-panel="true"], [data-shortcut-modal="settings"]) svg[viewBox="0 0 22 22"][stroke="#A6B2C7"] {
  stroke: var(--fl-orn-primary) !important;
}
${R} :is([data-rightbar-col], [data-global-panel="true"], [data-shortcut-modal="settings"]) svg[viewBox="0 0 36 36"] path[stroke="#679EFE"],
${R} :is([data-rightbar-col], [data-global-panel="true"], [data-shortcut-modal="settings"]) svg[viewBox="0 0 36 36"] path[stroke="#658EFF"] {
  stroke: var(--fl-accent) !important;
}
${R} :is([data-rightbar-col], [data-global-panel="true"], [data-shortcut-modal="settings"]) svg[viewBox="0 0 36 36"] foreignObject > div {
  background: conic-gradient(from 90deg, #E8B858 0deg, #E84A5F 140deg, #A855F7 250deg, #E8B858 360deg) !important;
}
${R} :is([data-rightbar-col], [data-global-panel="true"], [data-shortcut-modal="settings"]) svg[viewBox="0 0 36 36"] path[fill="#4561EE"] {
  fill: var(--fl-accent) !important;
}
${R} :is([data-rightbar-col], [data-global-panel="true"], [data-shortcut-modal="settings"]) svg[viewBox="0 0 36 36"] path[fill="#658EFF"] {
  fill: var(--fl-jewel-2) !important;
}
${R} :is([data-rightbar-col], [data-global-panel="true"], [data-shortcut-modal="settings"]) svg[viewBox="0 0 36 36"] path[fill="#A797FC"] {
  fill: var(--dsw-alias-state-done-primary) !important;
}
${R} :is([data-rightbar-col], [data-global-panel="true"], [data-shortcut-modal="settings"]) svg[viewBox="0 0 36 36"] stop[stop-color="#658EFF"] {
  stop-color: #E84A5F !important;
}
${R} :is([data-rightbar-col], [data-global-panel="true"], [data-shortcut-modal="settings"]) svg[viewBox="0 0 36 36"] stop[stop-color="#54ECE7"],
${R} :is([data-rightbar-col], [data-global-panel="true"], [data-shortcut-modal="settings"]) svg[viewBox="0 0 36 36"] stop[stop-color="#69B9FF"] {
  stop-color: #E8B858 !important;
}
${R} :is([data-rightbar-col], [data-global-panel="true"], [data-shortcut-modal="settings"]) svg[viewBox="0 0 36 36"] stop[stop-color="#324DE2"] {
  stop-color: #B8293D !important;
}

/* 5. Bottom Composer ContextMeter occupancy ring (viewBox 0 0 14 14) */
${R} [data-composer-seat] svg[viewBox="0 0 14 14"] circle:first-child {
  stroke: var(--fl-orn-primary-soft) !important;
}
${R} [data-composer-seat] svg[viewBox="0 0 14 14"] circle:last-child {
  stroke: var(--fl-accent) !important;
}

/* 6. Left Sidebar workspace folder gold highlight & selected session crimson cue */
${R} [data-slot="sidebar.workspaces"] [data-row-key^="workspace:"] svg {
  color: var(--fl-jewel-2);
}
${R} [data-slot="sidebar.workspaces"] [data-row-key^="session:"][aria-selected="true"] svg {
  color: var(--fl-accent);
}

/* 7. Running session & panel spinner ring (StateDot ongoing): vivid Flandre crimson-scarlet for clear readability over glass & damask */
${R} [data-slot="sidebar.workspaces"] [data-state="ongoing"] {
  color: #D9233E;
  --dsh-state-dot-stroke: 1.75px !important;
}
${DARK} [data-slot="sidebar.workspaces"] [data-state="ongoing"] {
  color: #FF4A62;
  --dsh-state-dot-stroke: 1.75px !important;
}
${R} [data-slot="sidebar.workspaces"] [data-state="ongoing"] > span:first-child {
  opacity: 0.30;
}
${R} [data-rightbar-col] [data-state="ongoing"],
${R} [data-chat-flow] [data-state="ongoing"] {
  color: #D9233E;
}
${DARK} [data-rightbar-col] [data-state="ongoing"],
${DARK} [data-chat-flow] [data-state="ongoing"] {
  color: #FF4A62;
}

/* Pause decorative CSS animations automatically while browser tab is backgrounded */
${R}[data-flandre-page-hidden="1"] .fl-prism-bar,
${R}[data-flandre-page-hidden="1"] [data-flandre-running-prism="1"]::after,
${R}[data-flandre-page-hidden="1"] .fl-companion-sprite,
${R}[data-flandre-page-hidden="1"] .fl-companion-sprite::before {
  animation-play-state: paused !important;
}

/* ── 16. System Accessibility Fallbacks ── */
@media (prefers-reduced-motion: reduce) {
  ${R} {
    --fl-dur-spatial-fast: 0.01ms;
    --fl-dur-spatial-default: 0.01ms;
  }

  ${R}::before,
  .fl-companion,
  .fl-companion-sprite,
  .fl-companion-sprite::before,
  .fl-wallpaper-img,
  .fl-hero-sticker {
    animation: none !important;
    transition: none !important;
  }

  ${R}[data-flandre-brand="1"] [data-flandre-running-prism="1"]::after {
    animation: none !important;
    transform: translate3d(-33.3333%, 0, 0);
  }
}

@media (prefers-reduced-transparency: reduce) {
  ${R} [data-phase="active"] [data-chat-flow]:not([data-step-process-content]),
  ${R} [data-composer-seat] [data-composer-card],
  ${R} [data-fl-sidebar-col="1"],
  ${R} [data-rightbar-col] [data-sidebar-right-panel="push"] [data-dockkit-pane],
  ${R} [data-rightbar-col] [data-sidebar-right-panel="push"] [data-dockkit-empty],
  .fl-bottom-bar {
    backdrop-filter: none !important;
    background: var(--dsw-alias-bg-layer-1) !important;
  }
}
`
}

function buildStaticUiCss() {
  return `
/* Plugin own UI controls (always mounted; zero host selectors & zero :has()) */
html:not([data-flandre-theme="1"]) .fl-sidebar-footer-stack,
html:not([data-flandre-theme="1"]) .fl-tuner-drawer,
html:not([data-flandre-theme="1"]) .fl-settings-row,
html:not([data-flandre-theme="1"]) .fl-native-section,
html:not([data-flandre-theme="1"]) .fl-ledger-section {
  ${M3_SPACE_TOKENS}
  ${M3_MOTION_TOKENS}
  --fl-accent: #C83248;
  --fl-accent-soft: rgba(200, 50, 72, 0.16);
  --fl-jewel-1: #C83248;
  --fl-jewel-2: #C89B54;
  --fl-jewel-3: #497FAE;
  --fl-ver-ink: var(--dsw-alias-label-secondary);
  --fl-ui-muted: var(--dsw-alias-label-secondary);
  --fl-orn-primary: rgba(158, 116, 56, 0.44);
  --fl-orn-primary-soft: rgba(158, 116, 56, 0.24);
  --fl-orn-diamond: rgba(158, 116, 56, 0.64);
  --fl-orn-inset: rgba(158, 116, 56, 0.12);
  --fl-paper-base: var(--dsw-alias-bg-layer-1, #1b1316);
  --fl-sidebar-base: var(--dsw-alias-bg-base, #181013);
  --fl-wash-base: var(--dsw-alias-bg-base, #140e10);
  --fl-font-mono: 'JetBrains Mono', 'Cascadia Code', ui-monospace, SFMono-Regular, Menlo, monospace;
  --fl-prism-line: linear-gradient(90deg, transparent 0%, rgba(200, 50, 72, 0.30) 22%, rgba(168, 124, 56, 0.38) 50%, rgba(73, 127, 174, 0.28) 78%, transparent 100%);
}

/* ── 11. Sidebar Bottom-Left Sticker & Quick Tuner Trigger ── */
.fl-sidebar-footer-stack {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.fl-sidebar-sticker {
  position: relative;
  padding: 10px 6px 4px;
  display: flex;
  justify-content: flex-start;
  align-items: flex-end;
  pointer-events: none;
  user-select: none;
  background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--dsw-alias-bg-base) 26%, transparent));
}

.fl-sidebar-sticker::before {
  content: "";
  position: absolute;
  top: 0;
  left: 6px;
  right: 6px;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, var(--fl-orn-primary-soft) 30%, var(--fl-orn-primary) 50%, var(--fl-orn-primary-soft) 70%, transparent 100%);
}

.fl-sidebar-sticker img {
  display: block;
  max-width: 112px;
  max-height: 86px;
  width: auto;
  height: auto;
  object-fit: contain;
  opacity: 0.92;
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.22));
}

.fl-sidebar-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 32px;
  padding: 5px 10px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
  box-sizing: border-box;
}

.fl-sidebar-trigger:active {
  transform: scale(0.98);
}

.fl-sidebar-trigger:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  border-color: var(--fl-orn-primary-soft);
}

.fl-sidebar-trigger[data-active="1"] {
  background: var(--fl-accent-soft);
  border-color: var(--fl-orn-primary-soft);
}

.fl-sidebar-trigger[data-wide="0"] {
  width: 36px;
  height: 36px;
  padding: 0;
  justify-content: center;
  border-radius: 10px;
}

.fl-line-crest {
  display: block;
  flex: none;
  color: var(--dsw-alias-menu-icon, var(--dsw-alias-label-secondary));
  transition: color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-sidebar-trigger:hover .fl-trigger-crest,
.fl-sidebar-trigger[data-active="1"] .fl-trigger-crest,
.fl-tuner-crest {
  color: var(--dsw-alias-label-primary);
}

.fl-trigger-label {
  flex: 1;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fl-trigger-badge {
  font-size: 10.5px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--fl-paper-base);
  border: 1px solid var(--fl-orn-primary-soft);
  color: var(--fl-accent);
  font-weight: 600;
}

html:not([data-flandre-theme="1"]) .fl-trigger-badge {
  color: var(--dsw-alias-label-primary);
}

/* ── 12. Shared Panel Motion, Chrome & Controls (v0.4.6 Airy Scarlet Craft) ── */
@keyframes fl-drawer-enter {
  from {
    opacity: 0;
    transform: translate3d(24px, 0, 0) scale(0.982);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes fl-drawer-exit {
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
  to {
    opacity: 0;
    transform: translate3d(20px, 0, 0) scale(0.985);
  }
}

@keyframes fl-tab-reveal {
  from {
    opacity: 0;
    transform: translate3d(0, 4px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

.fl-panel-icon {
  flex: none;
  display: inline-block;
  vertical-align: middle;
}

.fl-ver-pill {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border-radius: 999px;
  font-family: var(--fl-font-mono);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.02em;
  color: var(--fl-ver-ink, var(--dsw-alias-label-secondary));
  background: color-mix(in srgb, var(--fl-orn-primary-soft) 24%, var(--fl-paper-base));
  border: 1px solid var(--fl-orn-primary-soft);
}

.fl-scope-tag {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-tertiary);
  padding: 2px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 52%, transparent);
  border: 1px solid var(--fl-orn-inset);
}

.fl-btn-with-icon,
.fl-chip-with-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

/* Floating Live Tuner Drawer (honors DSH Desktop --dsh-frame-overlay-top for Windows/macOS titlebar clearance) */
.fl-tuner-drawer,
.fl-tuner-drawer.dshwv-custmenu {
  position: fixed;
  right: calc(var(--fl-rightbar-offset, 0px) + var(--fl-space-4));
  top: var(--dsh-frame-overlay-top, var(--fl-space-4));
  bottom: calc(var(--fl-bottom-bar-h, 0px) + var(--fl-space-4));
  width: min(392px, calc(100vw - var(--fl-rightbar-offset, 0px) - var(--fl-space-8)));
  max-width: min(392px, calc(100vw - var(--fl-rightbar-offset, 0px) - var(--fl-space-8))) !important;
  max-height: none !important;
  z-index: 10050;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  background: color-mix(in srgb, var(--fl-paper-base) 94%, transparent);
  backdrop-filter: blur(24px);
  border: 1px solid var(--fl-orn-primary-soft);
  box-shadow:
    inset 0 0 0 1px var(--fl-orn-inset),
    0 28px 72px rgba(0, 0, 0, 0.38),
    inset 0 1px 0 rgba(255, 255, 255, 0.09);
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  font-family: var(--dsw-font-family);
  animation: fl-drawer-enter var(--fl-dur-spatial-default) var(--fl-spring-spatial-default);
  transition:
    right var(--fl-dur-spatial-default) var(--fl-spring-spatial-default),
    bottom var(--fl-dur-spatial-default) var(--fl-spring-spatial-default);
}

@media (max-width: 768px) {
  .fl-tuner-drawer,
  .fl-tuner-drawer.dshwv-custmenu {
    right: var(--fl-space-4);
    width: min(392px, calc(100vw - var(--fl-space-8)));
    max-width: min(392px, calc(100vw - var(--fl-space-8))) !important;
  }
}

.fl-tuner-drawer[data-closing="1"],
.fl-tuner-drawer.dshwv-custmenu[data-closing="1"] {
  pointer-events: none;
  animation: fl-drawer-exit var(--fl-dur-effects-default) var(--fl-ease-effects-default) forwards;
}

.fl-tuner-head {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--fl-space-3);
  padding: 14px 18px 12px;
  flex: none;
}

.fl-tuner-head::after {
  content: "";
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 0;
  height: 1px;
  pointer-events: none;
  background: var(--fl-prism-line);
}

.fl-tuner-title-group {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.fl-tuner-title-col {
  min-width: 0;
}

.fl-tuner-title-row {
  display: flex;
  align-items: center;
  gap: 7px;
}

.fl-tuner-title {
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: 0.01em;
}

.fl-tuner-sub {
  font-size: 11px;
  color: var(--fl-ui-muted, var(--dsw-alias-label-secondary));
  margin-top: 2px;
}

.fl-tuner-head-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.fl-tuner-close {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 42%, transparent);
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  line-height: 1;
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    border-radius var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-tuner-close:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  border-color: var(--fl-orn-primary-soft);
  color: var(--dsw-alias-label-primary);
  border-radius: 999px;
}

.fl-tuner-close:active {
  transform: scale(0.91);
}

.fl-tuner-chrome {
  position: relative;
  flex: none;
  padding: 12px 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 28%, transparent);
}

.fl-tuner-chrome::after {
  content: "";
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 0;
  height: 1px;
  pointer-events: none;
  background: linear-gradient(90deg, transparent 0%, var(--fl-orn-inset) 18%, var(--fl-orn-primary-soft) 50%, var(--fl-orn-inset) 82%, transparent 100%);
}

.fl-tuner-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 14px 16px 20px;
  scrollbar-width: thin;
  scrollbar-color: var(--fl-orn-primary-soft) transparent;
}

.fl-tab-panel {
  display: flex;
  flex-direction: column;
  gap: 14px;
  animation: fl-tab-reveal var(--fl-dur-effects-default) var(--fl-ease-effects-default);
}

.fl-tuner-card {
  padding: 16px;
  border-radius: 16px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 50%, transparent);
  border: 1px solid var(--fl-orn-inset);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.05),
    0 6px 20px rgba(0, 0, 0, 0.07);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.fl-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.fl-tuner-divider {
  height: 1px;
  margin: 0;
  background: linear-gradient(90deg, transparent 0%, var(--fl-orn-inset) 16%, var(--fl-orn-primary-soft) 50%, var(--fl-orn-inset) 84%, transparent 100%);
  opacity: 0.7;
}

.fl-strength-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fl-tuner-section-title {
  position: relative;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--dsw-alias-label-primary);
  display: flex;
  align-items: center;
  gap: 8px;
  padding-left: 12px;
}

.fl-tuner-section-title::before {
  content: "";
  position: absolute;
  left: 1px;
  top: 50%;
  width: 4.5px;
  height: 4.5px;
  transform: translateY(-50%) rotate(45deg);
  background: var(--fl-orn-diamond);
  opacity: 0.92;
}

/* Paused state banner */
.fl-paused-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--fl-accent-soft) 45%, color-mix(in srgb, var(--fl-paper-base) 80%, transparent));
  border: 1px solid var(--fl-orn-primary-soft);
}

.fl-paused-text {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}

.fl-empty-hint {
  padding: 12px 4px 4px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
  text-align: center;
}

/* Segmented Pill Tab Bar */
.fl-tab-bar {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: 13px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 60%, transparent);
  border: 1px solid var(--fl-orn-inset);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.08);
}

.fl-tab-bar[data-cols="4"] {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.fl-tab-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 10px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    box-shadow var(--fl-dur-effects-default) var(--fl-ease-effects-default);
}

.fl-tab-btn:hover {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--fl-paper-base) 42%, transparent);
}

.fl-tab-btn:active {
  transform: scale(0.965);
}

.fl-tab-btn[data-active="1"] {
  background: color-mix(in srgb, var(--fl-accent-soft) 62%, var(--fl-paper-base));
  border-color: var(--fl-orn-primary-soft);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  box-shadow:
    inset 0 1px 0 var(--fl-orn-inset),
    0 3px 10px rgba(0, 0, 0, 0.14);
}

.fl-tab-btn[data-active="1"] .fl-panel-icon {
  color: var(--fl-accent);
}

.fl-tab-btn[data-active="1"]::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 2px;
  width: 18px;
  height: 2px;
  border-radius: 999px;
  transform: translateX(-50%);
  background: linear-gradient(90deg, var(--fl-accent), var(--fl-jewel-2));
  opacity: 0.9;
}

/* One-Click Atmosphere Preset Cards */
.fl-preset-bar {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.fl-preset-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 9px 10px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--fl-paper-base) 62%, transparent);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  text-align: left;
  cursor: pointer;
  overflow: hidden;
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    box-shadow var(--fl-dur-effects-default) var(--fl-ease-effects-default);
}

.fl-preset-bar-compact .fl-preset-card {
  padding: 7px 9px;
  border-radius: 11px;
}

.fl-preset-card:hover {
  transform: translateY(-1px);
  border-color: var(--fl-orn-primary);
  background: color-mix(in srgb, var(--fl-paper-base) 82%, transparent);
  color: var(--dsw-alias-label-primary);
}

.fl-preset-card:active {
  transform: translateY(0) scale(0.97);
}

.fl-preset-card[data-active="1"] {
  border-color: var(--fl-accent);
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--fl-accent-soft) 78%, var(--fl-paper-base)),
    color-mix(in srgb, var(--fl-paper-base) 88%, transparent)
  );
  color: var(--dsw-alias-label-primary);
  box-shadow:
    inset 0 0 0 1px var(--fl-orn-primary-soft),
    0 5px 14px color-mix(in srgb, var(--fl-accent) 18%, transparent);
}

.fl-preset-head {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.fl-preset-card[data-active="1"] .fl-panel-icon {
  color: var(--fl-accent);
}

.fl-preset-name {
  font-size: 12px;
  font-weight: 600;
  line-height: 1.25;
  white-space: nowrap;
}

.fl-preset-desc {
  font-size: 11px;
  line-height: 1.3;
  color: var(--fl-ui-muted, var(--dsw-alias-label-secondary));
  white-space: nowrap;
}

.fl-preset-card[data-active="1"] .fl-preset-desc {
  color: var(--dsw-alias-label-secondary);
}

.fl-preset-gem {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 5px;
  height: 5px;
  transform: rotate(45deg);
  background: var(--fl-jewel-2);
  box-shadow: 0 0 6px color-mix(in srgb, var(--fl-jewel-2) 65%, transparent);
}

/* Jewel Slider (Crimson -> Champagne-Gold track + Faceted Diamond Thumb + Tabular Pill) */
.fl-slider-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.fl-jewel-slider {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fl-jewel-slider-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fl-jewel-slider-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
  min-width: 0;
}

.fl-jewel-slider-meta {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
}

.fl-value-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: var(--fl-font-mono);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 56%, transparent);
  border: 1px solid var(--fl-orn-inset);
}

.fl-inline-reset {
  width: 20px;
  height: 20px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-inline-reset:hover {
  color: var(--fl-accent);
  background: var(--fl-accent-soft);
  border-color: var(--fl-orn-primary-soft);
  transform: rotate(-35deg);
}

.fl-inline-reset:active {
  transform: rotate(-75deg) scale(0.92);
}

.fl-jewel-range {
  appearance: none;
  -webkit-appearance: none;
  box-sizing: border-box;
  width: 100%;
  height: 22px;
  margin: 0;
  padding: 0 3px;
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
  outline: none;
}

.fl-jewel-range:focus-visible {
  outline: 2px solid var(--fl-accent);
  outline-offset: 2px;
}

.fl-jewel-range::-webkit-slider-runnable-track {
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    var(--fl-accent) 0%,
    var(--fl-jewel-2) var(--fl-pct, 50%),
    color-mix(in srgb, var(--dsw-alias-label-tertiary) 24%, transparent) var(--fl-pct, 50%)
  );
  box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.16);
}

.fl-jewel-range::-webkit-slider-thumb {
  appearance: none;
  -webkit-appearance: none;
  width: 13px;
  height: 13px;
  margin-top: -4.5px;
  border-radius: 3px;
  transform: rotate(45deg);
  background: radial-gradient(
    circle at 32% 32%,
    #FFF4E2 0%,
    var(--fl-accent) 60%,
    color-mix(in srgb, var(--fl-accent) 72%, #24060D) 100%
  );
  border: 1.5px solid var(--fl-jewel-2);
  box-shadow:
    0 2px 6px rgba(0, 0, 0, 0.34),
    inset 0 1px 0 rgba(255, 250, 240, 0.45);
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    box-shadow var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-jewel-range:hover::-webkit-slider-thumb,
.fl-jewel-range:focus-visible::-webkit-slider-thumb {
  transform: rotate(45deg) scale(1.18);
  box-shadow:
    0 0 0 4px var(--fl-accent-soft),
    0 3px 10px rgba(0, 0, 0, 0.38);
}

.fl-jewel-range:active::-webkit-slider-thumb {
  transform: rotate(45deg) scale(1.25);
}

.fl-jewel-range::-moz-range-track {
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    var(--fl-accent) 0%,
    var(--fl-jewel-2) var(--fl-pct, 50%),
    color-mix(in srgb, var(--dsw-alias-label-tertiary) 24%, transparent) var(--fl-pct, 50%)
  );
}

.fl-jewel-range::-moz-range-thumb {
  width: 13px;
  height: 13px;
  border-radius: 3px;
  transform: rotate(45deg);
  background: var(--fl-accent);
  border: 1.5px solid var(--fl-jewel-2);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.34);
}

/* Info Tooltip Micro-Badge */
.fl-info-dot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  color: var(--fl-ui-muted, var(--dsw-alias-label-secondary));
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  flex: none;
  cursor: help;
  transition:
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-info-dot:hover {
  color: var(--fl-jewel-2);
  border-color: var(--fl-orn-primary);
  background: color-mix(in srgb, var(--fl-orn-primary-soft) 30%, transparent);
}

/* Visual Wallpaper & Chibi Sticker Gallery Cards */
.fl-visual-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.fl-visual-grid[data-cols="1"] {
  grid-template-columns: minmax(0, 1fr);
}

.fl-visual-grid[data-cols="3"] {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.fl-native-section .fl-visual-grid[data-kind="wallpaper"] {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.fl-native-section .fl-visual-grid[data-kind="wallpaper"][data-count="3"] {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.fl-native-section .fl-visual-grid[data-kind="chibi"] {
  grid-template-columns: repeat(auto-fill, minmax(124px, 1fr));
  gap: 12px;
}

.fl-native-section .fl-visual-grid[data-kind="chibi"][data-count="3"] {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.fl-native-section .fl-visual-grid[data-kind="chibi"][data-count="4"] {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

@media (max-width: 600px) {
  .fl-native-section .fl-visual-grid[data-kind="wallpaper"][data-count="3"],
  .fl-native-section .fl-visual-grid[data-kind="chibi"][data-count="4"] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.fl-tuner-drawer .fl-visual-grid[data-cols="1"] .fl-vcard-thumb {
  aspect-ratio: 22 / 9;
}

.fl-tuner-drawer .fl-visual-card[data-wide="1"] {
  grid-column: 1 / -1;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  padding: 4px 12px 4px 4px;
}

.fl-tuner-drawer .fl-visual-card[data-wide="1"] .fl-vcard-thumb {
  width: 84px;
  flex: none;
  aspect-ratio: 16 / 10;
}

.fl-tuner-drawer .fl-visual-card[data-wide="1"] .fl-vcard-follow-pill {
  font-size: 9.5px;
  padding: 2px 8px;
}

.fl-vcard-wide-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}

.fl-tuner-drawer .fl-visual-card[data-wide="1"] .fl-vcard-caption {
  padding: 0;
  text-align: left;
  font-size: 12px;
}

.fl-vcard-sub {
  font-size: 10.5px;
  line-height: 1.3;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fl-native-section .fl-vcard-sub {
  display: none;
}

.fl-native-section .fl-vcard-wide-meta {
  align-items: center;
}

.fl-vcard-check-inline {
  position: static;
  flex: none;
}

.fl-native-section .fl-vcard-check-inline {
  position: absolute;
  top: 8px;
  left: 8px;
}

.fl-visual-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 4px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--fl-paper-base) 58%, transparent);
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  text-align: left;
  overflow: hidden;
  transition:
    transform var(--fl-dur-spatial-default) var(--fl-spring-spatial-default),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    box-shadow var(--fl-dur-effects-default) var(--fl-ease-effects-default),
    background-color var(--fl-dur-effects-default) var(--fl-ease-effects-default);
}

.fl-visual-card:hover {
  transform: translateY(-2px);
  border-color: var(--fl-orn-primary);
  background: color-mix(in srgb, var(--fl-paper-base) 78%, transparent);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.16);
}

.fl-visual-card:active {
  transform: translateY(0) scale(0.975);
}

.fl-visual-card[data-active="1"] {
  border-color: var(--fl-accent);
  background: color-mix(in srgb, var(--fl-accent-soft) 72%, var(--fl-paper-base));
  color: var(--dsw-alias-label-primary);
  box-shadow:
    inset 0 0 0 1px var(--fl-orn-primary-soft),
    0 8px 20px color-mix(in srgb, var(--fl-accent) 22%, transparent);
}

.fl-vcard-thumb {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 8px;
  overflow: hidden;
  background: var(--fl-wash-base);
}

.fl-vcard-thumb img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  transition: transform var(--fl-dur-spatial-default) var(--fl-spring-spatial-default);
}

.fl-visual-card:hover .fl-vcard-thumb img {
  transform: scale(1.04);
}

.fl-visual-card[data-follow="1"] .fl-vcard-thumb img {
  filter: blur(2px) brightness(0.84) saturate(0.95);
  transform: scale(1.06);
}

.fl-vcard-follow-mask {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle, rgba(20, 10, 14, 0.08) 0%, rgba(20, 10, 14, 0.28) 100%);
}

.fl-vcard-follow-pill {
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: #FFF8F5;
  background: rgba(24, 11, 16, 0.68);
  border: 1px solid rgba(232, 184, 88, 0.44);
  backdrop-filter: blur(6px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
}

.fl-vcard-chibi-stage {
  position: relative;
  width: 100%;
  height: 80px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 58%, color-mix(in srgb, var(--fl-accent-soft) 55%, transparent) 0%, transparent 72%),
    color-mix(in srgb, var(--fl-sidebar-base) 56%, transparent);
  border: 1px solid var(--fl-orn-inset);
}

.fl-visual-grid[data-cols="3"] .fl-vcard-chibi-stage {
  height: 74px;
}

.fl-native-section .fl-vcard-chibi-stage {
  height: 90px;
}

.fl-vcard-chibi-stage img {
  max-width: 84%;
  max-height: 70px;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.26));
  transition: transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast);
}

.fl-visual-grid[data-cols="3"] .fl-vcard-chibi-stage img {
  max-height: 62px;
}

.fl-visual-card:hover .fl-vcard-chibi-stage img {
  transform: translateY(-2px) scale(1.04);
}

.fl-vcard-badge {
  position: absolute;
  top: 4px;
  right: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.03em;
  color: #FFF8F5;
  background: rgba(18, 9, 13, 0.72);
  border: 1px solid rgba(232, 184, 88, 0.48);
  backdrop-filter: blur(4px);
}

.fl-vcard-badge-soft {
  background: color-mix(in srgb, var(--fl-paper-base) 82%, transparent);
  color: var(--dsw-alias-label-secondary);
  border-color: var(--fl-orn-primary-soft);
}

@keyframes fl-check-pop {
  from {
    opacity: 0;
    transform: scale(0.45);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.fl-vcard-check {
  position: absolute;
  top: 4px;
  left: 4px;
  width: 20px;
  height: 20px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 10.5px;
  font-weight: 800;
  color: #FFFFFF;
  background: var(--fl-accent);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.36);
  animation: fl-check-pop var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast);
}

.fl-vcard-caption {
  padding: 7px 4px 4px;
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1.25;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fl-visual-card[data-active="1"] .fl-vcard-caption {
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}

.fl-vcard-motion-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 6px 6px 12px;
  border-radius: 11px;
  background: color-mix(in srgb, var(--fl-accent-soft) 38%, color-mix(in srgb, var(--dsw-alias-bg-base) 56%, transparent));
  border: 1px solid var(--fl-orn-primary-soft);
  box-shadow: inset 0 1px 0 var(--fl-orn-inset);
}

.fl-vcard-motion-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}

.fl-vcard-motion-diamond {
  width: 5px;
  height: 5px;
  flex: none;
  transform: rotate(45deg);
  background: var(--fl-orn-diamond);
}

.fl-vcard-motion-seg {
  display: inline-grid;
  grid-template-columns: repeat(2, minmax(0, auto));
  gap: 4px;
  padding: 2px;
  flex: none;
  border-radius: 9px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 68%, transparent);
  border: 1px solid var(--dsw-alias-border-l2);
}

.fl-vcard-motion-btn {
  padding: 3px 10px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.3;
  cursor: pointer;
  white-space: nowrap;
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-vcard-motion-btn:hover {
  color: var(--dsw-alias-label-primary);
}

.fl-vcard-motion-btn[data-active="1"] {
  border-radius: 999px;
  background: var(--fl-accent-soft);
  border-color: var(--fl-orn-primary);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}

.fl-vcard-motion-btn:active {
  transform: scale(0.955);
}

/* Segmented Control (2 or 3 options) */
.fl-mode-seg {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
  padding: 3px;
  border-radius: 11px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 56%, transparent);
  border: 1px solid var(--dsw-alias-border-l2);
}

.fl-mode-seg[data-cols="2"] {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.fl-mode-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    border-radius var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    box-shadow var(--fl-dur-effects-default) var(--fl-ease-effects-default);
}

.fl-mode-btn:hover {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--fl-paper-base) 42%, transparent);
}

.fl-mode-btn[data-active="1"] {
  border-radius: 999px;
  border-color: var(--fl-accent);
  background: var(--fl-accent-soft);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  box-shadow: inset 0 0 0 1px var(--fl-orn-primary-soft), 0 2px 8px rgba(0, 0, 0, 0.14);
}

.fl-mode-btn[data-active="1"] .fl-panel-icon {
  color: var(--fl-accent);
}

.fl-mode-btn:active {
  border-radius: 6px;
  transform: scale(0.965);
}

.fl-slider-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}

/* Compact Toggle Rows & Pure-Compositor M3 Switches */
.fl-toggle-stack {
  display: flex;
  flex-direction: column;
}

.fl-toggle-stack > .fl-toggle-row + .fl-toggle-row {
  border-top: 1px solid color-mix(in srgb, var(--fl-orn-inset) 85%, transparent);
}

.fl-toggle-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px 12px;
}

@media (max-width: 640px) {
  .fl-toggle-grid-2 {
    grid-template-columns: 1fr;
  }
}

.fl-toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  min-height: 36px;
  padding: 6px 0;
  font-size: 12.5px;
  line-height: 1.4;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
}

.fl-toggle-grid-2 .fl-toggle-row {
  padding: 6px 8px;
  margin: 0;
  border-radius: 10px;
  transition: background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-toggle-grid-2 .fl-toggle-row:hover {
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 42%, transparent);
}

.fl-toggle-copy {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.fl-toggle-label-line {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.fl-toggle-row small {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  line-height: 1.4;
  color: var(--dsw-alias-label-tertiary);
}

.fl-power-pill,
.fl-mini-switch {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  flex: none;
}

.fl-toggle-row input[type="checkbox"],
.fl-power-pill input[type="checkbox"],
.fl-mini-switch input[type="checkbox"] {
  appearance: none;
  -webkit-appearance: none;
  box-sizing: border-box;
  position: relative;
  width: 36px;
  height: 20px;
  margin: 0;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l3);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 76%, var(--dsw-alias-label-tertiary) 16%);
  cursor: pointer;
  flex: none;
  transition:
    background-color var(--fl-dur-effects-default) var(--fl-ease-effects-default),
    border-color var(--fl-dur-effects-default) var(--fl-ease-effects-default),
    box-shadow var(--fl-dur-effects-default) var(--fl-ease-effects-default);
}

.fl-toggle-row input[type="checkbox"]::after,
.fl-power-pill input[type="checkbox"]::after,
.fl-mini-switch input[type="checkbox"]::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: #FBF4EE;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
  transform: translate3d(0, 0, 0) scale(0.857);
  will-change: transform;
  transition: transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast);
}

.fl-toggle-row input[type="checkbox"]:active::after,
.fl-power-pill input[type="checkbox"]:active::after,
.fl-mini-switch input[type="checkbox"]:active::after {
  transform: translate3d(2px, 0, 0) scaleX(1.24) scaleY(0.96);
}

.fl-toggle-row input[type="checkbox"]:checked,
.fl-power-pill input[type="checkbox"]:checked,
.fl-mini-switch input[type="checkbox"]:checked {
  background: var(--fl-accent);
  border-color: color-mix(in srgb, var(--fl-accent) 76%, #FFFFFF 24%);
  box-shadow: 0 0 10px color-mix(in srgb, var(--fl-accent) 34%, transparent);
}

.fl-toggle-row input[type="checkbox"]:checked::after,
.fl-power-pill input[type="checkbox"]:checked::after,
.fl-mini-switch input[type="checkbox"]:checked::after {
  transform: translate3d(16px, 0, 0) scale(1);
}

.fl-toggle-row input[type="checkbox"]:checked:active::after,
.fl-power-pill input[type="checkbox"]:checked:active::after,
.fl-mini-switch input[type="checkbox"]:checked:active::after {
  transform: translate3d(13.5px, 0, 0) scaleX(1.32) scaleY(0.96);
}

/* Navigation Bridge Link Row (Drawer -> Settings Copy Tab) */
.fl-nav-link-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 10px 12px;
  border-radius: 11px;
  border: 1px solid var(--fl-orn-primary-soft);
  background: color-mix(in srgb, var(--fl-paper-base) 56%, transparent);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-nav-link-row:hover {
  background: color-mix(in srgb, var(--fl-accent-soft) 45%, var(--fl-paper-base));
  border-color: var(--fl-accent);
}

.fl-nav-link-copy {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.fl-nav-link-row .fl-panel-icon:last-child {
  color: var(--dsw-alias-label-tertiary);
  transition: transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast), color var(--fl-dur-effects-fast) ease;
}

.fl-nav-link-row:hover .fl-panel-icon:last-child {
  color: var(--fl-accent);
  transform: translateX(3px);
}

/* Text Inputs & Preset Chips */
.fl-quote-input {
  width: 100%;
  box-sizing: border-box;
  padding: 9px 12px;
  border-radius: 11px;
  border: 1px solid var(--dsw-alias-border-l3);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 86%, transparent);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12.5px;
  outline: none;
  transition: border-color var(--fl-dur-effects-fast) ease, box-shadow var(--fl-dur-effects-fast) ease;
}

.fl-quote-input:focus {
  border-color: var(--fl-accent);
  box-shadow: 0 0 0 2px var(--fl-accent-soft);
}

.fl-input-row-2 {
  display: grid;
  grid-template-columns: minmax(0, 1.8fr) minmax(0, 1fr);
  gap: 12px;
}

.fl-field-col {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.fl-field-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
  padding-left: 2px;
}

@media (max-width: 640px) {
  .fl-input-row-2 {
    grid-template-columns: 1fr;
  }
}

.fl-chip-row,
.fl-action-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.fl-chip-btn {
  padding: 4px 11px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-button-elevated-fill);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    border-radius var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-chip-btn:active {
  border-radius: 8px;
  transform: scale(0.96);
}

.fl-chip-btn:hover {
  border-color: var(--fl-accent);
  color: var(--dsw-alias-label-primary);
}

.fl-chip-btn[data-active="1"] {
  border-color: var(--fl-accent);
  background: var(--fl-accent-soft);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  box-shadow: inset 0 0 0 1px var(--fl-orn-primary-soft);
}

/* Drawer Footer */
.fl-tuner-foot {
  position: relative;
  flex: none;
  padding: 12px 16px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.fl-tuner-foot::before {
  content: "";
  position: absolute;
  left: 16px;
  right: 16px;
  top: 0;
  height: 1px;
  pointer-events: none;
  background: var(--fl-prism-line);
}

.fl-tuner-foot-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.fl-btn-subtle {
  padding: 6px 12px;
  border-radius: 9px;
  border: 1px solid var(--dsw-alias-border-l3);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 38%, transparent);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 1.3;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition:
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    border-radius var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-btn-subtle:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  border-color: var(--fl-orn-primary-soft);
  color: var(--dsw-alias-label-primary);
}

.fl-btn-subtle:active {
  border-radius: 6px;
  transform: scale(0.965);
}

/* Native Settings -> General row */
.fl-settings-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
}

.fl-settings-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.fl-settings-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
  display: flex;
  align-items: center;
  gap: 8px;
}

.fl-settings-desc {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
}

.fl-settings-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

/* Dedicated Native Settings Configuration Center */
.fl-native-section,
.fl-native-section.dshwv-custmenu {
  display: flex;
  flex-direction: column;
  gap: 18px;
  width: 100%;
  max-width: none !important;
  max-height: none !important;
  min-width: 0;
  padding: 4px 0 28px;
  color: var(--dsw-alias-label-primary);
}

.fl-native-hero-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 16px 20px;
  border-radius: 16px;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--fl-accent-soft) 68%, var(--fl-paper-base)),
    color-mix(in srgb, var(--fl-paper-base) 82%, transparent)
  );
  border: 1px solid var(--fl-orn-primary-soft);
  box-shadow: inset 0 0 0 1px var(--fl-orn-inset), 0 8px 24px rgba(0, 0, 0, 0.08);
}

.fl-native-banner-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.fl-native-banner-copy {
  min-width: 0;
}

.fl-native-banner-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.fl-native-banner-title {
  font-size: 15.5px;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: var(--dsw-alias-label-primary);
}

.fl-native-banner-sub {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
  margin-top: 3px;
}

.fl-native-head-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: none;
}

.fl-native-deck {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 18px;
  border-radius: 16px;
  background: color-mix(in srgb, var(--fl-paper-base) 62%, transparent);
  border: 1px solid var(--fl-orn-inset);
}

.fl-deck-row-inline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.fl-deck-row-inline .fl-seg-inline-block {
  min-width: min(336px, 100%);
  flex: 0 1 360px;
}

.fl-deck-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.fl-deck-label {
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--dsw-alias-label-secondary);
}

.fl-native-card {
  padding: 20px;
  background: color-mix(in srgb, var(--fl-paper-base) 68%, transparent) !important;
  border: 1px solid var(--fl-orn-primary-soft) !important;
  border-radius: 16px !important;
  box-shadow: inset 0 1px 0 var(--fl-orn-inset), 0 6px 20px rgba(0, 0, 0, 0.07);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.fl-native-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 24px;
}

.fl-json-tools {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.fl-json-import-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fl-json-textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--fl-orn-primary-soft);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font-family: var(--fl-font-mono);
  font-size: 11.5px;
  line-height: 1.5;
  resize: vertical;
  min-height: 84px;
}

.fl-json-textarea:focus {
  outline: none;
  border-color: var(--fl-accent);
  box-shadow: 0 0 0 2px var(--fl-accent-soft);
}

.fl-json-import-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.fl-json-status {
  font-size: 12px;
  line-height: 1.4;
  color: var(--dsw-alias-state-success-primary);
}

.fl-json-status[data-state="error"] {
  color: var(--dsw-alias-state-error-primary);
}

/* ── 13. Standalone Scarlet Grimoire Token Ledger ('settings.section' flandre-ledger) ── */
.fl-ledger-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 18px;
}

.fl-ledger-hero {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px 20px 16px;
  border-radius: 16px;
  background:
    radial-gradient(120% 100% at 100% 0%, color-mix(in srgb, var(--fl-accent) 14%, transparent) 0%, transparent 62%),
    radial-gradient(90% 90% at 0% 100%, color-mix(in srgb, var(--fl-jewel-2) 12%, transparent) 0%, transparent 58%),
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 92%, transparent);
  border: 1px solid var(--fl-orn-primary-soft);
  box-shadow:
    inset 0 1px 0 rgba(255, 250, 240, 0.08),
    0 10px 28px rgba(0, 0, 0, 0.14);
  overflow: hidden;
}

.fl-ledger-hero::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 2px;
  background: linear-gradient(90deg, #E84A5F 0%, #F28C38 18%, #E8B858 34%, #52B788 52%, #38BDF8 68%, #6FA9D8 84%, #A855F7 100%);
  opacity: 0.72;
  pointer-events: none;
}

.fl-ledger-hero-main {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}

.fl-ledger-medallion {
  position: relative;
  width: 68px;
  height: 68px;
  flex: none;
  border-radius: 999px;
  padding: 2.5px;
  background: linear-gradient(135deg, rgba(232, 74, 95, 0.72), rgba(216, 182, 128, 0.88), rgba(168, 85, 247, 0.56));
  box-shadow:
    0 6px 18px rgba(0, 0, 0, 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.38);
}

.fl-ledger-medallion-inner {
  width: 100%;
  height: 100%;
  border-radius: 999px;
  overflow: hidden;
  background: radial-gradient(
    circle at 50% 42%,
    color-mix(in srgb, var(--fl-accent) 22%, var(--dsw-alias-bg-base)) 0%,
    var(--dsw-alias-bg-base) 76%
  );
}

.fl-ledger-medallion-img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  transform: scale(1.85);
  transform-origin: 50% 1%;
}

.fl-ledger-hero-copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1;
}

.fl-ledger-eyebrow {
  font-family: var(--fl-font-serif, 'Cormorant Garamond', Georgia, serif);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--fl-jewel-2);
  text-transform: uppercase;
}

.fl-ledger-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.fl-ledger-title {
  margin: 0;
  font-size: 17.5px;
  font-weight: 700;
  line-height: 1.25;
  color: var(--dsw-alias-label-primary) !important;
  letter-spacing: 0.01em;
}

.fl-ledger-source-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  font-family: var(--fl-font-mono);
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 64%, transparent);
  border: 1px solid var(--dsw-alias-border-l2);
}

.fl-ledger-quote {
  margin: 2px 0 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--dsw-alias-label-secondary);
}

.fl-ledger-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 10px;
  border-top: 1px solid color-mix(in srgb, var(--fl-orn-primary-soft) 55%, transparent);
}

.fl-ledger-range-group {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 68%, transparent);
  border: 1px solid var(--dsw-alias-border-l2);
}

.fl-ledger-range-btn {
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  font-weight: 500;
  padding: 5px 10px;
  border-radius: 7px;
  cursor: pointer;
  transition:
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast);
}

.fl-ledger-range-btn:hover {
  color: var(--dsw-alias-label-primary);
}

.fl-ledger-range-btn[data-active="1"] {
  background: var(--fl-accent);
  color: #FFF8F2;
  font-weight: 600;
  box-shadow: 0 2px 8px color-mix(in srgb, var(--fl-accent) 36%, transparent);
}

.fl-ledger-range-btn:focus-visible,
.fl-ledger-tab:focus-visible,
.fl-ledger-spec-seg:focus-visible,
.fl-ledger-legend-item:focus-visible,
.fl-ledger-project-btn:focus-visible {
  outline: 2px solid var(--fl-accent);
  outline-offset: 2px;
}

.fl-ledger-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.fl-ledger-action-btn {
  font-size: 11.5px;
  padding: 5px 10px;
}

/* Asymmetric 12-Col Editorial Bento Grid (zero overflow at billion-scale numbers) */
.fl-ledger-bento {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 12px;
  transition: opacity var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-ledger-bento[data-loading="1"] {
  opacity: 0.62;
}

.fl-bento-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px 16px;
  border-radius: 15px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  min-width: 0;
  overflow: hidden;
}

.fl-bento-hero {
  grid-column: span 7;
  justify-content: space-between;
  border-color: var(--fl-orn-primary-soft);
  background:
    radial-gradient(110% 120% at 100% 0%, color-mix(in srgb, var(--fl-accent) 13%, transparent) 0%, transparent 64%),
    radial-gradient(90% 90% at 0% 100%, color-mix(in srgb, var(--fl-jewel-2) 10%, transparent) 0%, transparent 60%),
    var(--dsw-alias-bg-layer-1);
}

.fl-bento-hero-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fl-bento-calls-pill {
  font-family: var(--fl-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 10.5px;
  padding: 2px 8px;
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 64%, transparent);
  border: 1px solid var(--dsw-alias-border-l2);
  white-space: nowrap;
}

.fl-bento-hero-num {
  font-family: var(--fl-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 31px;
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: var(--dsw-alias-label-primary);
  margin: 2px 0 4px;
}

.fl-bento-subgrid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.fl-bento-subcell {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 7px 9px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 56%, transparent);
  border: 1px solid var(--dsw-alias-border-l2);
  min-width: 0;
}

.fl-bento-sublbl {
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}

.fl-bento-subval {
  font-family: var(--fl-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  font-weight: 700;
  color: var(--dsw-alias-label-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fl-bento-cache {
  grid-column: span 5;
  justify-content: space-between;
}

.fl-bento-cache-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.fl-bento-cache-copy {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.fl-bento-cache-num {
  font-family: var(--fl-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: var(--dsw-alias-label-primary);
}

.fl-bento-cache-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 8px;
  padding: 7px 10px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 56%, transparent);
  border: 1px solid var(--dsw-alias-border-l2);
  font-family: var(--fl-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
}

.fl-bento-cache-stat {
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  white-space: nowrap;
}

.fl-bento-cache-stat-muted {
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}

.fl-bento-spectrum {
  grid-column: span 7;
}

.fl-bento-tide {
  grid-column: span 5;
  justify-content: space-between;
}

.fl-bento-footprint {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}

.fl-bento-fp-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 6px 4px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 54%, transparent);
  border: 1px solid var(--dsw-alias-border-l2);
  min-width: 0;
}

.fl-bento-fp-val {
  font-family: var(--fl-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.15;
  color: var(--dsw-alias-label-primary);
  white-space: nowrap;
}

.fl-bento-fp-lbl {
  font-size: 10px;
  line-height: 1.2;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}

.fl-ledger-ring {
  flex: none;
  color: var(--dsw-alias-label-secondary);
}

.fl-ledger-kpi-label {
  font-size: 11px;
  font-weight: 550;
  letter-spacing: 0.02em;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fl-ledger-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fl-ledger-card-title {
  font-size: 12.5px;
  font-weight: 650;
  color: var(--dsw-alias-label-primary);
}

.fl-ledger-card-hint {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
}

.fl-ledger-spectrum {
  display: flex;
  gap: 3px;
  height: 12px;
  width: 100%;
  border-radius: 999px;
  overflow: hidden;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 70%, transparent);
}

.fl-ledger-spec-seg {
  border: none;
  padding: 0;
  height: 100%;
  min-width: 6px;
  cursor: pointer;
  border-radius: 3px;
  opacity: 0.88;
  transition:
    opacity var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    transform var(--fl-dur-spatial-fast) var(--fl-spring-spatial-fast);
}

.fl-ledger-spec-seg:hover,
.fl-ledger-spec-seg[data-active="1"] {
  opacity: 1;
  transform: scaleY(1.18);
}

.fl-ledger-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 8px;
}

.fl-ledger-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 45%, transparent);
  color: var(--dsw-alias-label-primary);
  font-size: 11px;
  cursor: pointer;
  max-width: 100%;
}

.fl-ledger-legend-item[data-active="1"] {
  border-color: var(--fl-accent);
  background: var(--fl-accent-soft);
}

.fl-ledger-legend-name {
  max-width: 146px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--fl-font-mono);
  font-size: 10.5px;
}

.fl-ledger-legend-prov {
  font-family: var(--fl-font-mono);
  font-size: 9.5px;
  padding: 0 5px;
  border-radius: 4px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 85%, transparent);
  max-width: 72px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fl-ledger-legend-pct {
  font-family: var(--fl-font-mono);
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}

.fl-ledger-legend-more {
  display: inline-flex;
  align-items: center;
  padding: 3px 8px;
  border-radius: 999px;
  font-family: var(--fl-font-mono);
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 40%, transparent);
  border: 1px dashed var(--fl-orn-primary-soft);
}

.fl-ledger-gem-dot {
  width: 7px;
  height: 7px;
  border-radius: 2px;
  transform: rotate(45deg);
  flex: none;
  display: inline-block;
}

.fl-ledger-gem-diamond {
  width: 9px;
  height: 9px;
  border-radius: 2px;
  transform: rotate(45deg);
  flex: none;
  display: inline-block;
  box-shadow: 0 0 0 1px rgba(255, 250, 240, 0.25);
}

.fl-ledger-sparkline {
  display: grid;
  grid-template-columns: repeat(14, minmax(0, 1fr));
  align-items: end;
  gap: 5px;
  height: 72px;
  padding-top: 6px;
}

.fl-ledger-spark-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 5px;
  height: 100%;
  min-width: 0;
}

.fl-ledger-spark-bar {
  width: 100%;
  border-radius: 4px 4px 2px 2px;
  background: linear-gradient(180deg, var(--fl-jewel-2) 0%, var(--fl-accent) 100%);
  opacity: 0.78;
  transition: opacity var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-ledger-spark-col:hover .fl-ledger-spark-bar {
  opacity: 1;
}

.fl-ledger-spark-bar[data-today="1"] {
  background: linear-gradient(180deg, #F6D89B 0%, #E84A5F 100%);
  opacity: 1;
}

.fl-ledger-spark-bar[data-empty="1"] {
  background: var(--dsw-alias-border-l2);
  opacity: 0.45;
}

.fl-ledger-spark-lbl {
  font-family: var(--fl-font-mono);
  font-size: 9.5px;
  line-height: 1;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  height: 10px;
}

.fl-ledger-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 2px 4px;
}

.fl-ledger-divider-line {
  flex: 1;
  height: 1px;
  background: var(--fl-prism-line);
}

.fl-ledger-divider-gems {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.fl-ledger-detail-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fl-ledger-detail-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.fl-ledger-tabs {
  display: inline-flex;
  gap: 6px;
}

.fl-ledger-tab {
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 550;
  padding: 6px 13px;
  border-radius: 999px;
  cursor: pointer;
  transition:
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-ledger-tab:hover {
  color: var(--dsw-alias-label-primary);
  border-color: var(--fl-orn-primary-soft);
}

.fl-ledger-tab[data-active="1"] {
  background: var(--fl-accent-soft);
  border-color: var(--fl-accent);
  color: var(--dsw-alias-label-primary);
  font-weight: 650;
}

.fl-ledger-filter-summary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.fl-ledger-provider-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 76%, transparent);
  border: 1px solid var(--dsw-alias-border-l2);
}

.fl-ledger-prov-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
  margin-right: 2px;
  white-space: nowrap;
}

.fl-ledger-prov-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 56%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-family: var(--fl-font-mono);
  cursor: pointer;
  transition:
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-ledger-prov-chip:hover {
  color: var(--dsw-alias-label-primary);
  border-color: var(--fl-orn-primary-soft);
}

.fl-ledger-prov-chip[data-active="1"] {
  background: var(--fl-accent-soft);
  border-color: var(--fl-accent);
  color: var(--dsw-alias-label-primary);
  font-weight: 650;
}

.fl-ledger-prov-name {
  max-width: 116px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fl-ledger-prov-tok {
  font-size: 10px;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
}

.fl-ledger-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.fl-ledger-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 13px 15px;
  border-radius: 13px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  transition:
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    box-shadow var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-ledger-row[data-highlight="1"] {
  border-color: var(--fl-accent);
  box-shadow: 0 0 0 2px var(--fl-accent-soft);
}

.fl-ledger-project-row {
  padding: 0;
  overflow: hidden;
}

.fl-ledger-project-btn {
  width: 100%;
  border: none;
  background: transparent;
  text-align: left;
  padding: 13px 15px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  cursor: pointer;
  color: inherit;
  font-family: inherit;
}

.fl-ledger-project-btn:hover {
  background: color-mix(in srgb, var(--fl-accent-soft) 35%, transparent);
}

.fl-ledger-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.fl-ledger-row-id {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex-wrap: wrap;
}

.fl-ledger-proj-id {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  flex: 1;
}

.fl-ledger-chev {
  font-size: 12px;
  line-height: 1.5;
  color: var(--fl-jewel-2);
  flex: none;
  width: 12px;
}

.fl-ledger-proj-titles {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.fl-ledger-model-name {
  font-family: var(--fl-font-mono);
  font-size: 12.5px;
  font-weight: 650;
  color: var(--dsw-alias-label-primary);
  word-break: break-all;
}

.fl-ledger-proj-path {
  font-family: var(--fl-font-mono);
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 440px;
}

.fl-ledger-provider-pill {
  padding: 1px 7px;
  border-radius: 6px;
  font-size: 10.5px;
  font-family: var(--fl-font-mono);
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 65%, transparent);
  border: 1px solid var(--dsw-alias-border-l2);
}

.fl-ledger-provider-btn {
  cursor: pointer;
  transition:
    border-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast),
    background-color var(--fl-dur-effects-fast) var(--fl-ease-effects-fast);
}

.fl-ledger-provider-btn:hover,
.fl-ledger-provider-btn[data-active="1"] {
  border-color: var(--fl-accent);
  color: var(--dsw-alias-label-primary);
  background: var(--fl-accent-soft);
}

.fl-ledger-row-total {
  display: inline-flex;
  align-items: baseline;
  gap: 7px;
  flex: none;
}

.fl-ledger-num-strong {
  font-family: var(--fl-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 15px;
  font-weight: 700;
  color: var(--dsw-alias-label-primary);
}

.fl-ledger-share-badge {
  font-family: var(--fl-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
}

.fl-ledger-bar-track {
  width: 100%;
  height: 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 72%, transparent);
  overflow: hidden;
}

.fl-ledger-bar-fill {
  height: 100%;
  border-radius: 999px;
  opacity: 0.9;
}

.fl-ledger-bar-project {
  background: linear-gradient(90deg, var(--fl-accent) 0%, var(--fl-jewel-2) 100%);
}

.fl-ledger-chips {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.fl-ledger-chip {
  font-family: var(--fl-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 10.5px;
  padding: 2px 7px;
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 56%, transparent);
  border: 1px solid var(--dsw-alias-border-l2);
}

.fl-ledger-chip-cache {
  border-color: color-mix(in srgb, var(--fl-jewel-2) 45%, var(--dsw-alias-border-l2));
  color: var(--dsw-alias-label-primary);
}

.fl-ledger-chip-reason {
  border-color: color-mix(in srgb, #A855F7 45%, var(--dsw-alias-border-l2));
}

.fl-ledger-chip-meta {
  margin-left: auto;
  font-family: var(--fl-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
}

.fl-ledger-sublist {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 15px 14px 34px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 48%, transparent);
  border-top: 1px solid var(--dsw-alias-border-l2);
}

.fl-ledger-subrow {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 11px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
}

.fl-ledger-subrow-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fl-ledger-submodel-name {
  font-family: var(--fl-font-mono);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}

.fl-ledger-subnum {
  font-family: var(--fl-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--dsw-alias-label-primary);
}

.fl-ledger-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 8px;
  padding: 28px 20px;
  border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px dashed var(--fl-orn-primary-soft);
}

.fl-ledger-empty-title {
  font-size: 13.5px;
  font-weight: 650;
  color: var(--dsw-alias-label-primary);
}

.fl-ledger-empty-sub {
  margin: 0;
  max-width: 420px;
  font-size: 12px;
  line-height: 1.55;
  color: var(--dsw-alias-label-secondary);
}

.fl-ledger-clear-hi {
  font-size: 11px;
  padding: 4px 9px;
}

@media (max-width: 720px) {
  .fl-bento-hero,
  .fl-bento-cache,
  .fl-bento-spectrum,
  .fl-bento-tide {
    grid-column: span 12;
  }
  .fl-ledger-proj-path {
    max-width: 220px;
  }
}

@media (max-width: 640px) {
  .fl-native-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fl-tuner-drawer,
  .fl-tuner-drawer.dshwv-custmenu,
  .fl-vcard-check,
  .fl-tab-panel {
    animation: none !important;
  }

  .fl-sidebar-footer-stack,
  .fl-tuner-drawer,
  .fl-settings-row,
  .fl-native-section {
    --fl-dur-spatial-fast: 0.01ms;
    --fl-dur-spatial-default: 0.01ms;
  }
}

`
}
//#endregion

//#region src/effects.js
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

function installPrismBar(store) {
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

function triggerPrismSweep() {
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

function setPrismStreaming(streaming) {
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
function installViewportWallpaper() {
  return () => {}
}

/* ── 2. Rightbar & Bottom-Right Widget Avoidance (Zero document.body subtree/style observation!) ── */
function installRightbarAvoidance(store) {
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

function installClickSplash(store) {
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

function installComposerCompanion(store, isAiRunning) {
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

function installStyleAnchors(store) {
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

function disposeBootSplashPreview() {
  if (activeBootPreviewDispose) {
    activeBootPreviewDispose()
    activeBootPreviewDispose = null
  }
}

function previewBootSplash(isDark, lineartUrl, bokehUrl) {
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
//#endregion

//#region src/atmosphere.js
/**
 * dsh-theme-flandre — Native Hero Live Atmosphere Particle Engine (Wallpaper-Engine-grade).
 *
 * Scene-adaptive real-time overlay mounted ONLY inside the Hero wallpaper canvas
 * (0 Hz / unmounted during Active Chat, background tabs, or prefers-reduced-motion):
 *  - colonnade    : Volumetric diagonal morning god-rays + warm sunlit/prism dust motes
 *  - patisserie   : 3D-tumbling golden autumn leaves + sunlit afternoon dust motes
 *  - crymachina   : Rising cerulean moonlight crystal sparks + left-candelabra warm embers
 *  - midnight-rain: Depth-layered soft night rain streaks + cobblestone puddle ripples + amber lamp mist bokeh
 *
 * Performance: all glow/leaf sprites are pre-rendered once to tiny offscreen canvases
 * (zero per-frame gradient or shadowBlur allocations), throttled to 30 fps (~0.25 ms/frame).
 */

function atmPrefersReducedMotion() {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function makeGlowSprite(size, innerHex, midRgba, outerRgba) {
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const g = c.getContext('2d')
  if (!g) return c
  const r = size / 2
  const grad = g.createRadialGradient(r, r, 0, r, r, r)
  grad.addColorStop(0, innerHex)
  grad.addColorStop(0.28, midRgba)
  grad.addColorStop(0.68, outerRgba)
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  return c
}

function makeSparkleSprite(size, coreColor, haloRgba) {
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const g = c.getContext('2d')
  if (!g) return c
  const r = size / 2
  const grad = g.createRadialGradient(r, r, 0, r, r, r)
  grad.addColorStop(0, coreColor)
  grad.addColorStop(0.32, haloRgba)
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  // Delicate 4-point star glint
  g.save()
  g.translate(r, r)
  g.fillStyle = coreColor
  g.globalAlpha = 0.88
  g.beginPath()
  g.moveTo(0, -r * 0.72)
  g.quadraticCurveTo(r * 0.08, -r * 0.08, r * 0.72, 0)
  g.quadraticCurveTo(r * 0.08, r * 0.08, 0, r * 0.72)
  g.quadraticCurveTo(-r * 0.08, r * 0.08, -r * 0.72, 0)
  g.quadraticCurveTo(-r * 0.08, -r * 0.08, 0, -r * 0.72)
  g.closePath()
  g.fill()
  g.restore()
  return c
}

function makeMapleLeafSprite(size, fillTop, fillBot, veinColor) {
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const g = c.getContext('2d')
  if (!g) return c
  const cx = size / 2
  const cy = size / 2
  const s = size * 0.42
  g.save()
  g.translate(cx, cy)
  const grad = g.createLinearGradient(-s, -s, s, s)
  grad.addColorStop(0, fillTop)
  grad.addColorStop(1, fillBot)
  g.fillStyle = grad
  // Delicate 5-lobed anime autumn maple leaf silhouette
  g.beginPath()
  g.moveTo(0, -s * 1.05)
  g.quadraticCurveTo(s * 0.18, -s * 0.52, s * 0.26, -s * 0.42)
  g.lineTo(s * 0.88, -s * 0.56)
  g.quadraticCurveTo(s * 0.58, -s * 0.16, s * 0.46, -s * 0.04)
  g.lineTo(s * 0.94, s * 0.24)
  g.quadraticCurveTo(s * 0.46, s * 0.36, s * 0.26, s * 0.40)
  g.lineTo(s * 0.34, s * 0.72)
  g.quadraticCurveTo(s * 0.10, s * 0.58, 0, s * 0.64)
  g.quadraticCurveTo(-s * 0.10, s * 0.58, -s * 0.34, s * 0.72)
  g.lineTo(-s * 0.26, s * 0.40)
  g.quadraticCurveTo(-s * 0.46, s * 0.36, -s * 0.94, s * 0.24)
  g.lineTo(-s * 0.46, -s * 0.04)
  g.quadraticCurveTo(-s * 0.58, -s * 0.16, -s * 0.88, -s * 0.56)
  g.lineTo(-s * 0.26, -s * 0.42)
  g.quadraticCurveTo(-s * 0.18, -s * 0.52, 0, -s * 1.05)
  g.closePath()
  g.fill()
  // Soft sunlit rim + branching veins + tiny stem
  g.strokeStyle = 'rgba(255, 250, 228, 0.56)'
  g.lineWidth = Math.max(0.75, size * 0.024)
  g.stroke()
  g.beginPath()
  g.moveTo(0, -s * 0.82)
  g.lineTo(0, s * 1.04)
  g.moveTo(0, s * 0.18)
  g.lineTo(s * 0.64, -s * 0.36)
  g.moveTo(0, s * 0.18)
  g.lineTo(-s * 0.64, -s * 0.36)
  g.moveTo(0, s * 0.36)
  g.lineTo(s * 0.66, s * 0.18)
  g.moveTo(0, s * 0.36)
  g.lineTo(-s * 0.66, s * 0.18)
  g.strokeStyle = veinColor
  g.lineWidth = Math.max(0.75, size * 0.026)
  g.stroke()
  g.restore()
  return c
}

function makeIvyLeafSprite(size, fillTop, fillBot, veinColor) {
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const g = c.getContext('2d')
  if (!g) return c
  const cx = size / 2
  const cy = size / 2
  const s = size * 0.42
  g.save()
  g.translate(cx, cy)
  const grad = g.createLinearGradient(-s, -s, s, s)
  grad.addColorStop(0, fillTop)
  grad.addColorStop(1, fillBot)
  g.fillStyle = grad
  // 3-lobed warm golden ivy leaf matching the storefront canopy vines
  g.beginPath()
  g.moveTo(0, -s * 1.02)
  g.bezierCurveTo(s * 0.24, -s * 0.48, s * 0.42, -s * 0.36, s * 0.88, -s * 0.16)
  g.bezierCurveTo(s * 0.70, s * 0.24, s * 0.46, s * 0.56, 0, s * 0.68)
  g.bezierCurveTo(-s * 0.46, s * 0.56, -s * 0.70, s * 0.24, -s * 0.88, -s * 0.16)
  g.bezierCurveTo(-s * 0.42, -s * 0.36, -s * 0.24, -s * 0.48, 0, -s * 1.02)
  g.closePath()
  g.fill()
  g.strokeStyle = 'rgba(255, 248, 224, 0.50)'
  g.lineWidth = Math.max(0.75, size * 0.024)
  g.stroke()
  g.beginPath()
  g.moveTo(0, -s * 0.80)
  g.lineTo(0, s * 1.02)
  g.moveTo(0, s * 0.24)
  g.lineTo(s * 0.58, -s * 0.10)
  g.moveTo(0, s * 0.24)
  g.lineTo(-s * 0.58, -s * 0.10)
  g.strokeStyle = veinColor
  g.lineWidth = Math.max(0.75, size * 0.026)
  g.stroke()
  g.restore()
  return c
}

function makePetalSprite(size) {
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const g = c.getContext('2d')
  if (!g) return c
  const cx = size / 2
  const cy = size / 2
  const s = size * 0.4
  g.save()
  g.translate(cx, cy)
  const grad = g.createRadialGradient(-s * 0.15, -s * 0.2, 0, 0, 0, s * 1.1)
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)')
  grad.addColorStop(0.65, 'rgba(255, 244, 246, 0.90)')
  grad.addColorStop(1, 'rgba(232, 198, 208, 0.75)')
  g.fillStyle = grad
  g.beginPath()
  g.moveTo(0, -s * 0.9)
  g.bezierCurveTo(s * 0.92, -s * 0.78, s * 0.96, s * 0.48, 0, s * 0.92)
  g.bezierCurveTo(-s * 0.96, s * 0.48, -s * 0.92, -s * 0.78, 0, -s * 0.9)
  g.closePath()
  g.fill()
  g.restore()
  return c
}

const spriteCache = new Map()
function getSprites(scene) {
  if (spriteCache.has(scene)) return spriteCache.get(scene)
  let set
  if (scene === 'colonnade') {
    set = {
      motes: [
        makeGlowSprite(24, '#FFFDF5', 'rgba(255, 224, 152, 0.88)', 'rgba(255, 198, 118, 0.24)'),
        makeGlowSprite(24, '#FFF7FA', 'rgba(255, 184, 206, 0.82)', 'rgba(248, 152, 186, 0.20)'),
        makeSparkleSprite(28, '#FFFFFF', 'rgba(130, 206, 255, 0.78)'),
        makeSparkleSprite(28, '#FFF9E8', 'rgba(255, 196, 108, 0.82)'),
      ],
    }
  } else if (scene === 'patisserie') {
    set = {
      leaves: [
        makeMapleLeafSprite(40, '#F8D46A', '#D9892A', 'rgba(156, 86, 20, 0.46)'),
        makeIvyLeafSprite(38, '#F4B24B', '#C96626', 'rgba(142, 62, 18, 0.44)'),
        makeMapleLeafSprite(38, '#FCE398', '#E0A442', 'rgba(168, 106, 30, 0.42)'),
        makeMapleLeafSprite(36, '#E67A5E', '#B63E3B', 'rgba(122, 32, 34, 0.44)'),
      ],
      motes: [
        makeGlowSprite(20, '#FFFDF2', 'rgba(255, 236, 178, 0.74)', 'rgba(255, 214, 130, 0.14)'),
      ],
    }
  } else if (scene === 'crymachina' || scene === 'dark-classic') {
    set = {
      motes: [
        makeGlowSprite(26, '#F0FAFF', 'rgba(125, 211, 252, 0.76)', 'rgba(56, 189, 248, 0.14)'),
        makeSparkleSprite(28, '#FFFFFF', 'rgba(165, 226, 255, 0.72)'),
        makeGlowSprite(24, '#F8F0FF', 'rgba(196, 181, 253, 0.66)', 'rgba(168, 85, 247, 0.14)'),
        makeSparkleSprite(24, '#FFF0F3', 'rgba(251, 113, 133, 0.68)'),
      ],
      embers: [
        makeGlowSprite(22, '#FFF7D6', 'rgba(251, 191, 36, 0.82)', 'rgba(245, 130, 32, 0.16)'),
      ],
    }
  } else if (scene === 'midnight-rain') {
    set = {
      motes: [
        makeGlowSprite(28, '#FFF8E2', 'rgba(255, 210, 128, 0.56)', 'rgba(245, 174, 82, 0.10)'),
        makeGlowSprite(24, '#EEF6FF', 'rgba(166, 204, 248, 0.44)', 'rgba(116, 162, 230, 0.08)'),
      ],
    }
  } else {
    // light-classic (misty lake white rose)
    set = {
      petals: [makePetalSprite(26)],
      motes: [
        makeGlowSprite(22, '#FFFFFF', 'rgba(232, 242, 255, 0.72)', 'rgba(196, 218, 245, 0.14)'),
        makeSparkleSprite(24, '#FFFFFF', 'rgba(255, 224, 232, 0.62)'),
      ],
    }
  }
  spriteCache.set(scene, set)
  return set
}

function rand(min, max) {
  return min + Math.random() * (max - min)
}

function buildParticles(scene, w, h) {
  const list = []
  if (scene === 'colonnade') {
    for (let i = 0; i < 30; i++) {
      const isSparkle = i % 5 === 0
      list.push({
        kind: 'mote',
        spriteIdx: isSparkle ? (i % 10 === 0 ? 2 : 3) : (i % 3 === 0 ? 1 : 0),
        x: rand(0, w),
        y: rand(0, h),
        size: isSparkle ? rand(10, 18) : rand(5, 13),
        vx: rand(4, 12),
        vy: rand(-11, -3),
        swayAmp: rand(6, 18),
        swayFreq: rand(0.35, 0.85),
        phase: rand(0, Math.PI * 2),
        baseAlpha: isSparkle ? rand(0.38, 0.72) : rand(0.28, 0.62),
        twinkleFreq: rand(0.6, 1.4),
      })
    }
  } else if (scene === 'patisserie') {
    // 14 slow-drifting 3D-tumbling golden maple & ivy autumn leaves (parallax depth, zero mid-air disappearance!)
    for (let i = 0; i < 14; i++) {
      const depth = 0.65 + (i % 4) * 0.15 // distant slower leaves -> near gentle larger leaves
      list.push({
        kind: 'leaf',
        spriteIdx: i % 4,
        x: rand(-64, w + 64),
        y: rand(-64, h + 40),
        size: rand(14, 24) * depth,
        vx: rand(9, 19) * depth,
        vy: rand(13, 23) * depth,
        swayAmp: rand(14, 28) * depth,
        swayFreq: rand(0.45, 0.95),
        rot: rand(0, Math.PI * 2),
        rotSpeed: rand(-0.75, 0.75),
        tiltPhase: rand(0, Math.PI * 2),
        tiltSpeed: rand(0.75, 1.55),
        phase: rand(0, Math.PI * 2),
        baseAlpha: 0.72 + (depth - 0.65) * 0.45,
      })
    }
    // 18 sunlit dust motes
    for (let i = 0; i < 18; i++) {
      list.push({
        kind: 'mote',
        spriteIdx: 0,
        x: rand(0, w),
        y: rand(0, h * 0.82),
        size: rand(4.5, 10),
        vx: rand(3, 9),
        vy: rand(-5, 4),
        swayAmp: rand(5, 14),
        swayFreq: rand(0.3, 0.7),
        phase: rand(0, Math.PI * 2),
        baseAlpha: rand(0.22, 0.52),
        twinkleFreq: rand(0.5, 1.2),
      })
    }
  } else if (scene === 'crymachina' || scene === 'dark-classic') {
    for (let i = 0; i < 28; i++) {
      const spriteIdx = i % 7 === 0 ? 3 : (i % 4 === 0 ? 1 : (i % 3 === 0 ? 2 : 0))
      list.push({
        kind: 'mote',
        spriteIdx,
        x: rand(0, w),
        y: rand(0, h),
        size: spriteIdx === 1 || spriteIdx === 3 ? rand(9, 16) : rand(5, 14),
        vx: rand(-5, 7),
        vy: rand(-14, -4),
        swayAmp: rand(8, 22),
        swayFreq: rand(0.35, 0.85),
        phase: rand(0, Math.PI * 2),
        baseAlpha: rand(0.28, 0.72),
        twinkleFreq: rand(0.55, 1.35),
      })
    }
    // Subtle left candelabra warm embers on crymachina
    if (scene === 'crymachina') {
      for (let i = 0; i < 6; i++) {
        list.push({
          kind: 'ember',
          spriteIdx: 0,
          x: rand(w * 0.02, w * 0.30),
          y: rand(h * 0.45, h * 0.96),
          size: rand(4.5, 9),
          vx: rand(-3, 5),
          vy: rand(-16, -7),
          swayAmp: rand(6, 15),
          swayFreq: rand(0.6, 1.2),
          phase: rand(0, Math.PI * 2),
          baseAlpha: rand(0.35, 0.74),
          twinkleFreq: rand(1.1, 2.0),
        })
      }
    }
  } else if (scene === 'midnight-rain') {
    // 36 far gentle rain streaks + 22 near luminous rain streaks (delicate depth-layered night shower)
    for (let i = 0; i < 58; i++) {
      const near = i >= 36
      const warm = near && i % 4 === 0
      list.push({
        kind: 'rain',
        near,
        warm,
        x: rand(-40, w + 90),
        y: rand(-60, h + 20),
        vx: near ? rand(-68, -48) : rand(-42, -28),
        vy: near ? rand(350, 460) : rand(220, 300),
        len: near ? rand(28, 44) : rand(16, 26),
        lineWidth: near ? 1.05 : 0.75,
        baseAlpha: near ? rand(0.22, 0.34) : rand(0.13, 0.24),
        swayAmp: 0,
        swayFreq: 0,
        phase: 0,
      })
    }
    // 10 staggered elliptical puddle ripples along the wet glossy cobblestone foreground
    for (let i = 0; i < 10; i++) {
      const rx = rand(w * 0.05, w * 0.95)
      list.push({
        kind: 'ripple',
        x: rx,
        y: rand(h * 0.85, h * 0.985),
        age: rand(0, 1.45),
        life: rand(1.05, 1.65),
        maxR: rand(16, 29),
        warm: (rx > w * 0.14 && rx < w * 0.44) || rx > w * 0.64,
        vx: 0,
        vy: 0,
        swayAmp: 0,
        swayFreq: 0,
        phase: 0,
      })
    }
    // 10 delicate warm streetlamp & cool night-mist bokeh glints
    for (let i = 0; i < 10; i++) {
      const isWarm = i < 6
      list.push({
        kind: 'mote',
        spriteIdx: isWarm ? 0 : 1,
        x: isWarm ? rand(w * 0.74, w * 0.97) : rand(w * 0.04, w * 0.96),
        y: isWarm ? rand(h * 0.18, h * 0.62) : rand(h * 0.08, h * 0.78),
        size: isWarm ? rand(10, 20) : rand(8, 16),
        vx: rand(-5, 4),
        vy: rand(-5, 4),
        swayAmp: rand(6, 14),
        swayFreq: rand(0.28, 0.62),
        phase: rand(0, Math.PI * 2),
        baseAlpha: isWarm ? rand(0.22, 0.46) : rand(0.16, 0.34),
        twinkleFreq: rand(0.45, 1.05),
      })
    }
  } else {
    // light-classic: white rose petals + mist shimmer
    for (let i = 0; i < 11; i++) {
      list.push({
        kind: 'petal',
        spriteIdx: 0,
        x: rand(-30, w + 30),
        y: rand(-30, h + 30),
        size: rand(10, 17),
        vx: rand(12, 22),
        vy: rand(6, 15),
        swayAmp: rand(12, 28),
        swayFreq: rand(0.5, 1.0),
        rot: rand(0, Math.PI * 2),
        rotSpeed: rand(-0.7, 0.7),
        tiltPhase: rand(0, Math.PI * 2),
        tiltSpeed: rand(0.8, 1.6),
        phase: rand(0, Math.PI * 2),
        baseAlpha: rand(0.55, 0.82),
      })
    }
    for (let i = 0; i < 16; i++) {
      list.push({
        kind: 'mote',
        spriteIdx: i % 2,
        x: rand(0, w),
        y: rand(0, h),
        size: rand(5, 11),
        vx: rand(4, 10),
        vy: rand(-7, -2),
        swayAmp: rand(5, 14),
        swayFreq: rand(0.35, 0.75),
        phase: rand(0, Math.PI * 2),
        baseAlpha: rand(0.24, 0.56),
        twinkleFreq: rand(0.6, 1.2),
      })
    }
  }
  return list
}

function drawColonnadeSunbeams(ctx, w, h, t) {
  ctx.save()
  ctx.globalCompositeOperation = 'screen'
  const rays = [
    { x: w * 0.56, width: w * 0.16, phase: 0.0, speed: 0.32, alpha: 0.085 },
    { x: w * 0.76, width: w * 0.20, phase: 2.1, speed: 0.25, alpha: 0.075 },
    { x: w * 0.92, width: w * 0.14, phase: 4.0, speed: 0.38, alpha: 0.065 },
  ]
  for (const ray of rays) {
    const pulse = 0.62 + 0.38 * Math.sin(t * ray.speed + ray.phase)
    const drift = Math.sin(t * 0.16 + ray.phase) * 18
    const a = ray.alpha * pulse
    const x0 = ray.x + drift
    const grad = ctx.createLinearGradient(x0, 0, x0 - h * 0.42, h * 0.86)
    grad.addColorStop(0, `rgba(255, 250, 232, ${a.toFixed(4)})`)
    grad.addColorStop(0.55, `rgba(255, 240, 212, ${(a * 0.55).toFixed(4)})`)
    grad.addColorStop(1, 'rgba(255, 240, 212, 0)')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.moveTo(x0 - ray.width * 0.35, -20)
    ctx.lineTo(x0 + ray.width * 0.65, -20)
    ctx.lineTo(x0 + ray.width * 0.32 - h * 0.42, h * 0.90)
    ctx.lineTo(x0 - ray.width * 0.72 - h * 0.42, h * 0.90)
    ctx.closePath()
    ctx.fill()
  }
  ctx.restore()
}

function resolveAtmosphereScene(isDark, heroPresetId) {
  if (isDark) {
    return heroPresetId === 'patisserie' ? 'midnight-rain' : 'crymachina'
  }
  return heroPresetId === 'patisserie' ? 'patisserie' : 'colonnade'
}

function mountHeroAtmosphere(canvas, scene) {
  if (!canvas || typeof window === 'undefined' || atmPrefersReducedMotion()) return () => {}
  const ctx = canvas.getContext('2d', { alpha: true })
  if (!ctx) return () => {}

  const sprites = getSprites(scene)
  let width = 0
  let height = 0
  let dpr = 1
  let particles = []
  let rafId = 0
  let lastDrawTs = 0
  let elapsed = 0

  function resize() {
    const rect = canvas.getBoundingClientRect()
    const nextW = Math.max(1, Math.round(rect.width))
    const nextH = Math.max(1, Math.round(rect.height))
    const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5)
    if (nextW === width && nextH === height && nextDpr === dpr) return
    width = nextW
    height = nextH
    dpr = nextDpr
    canvas.width = Math.max(1, Math.round(width * dpr))
    canvas.height = Math.max(1, Math.round(height * dpr))
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (particles.length === 0) {
      particles = buildParticles(scene, width, height)
    }
  }

  function step(ts) {
    rafId = 0
    if (typeof document !== 'undefined' && document.hidden) return
    // 30 fps cadence matches 30 fps RIFE video & cuts GPU draw calls in half on 120Hz displays
    if (lastDrawTs && ts - lastDrawTs < 31) {
      rafId = window.requestAnimationFrame(step)
      return
    }
    const dt = lastDrawTs ? Math.min(0.08, (ts - lastDrawTs) / 1000) : 0.033
    lastDrawTs = ts
    elapsed += dt

    if (width <= 1 || height <= 1) resize()
    ctx.clearRect(0, 0, width, height)

    if (scene === 'colonnade') {
      drawColonnadeSunbeams(ctx, width, height, elapsed)
    }

    const pad = 76
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      if (p.kind === 'rain') {
        p.x += p.vx * dt
        p.y += p.vy * dt
        if (p.y > height + 40 || p.x < -60) {
          p.x = rand(-20, width + 110)
          p.y = rand(-70, -14)
        }
        const invSpeed = 1 / Math.hypot(p.vx, p.vy)
        const dx = p.vx * invSpeed * p.len
        const dy = p.vy * invSpeed * p.len
        // Soft vertical fade near top & wet ground so streaks dissolve cleanly into pavement reflections
        const fade = Math.min(1, Math.max(0, Math.min((p.y + 24) / 60, (height * 0.96 - p.y) / (height * 0.14))))
        if (fade > 0.02) {
          ctx.strokeStyle = p.warm
            ? `rgba(255, 224, 178, ${(p.baseAlpha * fade).toFixed(3)})`
            : (p.near
                ? `rgba(218, 234, 255, ${(p.baseAlpha * fade).toFixed(3)})`
                : `rgba(182, 208, 246, ${(p.baseAlpha * fade).toFixed(3)})`)
          ctx.lineWidth = p.lineWidth
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p.x + dx, p.y + dy)
          ctx.stroke()
        }
        continue
      }
      if (p.kind === 'ripple') {
        p.age += dt
        if (p.age >= p.life) {
          p.age = 0
          p.life = rand(1.05, 1.65)
          p.x = rand(width * 0.06, width * 0.94)
          p.y = rand(height * 0.87, height * 0.985)
          p.maxR = rand(15, 27)
          p.warm = (p.x > width * 0.14 && p.x < width * 0.44) || p.x > width * 0.64
        }
        const prog = p.age / p.life
        const rx = 2.2 + p.maxR * (1 - Math.pow(1 - prog, 2))
        const ry = rx * 0.27
        const alpha = 0.42 * Math.sin(Math.min(1, prog * 5) * (Math.PI / 2)) * Math.pow(1 - prog, 1.55)
        if (alpha > 0.015) {
          ctx.strokeStyle = p.warm
            ? `rgba(255, 214, 152, ${alpha.toFixed(3)})`
            : `rgba(198, 222, 255, ${alpha.toFixed(3)})`
          ctx.lineWidth = 1.0 - prog * 0.35
          ctx.beginPath()
          ctx.ellipse(p.x, p.y, rx, ry, 0, 0, Math.PI * 2)
          ctx.stroke()
          if (prog > 0.24) {
            const rx2 = rx * 0.58
            ctx.globalAlpha = 0.62
            ctx.beginPath()
            ctx.ellipse(p.x, p.y, rx2, rx2 * 0.27, 0, 0, Math.PI * 2)
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
        continue
      }
      p.x += p.vx * dt
      p.y += p.vy * dt
      let drawX = p.x + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp
      let drawY = p.y

      // Seamless off-viewport wraparound (pad = 76 > max swayAmp + size -> zero edge popping!)
      if (p.vx >= 0 && drawX > width + pad) {
        p.x = -pad - p.swayAmp
        p.y = p.kind === 'leaf' ? rand(-pad, height * 0.55) : rand(0, height)
        drawX = p.x + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp
        drawY = p.y
      } else if (p.vx < 0 && drawX < -pad) {
        p.x = width + pad + p.swayAmp
        drawX = p.x + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp
      }
      if (p.vy > 0 && drawY > height + pad) {
        p.y = -pad
        p.x = rand(-pad * 0.5, width * 0.88)
        drawX = p.x + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp
        drawY = p.y
      } else if (p.vy < 0 && drawY < -pad) {
        p.y = p.kind === 'ember' ? rand(height * 0.72, height + 10) : height + pad
        p.x = p.kind === 'ember' ? rand(width * 0.02, width * 0.30) : rand(0, width)
        drawX = p.x + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp
        drawY = p.y
      }

      if (p.kind === 'leaf' || p.kind === 'petal') {
        p.rot += p.rotSpeed * dt
        const tilt = Math.cos(elapsed * p.tiltSpeed + p.tiltPhase)
        const scaleY = 0.28 + 0.72 * Math.abs(tilt)
        const sprite = p.kind === 'leaf' ? sprites.leaves[p.spriteIdx] : sprites.petals[0]
        // Full opacity across the entire storefront; soft dissolve only past the very bottom edge
        const edgeFade = Math.min(1, Math.min((drawY + pad) / 56, (height + 24 - drawY) / 48))
        ctx.save()
        ctx.globalAlpha = Math.max(0, Math.min(1, p.baseAlpha * edgeFade))
        ctx.translate(drawX, drawY)
        ctx.rotate(p.rot)
        ctx.scale(1, scaleY)
        ctx.drawImage(sprite, -p.size / 2, -p.size / 2, p.size, p.size)
        ctx.restore()
      } else {
        const sprite = p.kind === 'ember' ? sprites.embers[0] : sprites.motes[p.spriteIdx]
        const twinkle = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(elapsed * p.twinkleFreq + p.phase))
        ctx.globalAlpha = p.baseAlpha * twinkle
        ctx.drawImage(sprite, drawX - p.size / 2, drawY - p.size / 2, p.size, p.size)
      }
    }
    ctx.globalAlpha = 1
    rafId = window.requestAnimationFrame(step)
  }

  function start() {
    if (rafId || (typeof document !== 'undefined' && document.hidden)) return
    lastDrawTs = 0
    rafId = window.requestAnimationFrame(step)
  }

  function stop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }
  }

  let ro = null
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(resize)
    ro.observe(canvas)
  }
  const onVis = () => {
    if (document.hidden) stop()
    else start()
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', onVis)
  }

  resize()
  start()

  return () => {
    stop()
    if (ro) ro.disconnect()
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', onVis)
    }
  }
}
//#endregion

//#region src/ui-controls.js
/**
 * dsh-theme-flandre — Shared zero-JSX panel primitives (v0.4.6).
 *
 * Single source of truth for both Floating Live Tuner Drawer and Native Settings Section:
 *  - PanelIcon (crisp 1.8px vector glyphs)
 *  - SegmentedTabBar (accessible ARIA pill tab bar with roving tabindex & keyboard arrows)
 *  - AtmospherePresetBar (3 one-click mood cards: 通透赏景 / 平衡日常 / 专注长文)
 *  - JewelSlider (local 240fps drag state + scoped live preview + single commit on release)
 *  - DraftTextInput (non-snapping Backspace editing with blur fallback & explicit aria-label)
 *  - CompactToggle (airy 1-line switch row with optional info tooltip)
 *  - SegmentedControl (2/3-way tactile segmented pill)
 *  - VisualGalleryPicker (wallpaper & chibi visual card grids + contextual motion bar)
 */

function createPanelControls(React, assets) {
  const h = React.createElement

  function PanelIcon(props) {
    const size = Number(props.size) || 14
    const common = {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.8,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      className: props.className || 'fl-panel-icon',
      'aria-hidden': 'true',
    }
    switch (props.name) {
      case 'gallery':
        return h('svg', common,
          h('rect', { x: 3, y: 4, width: 18, height: 16, rx: 3 }),
          h('circle', { cx: 8.5, cy: 9.5, r: 1.5 }),
          h('path', { d: 'M21 15.5 16.5 11 11 16.5 8.5 14 3 19.5' }),
        )
      case 'surface':
        return h('svg', common,
          h('line', { x1: 4, y1: 7, x2: 20, y2: 7 }),
          h('circle', { cx: 9, cy: 7, r: 2, fill: 'currentColor' }),
          h('line', { x1: 4, y1: 12, x2: 20, y2: 12 }),
          h('circle', { cx: 15, cy: 12, r: 2, fill: 'currentColor' }),
          h('line', { x1: 4, y1: 17, x2: 20, y2: 17 }),
          h('circle', { cx: 11, cy: 17, r: 2, fill: 'currentColor' }),
        )
      case 'copy':
        return h('svg', common,
          h('path', { d: 'M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 3 21l.5-4.5Z' }),
          h('path', { d: 'm15 5 4 4' }),
        )
      case 'detail':
        return h('svg', common,
          h('path', { d: 'm12 3 2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4Z' }),
        )
      case 'scenic':
        return h('svg', common,
          h('circle', { cx: 12, cy: 12, r: 4 }),
          h('path', { d: 'M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6' }),
        )
      case 'balanced':
        return h('svg', common,
          h('path', { d: 'M12 3 19.5 12 12 21 4.5 12Z' }),
          h('path', { d: 'M12 7.5 15.5 12 12 16.5 8.5 12Z' }),
        )
      case 'focus':
        return h('svg', common,
          h('path', { d: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5Z' }),
          h('path', { d: 'M4 5.5v16' }),
          h('line', { x1: 8.5, y1: 8, x2: 16, y2: 8 }),
          h('line', { x1: 8.5, y1: 12, x2: 14, y2: 12 }),
        )
      case 'moon':
        return h('svg', common,
          h('path', { d: 'M20 14.5A8 8 0 1 1 9.5 4a6.4 6.4 0 0 0 10.5 10.5Z' }),
        )
      case 'sun':
        return h('svg', common,
          h('circle', { cx: 12, cy: 12, r: 4 }),
          h('path', { d: 'M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' }),
        )
      case 'monitor':
        return h('svg', common,
          h('rect', { x: 3, y: 4, width: 18, height: 12, rx: 2 }),
          h('path', { d: 'M8 20h8M12 16v4' }),
        )
      case 'reset':
        return h('svg', common,
          h('path', { d: 'M3 12a9 9 0 1 0 3-6.7L3 8' }),
          h('path', { d: 'M3 3v5h5' }),
        )
      case 'play':
        return h('svg', common,
          h('polygon', { points: '7,4.5 19,12 7,19.5', fill: 'currentColor', stroke: 'none' }),
        )
      case 'settings':
        return h('svg', common,
          h('circle', { cx: 12, cy: 12, r: 3 }),
          h('path', { d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z' }),
        )
      case 'arrow-right':
        return h('svg', common,
          h('path', { d: 'M5 12h14' }),
          h('path', { d: 'm13 6 6 6-6 6' }),
        )
      case 'sliders':
        return h('svg', common,
          h('path', { d: 'M4 6h16M4 12h16M4 18h16' }),
          h('circle', { cx: 8, cy: 6, r: 2, fill: 'currentColor' }),
          h('circle', { cx: 16, cy: 12, r: 2, fill: 'currentColor' }),
          h('circle', { cx: 10, cy: 18, r: 2, fill: 'currentColor' }),
        )
      case 'copy-json':
        return h('svg', common,
          h('rect', { x: 9, y: 9, width: 11, height: 11, rx: 2 }),
          h('path', { d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' }),
        )
      case 'import-json':
        return h('svg', common,
          h('path', { d: 'M12 3v12' }),
          h('path', { d: 'm7 10 5 5 5-5' }),
          h('path', { d: 'M4 18.5v.5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5' }),
        )
      case 'check':
        return h('svg', common,
          h('path', { d: 'm5 12.5 4.5 4.5L19 7.5' }),
        )
      default:
        return null
    }
  }

  /* Crisp monochrome line-art Flandre crystal-wing crest (zero color fill, inherits currentColor) */
  function FlandreLineCrest(props) {
    const size = Number(props.size) || 18
    return h(
      'svg',
      {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.45,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        className: props.className || 'fl-line-crest',
        'aria-hidden': 'true',
      },
      // Graceful Gothic arched wing rib
      h('path', { d: 'M2.75 9.25C6.2 5.6 9.8 7.3 12 10.6C14.2 7.3 17.8 5.6 21.25 9.25' }),
      // Apex hollow star diamond
      h('path', { d: 'M12 4.1 13.15 5.45 12 6.8 10.85 5.45Z' }),
      // Five faceted hollow hanging crystals (symmetric Flandre wing silhouette)
      h('path', { d: 'M12 10.6 14.1 15.1 12 19.6 9.9 15.1Z' }),
      h('path', { d: 'M7.6 10.2 9.05 13.7 7.6 16.9 6.15 13.7Z' }),
      h('path', { d: 'M16.4 10.2 17.85 13.7 16.4 16.9 14.95 13.7Z' }),
      h('path', { d: 'M4.2 10.6 5.25 13.2 4.2 15.5 3.15 13.2Z' }),
      h('path', { d: 'M19.8 10.6 20.85 13.2 19.8 15.5 18.75 13.2Z' }),
    )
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

  function SegmentedTabBar(props) {
    const items = props.items || []
    const prefix = props.idPrefix || 'fl'
    const btnRefs = React.useRef([])

    const onTabKeyDown = (ev, idx) => {
      if (items.length < 2) return
      let nextIdx = -1
      if (ev.key === 'ArrowRight') nextIdx = (idx + 1) % items.length
      else if (ev.key === 'ArrowLeft') nextIdx = (idx - 1 + items.length) % items.length
      else if (ev.key === 'Home') nextIdx = 0
      else if (ev.key === 'End') nextIdx = items.length - 1
      if (nextIdx < 0) return
      ev.preventDefault()
      props.onChange(items[nextIdx].id)
      const targetBtn = btnRefs.current[nextIdx]
      if (targetBtn && typeof targetBtn.focus === 'function') targetBtn.focus()
    }

    return h(
      'div',
      {
        className: 'fl-tab-bar',
        role: 'tablist',
        'aria-label': props.ariaLabel || '面板分区',
        'data-cols': String(items.length),
      },
      items.map((item, idx) => {
        const active = props.value === item.id
        return h(
          'button',
          {
            key: item.id,
            ref: (el) => { btnRefs.current[idx] = el },
            id: `${prefix}-tab-${item.id}`,
            type: 'button',
            role: 'tab',
            tabIndex: active ? 0 : -1,
            'aria-selected': active ? 'true' : 'false',
            'aria-controls': `${prefix}-panel-${item.id}`,
            className: 'fl-tab-btn',
            'data-active': active ? '1' : '0',
            onKeyDown: (ev) => { onTabKeyDown(ev, idx) },
            onClick: () => { props.onChange(item.id) },
          },
          item.icon ? h(PanelIcon, { name: item.icon, size: 13.5 }) : null,
          h('span', { className: 'fl-tab-label' }, item.label),
        )
      }),
    )
  }

  function AtmospherePresetBar(props) {
    return h(
      'div',
      {
        className: props.compact ? 'fl-preset-bar fl-preset-bar-compact' : 'fl-preset-bar',
        role: 'group',
        'aria-label': '一键氛围预设',
      },
      ATMOSPHERE_PRESETS.map((preset) => {
        const active = props.activeId === preset.id
        return h(
          'button',
          {
            key: preset.id,
            type: 'button',
            className: 'fl-preset-card',
            'data-active': active ? '1' : '0',
            'aria-pressed': active ? 'true' : 'false',
            title: `${preset.label} · ${preset.desc}`,
            onClick: () => { props.onSelect(preset.id) },
          },
          h(
            'span',
            { className: 'fl-preset-head' },
            h(PanelIcon, { name: preset.id, size: 13 }),
            h('span', { className: 'fl-preset-name' }, preset.label),
          ),
          h('span', { className: 'fl-preset-desc' }, preset.desc),
          active ? h('span', { className: 'fl-preset-gem', 'aria-hidden': 'true' }) : null,
        )
      }),
    )
  }

  function JewelSlider(props) {
    const min = Number(props.min)
    const max = Number(props.max)
    const propVal = Number(props.value)
    const [dragVal, setDragVal] = React.useState(null)
    const draggingRef = React.useRef(false)
    const latestDragValRef = React.useRef(null)
    const previewRafRef = React.useRef(0)
    const propsRef = React.useRef(props)
    propsRef.current = props

    const finishDrag = React.useCallback(() => {
      if (!draggingRef.current) return
      draggingRef.current = false
      if (typeof window !== 'undefined') {
        window.removeEventListener('pointerup', finishDrag, true)
        window.removeEventListener('pointercancel', finishDrag, true)
        window.removeEventListener('mouseup', finishDrag, true)
      }
      if (previewRafRef.current) {
        if (typeof window !== 'undefined') window.cancelAnimationFrame(previewRafRef.current)
        previewRafRef.current = 0
      }
      if (typeof propsRef.current.onClearPreview === 'function') {
        propsRef.current.onClearPreview()
      }
      const finalVal = latestDragValRef.current
      latestDragValRef.current = null
      setDragVal(null)
      if (finalVal !== null && Number.isFinite(finalVal)) {
        propsRef.current.onChange(finalVal)
      }
    }, [])

    React.useEffect(() => () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('pointerup', finishDrag, true)
        window.removeEventListener('pointercancel', finishDrag, true)
        window.removeEventListener('mouseup', finishDrag, true)
        if (previewRafRef.current) window.cancelAnimationFrame(previewRafRef.current)
      }
      if (draggingRef.current && typeof propsRef.current.onClearPreview === 'function') {
        propsRef.current.onClearPreview()
      }
      draggingRef.current = false
    }, [finishDrag])

    const beginDrag = () => {
      if (draggingRef.current) return
      draggingRef.current = true
      latestDragValRef.current = null
      if (typeof window !== 'undefined') {
        window.addEventListener('pointerup', finishDrag, true)
        window.addEventListener('pointercancel', finishDrag, true)
        window.addEventListener('mouseup', finishDrag, true)
      }
    }

    const shownVal = dragVal !== null ? dragVal : propVal
    const pct = max > min ? Math.max(0, Math.min(100, ((shownVal - min) / (max - min)) * 100)) : 0
    const displayText = typeof props.formatValue === 'function' ? props.formatValue(shownVal) : props.displayValue
    const showReset = typeof props.onReset === 'function' && (dragVal !== null ? dragVal !== props.resetValue : Boolean(props.canReset))

    return h(
      'div',
      { className: 'fl-jewel-slider', title: props.tooltip || undefined },
      h(
        'div',
        { className: 'fl-jewel-slider-head' },
        h(
          'span',
          { className: 'fl-jewel-slider-label' },
          props.label,
          props.tooltip
            ? h('span', { className: 'fl-info-dot', title: props.tooltip, 'aria-label': props.tooltip }, '?')
            : null,
        ),
        h(
          'span',
          { className: 'fl-jewel-slider-meta' },
          showReset
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'fl-inline-reset',
                  title: props.resetTitle || '恢复默认',
                  'aria-label': props.resetTitle || '恢复默认',
                  onClick: (ev) => {
                    ev.preventDefault()
                    props.onReset()
                  },
                },
                h(PanelIcon, { name: 'reset', size: 11.5 }),
              )
            : null,
          h('span', { className: 'fl-value-pill' }, displayText),
        ),
      ),
      h('input', {
        type: 'range',
        className: 'fl-jewel-range',
        min,
        max,
        step: props.step || 1,
        value: shownVal,
        'aria-label': props.label,
        style: { '--fl-pct': `${pct.toFixed(1)}%` },
        onPointerDown: beginDrag,
        onMouseDown: beginDrag,
        onBlur: finishDrag,
        onChange: (ev) => {
          const next = Number(ev.target.value)
          if (!Number.isFinite(next)) return
          if (draggingRef.current) {
            latestDragValRef.current = next
            setDragVal(next)
            if (typeof propsRef.current.onPreview === 'function' && !previewRafRef.current) {
              previewRafRef.current = window.requestAnimationFrame(() => {
                previewRafRef.current = 0
                if (draggingRef.current && latestDragValRef.current !== null) {
                  propsRef.current.onPreview(latestDragValRef.current)
                }
              })
            }
          } else {
            props.onChange(next)
          }
        },
      }),
    )
  }

  function DraftTextInput(props) {
    const extVal = String(props.value ?? '')
    const [draft, setDraft] = React.useState(extVal)
    const focusedRef = React.useRef(false)
    const lastCommittedRef = React.useRef(extVal)

    React.useEffect(() => {
      if (extVal !== lastCommittedRef.current || !focusedRef.current) {
        lastCommittedRef.current = extVal
        setDraft(extVal)
      }
    }, [extVal])

    return h('input', {
      type: 'text',
      id: props.id || undefined,
      className: props.className || 'fl-quote-input',
      maxLength: props.maxLength,
      value: draft,
      placeholder: props.placeholder,
      'aria-label': props.ariaLabel || props.placeholder,
      onFocus: () => { focusedRef.current = true },
      onBlur: () => {
        focusedRef.current = false
        if (!props.allowEmpty && draft.trim() === '') {
          const restored = props.fallbackValue || extVal
          lastCommittedRef.current = restored
          setDraft(restored)
          if (restored !== extVal) props.onCommit(restored)
        }
      },
      onChange: (ev) => {
        const next = ev.target.value
        setDraft(next)
        if (props.allowEmpty || next.trim() !== '') {
          lastCommittedRef.current = next
          props.onCommit(next)
        }
      },
    })
  }

  function CompactToggle(props) {
    return h(
      'label',
      {
        className: props.compact ? 'fl-toggle-row fl-toggle-compact' : 'fl-toggle-row',
        title: props.tooltip || undefined,
      },
      h(
        'span',
        { className: 'fl-toggle-copy' },
        h(
          'span',
          { className: 'fl-toggle-label-line' },
          h('span', null, props.label),
          props.tooltip
            ? h('span', { className: 'fl-info-dot', title: props.tooltip, 'aria-label': props.tooltip }, '?')
            : null,
        ),
        props.hint ? h('small', null, props.hint) : null,
      ),
      h('input', {
        type: 'checkbox',
        checked: Boolean(props.checked),
        onChange: (ev) => { props.onChange(ev.target.checked) },
      }),
    )
  }

  function SegmentedControl(props) {
    const items = props.items || []
    return h(
      'div',
      { className: props.inline ? 'fl-seg-inline-block' : 'fl-strength-block' },
      props.label
        ? h(
            'div',
            { className: 'fl-slider-head' },
            h(
              'span',
              { className: 'fl-jewel-slider-label' },
              props.label,
              props.tooltip
                ? h('span', { className: 'fl-info-dot', title: props.tooltip, 'aria-label': props.tooltip }, '?')
                : null,
            ),
            props.currentLabel ? h('span', { className: 'fl-value-pill' }, props.currentLabel) : null,
          )
        : null,
      h(
        'div',
        {
          className: 'fl-mode-seg',
          'data-cols': String(items.length),
          role: 'group',
          'aria-label': props.ariaLabel || props.label || '选项切换',
        },
        items.map((item) =>
          h(
            'button',
            {
              key: item.id,
              type: 'button',
              className: 'fl-mode-btn',
              'data-active': props.value === item.id ? '1' : '0',
              'aria-pressed': props.value === item.id ? 'true' : 'false',
              onClick: () => { props.onChange(item.id) },
            },
            item.icon ? h(PanelIcon, { name: item.icon, size: 12.5 }) : null,
            h('span', null, item.label),
          ),
        ),
      ),
    )
  }

  function VisualGalleryPicker(props) {
    const kind = props.kind || 'wallpaper'
    const items = props.items || []
    const cols = items.length === 1 ? '1' : (kind === 'chibi' && items.length === 3 ? '3' : '2')
    const compactCaption = kind === 'chibi' && items.length >= 3
    const selectedItem = items.find((x) => x.id === props.value) || null
    const selectedSupportsMotion =
      kind === 'wallpaper'
      && Boolean(selectedItem && (selectedItem.videoFile || selectedItem.animatedFile))
      && typeof props.onAnimatedChange === 'function'

    return h(
      'div',
      { className: 'fl-strength-block fl-gallery-block' },
      props.label
        ? h(
            'div',
            { className: 'fl-slider-head' },
            h(
              'span',
              { className: 'fl-jewel-slider-label' },
              props.label,
              props.tooltip
                ? h('span', { className: 'fl-info-dot', title: props.tooltip, 'aria-label': props.tooltip }, '?')
                : null,
            ),
            props.currentLabel ? h('span', { className: 'fl-value-pill' }, props.currentLabel) : null,
          )
        : null,
      h(
        'div',
        {
          className: 'fl-visual-grid',
          'data-kind': kind,
          'data-cols': cols,
          'data-count': String(items.length),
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
              'aria-pressed': active ? 'true' : 'false',
              'data-follow': isFollow ? '1' : '0',
              'data-wide': isWideCard ? '1' : '0',
              title: shortLabel(item.label, false),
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
                        loading: 'eager',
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
                  h('span', { className: 'fl-vcard-sub' }, item.sub || '与首页所选壁纸同步'),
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
              h('span', null, '封面形态'),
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
                  'aria-pressed': props.animated ? 'true' : 'false',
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
                  'aria-pressed': props.animated ? 'false' : 'true',
                  onClick: () => { props.onAnimatedChange(false) },
                },
                '2K 静态',
              ),
            ),
          )
        : null,
    )
  }

  return {
    PanelIcon,
    FlandreLineCrest,
    SegmentedTabBar,
    AtmospherePresetBar,
    JewelSlider,
    DraftTextInput,
    CompactToggle,
    SegmentedControl,
    VisualGalleryPicker,
  }
}
//#endregion

//#region src/ledger-ui.js
/**
 * dsh-theme-flandre — Standalone Settings Section: 红魔馆魔导账本 (Scarlet Grimoire · Token Ledger).
 *
 * Lives strictly inside DSH's native Settings modal (`settings.section` id `flandre-ledger`),
 * keeping the Hero & Chat production surfaces 100% uncluttered.
 * Fetches read-only cross-project & per-model usage from `/flandre-ledger/usage` on demand.
 */

// Subtle 7-crystal wing easter-egg accent for the hairline divider only
const FLANDRE_WING_CRYSTALS = [
  { name: '绯红', color: '#E84A5F' },
  { name: '琥珀', color: '#F28C38' },
  { name: '鎏金', color: '#E8B858' },
  { name: '翠绿', color: '#52B788' },
  { name: '冰蓝', color: '#38BDF8' },
  { name: '靛蓝', color: '#6FA9D8' },
  { name: '紫晶', color: '#A855F7' },
]

// Cohesive Scarlet Devil Mansion tonal spectrum for data visualization (scales cleanly to unlimited models)
const SCARLET_TONAL_PALETTE = [
  { name: '绯红结晶', color: '#D93850' },
  { name: '莱瓦汀朱砂', color: '#E06448' },
  { name: '琥珀蜜金', color: '#DD9547' },
  { name: '香槟鎏金', color: '#CFAF66' },
  { name: '蔷薇石榴', color: '#C45374' },
  { name: '红魔酒莓', color: '#A54672' },
  { name: '暮紫丝绒', color: '#8A5186' },
  { name: '暖铜赤陶', color: '#BC775B' },
  { name: '红馆鸢尾', color: '#735B96' },
  { name: '古铜羊皮', color: '#A48559' },
  { name: '暗樱烟霞', color: '#945B6A' },
  { name: '暮夜星岚', color: '#6D6D98' },
]

function getScarletModelTone(index) {
  if (index < SCARLET_TONAL_PALETTE.length) {
    return SCARLET_TONAL_PALETTE[index]
  }
  // Smooth infinite harmonic extension strictly inside crimson / amber-gold / plum manifold
  const extra = index - SCARLET_TONAL_PALETTE.length
  const hueAnchors = [348, 18, 38, 330, 295, 265, 28, 355]
  const h = (hueAnchors[extra % hueAnchors.length] + Math.floor(extra / hueAnchors.length) * 9) % 360
  const s = Math.max(30, 48 - Math.floor(extra / 4) * 5)
  const l = 52 + ((extra % 3) - 1) * 5
  return { name: '魔导余辉', color: `hsl(${h} ${s}% ${l}%)` }
}

const LEDGER_RANGES = [
  { id: 'all', label: '全部历史' },
  { id: '30d', label: '近 30 天' },
  { id: '7d', label: '近 7 天' },
  { id: 'today', label: '今日' },
]

function resolveLedgerEndpoint(range, refresh) {
  const qs = `range=${encodeURIComponent(range)}${refresh ? '&refresh=1' : ''}`
  const rel = `flandre-ledger/usage?${qs}`
  try {
    if (typeof document !== 'undefined' && document.baseURI) {
      return new URL(rel, document.baseURI).href
    }
  } catch {
    // fallback below
  }
  return `/${rel}`
}

function formatCompactTokens(num) {
  const n = Number(num) || 0
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(2)}B`
  if (n >= 100_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`
  if (n >= 100_000) return `${(n / 1_000).toFixed(0)}K`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(Math.round(n))
}

function formatExactTokens(num) {
  const n = Math.round(Number(num) || 0)
  return n.toLocaleString('en-US')
}

function formatPct(ratio) {
  const pct = Math.max(0, Math.min(100, (Number(ratio) || 0) * 100))
  return pct >= 10 ? `${pct.toFixed(1)}%` : `${pct.toFixed(1)}%`
}

function formatRelativeDate(ts) {
  if (!ts) return '—'
  try {
    const d = new Date(ts)
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    const hh = String(d.getHours()).padStart(2, '0')
    const mm = String(d.getMinutes()).padStart(2, '0')
    return `${m}-${day} ${hh}:${mm}`
  } catch {
    return '—'
  }
}

function getFlandreLedgerQuote(totals, range) {
  const total = Number(totals?.totalTokens) || 0
  const hit = Number(totals?.cacheHitRate) || 0
  if (total <= 0) {
    return range === 'today'
      ? '今天还没有启动魔力回路呢……要陪芙兰开始新冒险吗？'
      : '账本还是空白的一页呢，去开启一段对话吧♪'
  }
  if (total >= 100_000_000) {
    return '禁忌「四重存在」级魔力达成！整座红魔馆大图书馆都要记不下啦♪'
  }
  if (total >= 10_000_000) {
    return hit >= 0.65
      ? '哇——七彩结晶全开！而且结界缓存省下了好多魔力呢。'
      : '魔力奔涌起来了！帕秋莉的魔导书页翻得哗哗响呢。'
  }
  if (total >= 1_000_000) {
    return '七枚水晶翼都染上光泽了，这几个项目写得很有干劲嘛～'
  }
  if (total >= 100_000) {
    return '魔力才刚刚温热起来呢，继续和芙兰一起把它们拆开看看吧。'
  }
  return '才消耗了一点点星屑魔力，正适合下午茶时间慢慢热身呢♪'
}

function createLedgerComponents(React, assets, withResolvedTheme) {
  const h = React.createElement

  /* Monochrome line-art Scarlet Grimoire icon for native Settings sidebar */
  function FlandreLedgerSectionIcon(props) {
    const size = Number(props.size) || 16
    return h(
      'svg',
      {
        className: 'fl-line-crest fl-ledger-nav-ico',
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.75,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
      },
      // Grimoire spine & cover
      h('path', { d: 'M5.2 4.2h11.4a2.2 2.2 0 0 1 2.2 2.2v12.8a1.4 1.4 0 0 1-1.4 1.4H6.4a2.2 2.2 0 0 1-2.2-2.2V5.6a1.4 1.4 0 0 1 1-1.4Z' }),
      h('path', { d: 'M4.2 17.6h13.6' }),
      // Flandre crystal diamond emblem on the cover
      h('path', { d: 'M11.6 7.4L14.2 11L11.6 14.6L9 11Z' }),
      h('path', { d: 'M7.4 11h1.1M14.7 11h1.1' }),
    )
  }

  /* Seven-Color Wing Accent Ribbon (mini decorative SVG crest) */
  function CrystalWingDivider() {
    return h(
      'div',
      { className: 'fl-ledger-divider', 'aria-hidden': 'true' },
      h('span', { className: 'fl-ledger-divider-line' }),
      h(
        'span',
        { className: 'fl-ledger-divider-gems' },
        FLANDRE_WING_CRYSTALS.map((c, idx) =>
          h('i', {
            key: c.name,
            className: 'fl-ledger-gem-dot',
            style: { backgroundColor: c.color, opacity: idx === 3 ? 1 : 0.85 },
          }),
        ),
      ),
      h('span', { className: 'fl-ledger-divider-line' }),
    )
  }

  /* Circular Cache Hit Rate Ring */
  function CacheHitRing({ ratio }) {
    const pct = Math.max(0, Math.min(1, Number(ratio) || 0))
    const r = 20
    const circ = 2 * Math.PI * r
    const dashOffset = circ * (1 - pct)
    return h(
      'svg',
      { className: 'fl-ledger-ring', width: 52, height: 52, viewBox: '0 0 52 52', 'aria-hidden': 'true' },
      h('circle', {
        cx: 26,
        cy: 26,
        r,
        fill: 'none',
        stroke: 'currentColor',
        strokeOpacity: 0.14,
        strokeWidth: 4,
      }),
      h('circle', {
        cx: 26,
        cy: 26,
        r,
        fill: 'none',
        stroke: 'var(--fl-accent)',
        strokeWidth: 4,
        strokeLinecap: 'round',
        strokeDasharray: String(circ),
        strokeDashoffset: String(dashOffset),
        transform: 'rotate(-90 26 26)',
      }),
    )
  }

  function FlandreLedgerSectionInner(props) {
    const isDark = Boolean(props?.resolvedTheme?.isDark)
    const [range, setRange] = React.useState('all')
    const [viewTab, setViewTab] = React.useState('models') // 'models' | 'projects'
    const [data, setData] = React.useState(null)
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState(null)
    const [expandedProjects, setExpandedProjects] = React.useState(() => ({}))
    const [highlightModelKey, setHighlightModelKey] = React.useState(null)
    const [providerFilter, setProviderFilter] = React.useState('all')
    const [copied, setCopied] = React.useState(false)
    const [refreshTick, setRefreshTick] = React.useState(0)

    const chibiUrl = React.useMemo(() => {
      try {
        return assets?.resolveParchmentChibi?.('books')?.idle || ''
      } catch {
        return ''
      }
    }, [])

    React.useEffect(() => {
      let alive = true
      const controller = typeof AbortController === 'function' ? new AbortController() : null
      setLoading(true)
      setError(null)
      const url = resolveLedgerEndpoint(range, refreshTick > 0)
      fetch(url, {
        credentials: 'same-origin',
        cache: 'no-store',
        signal: controller ? controller.signal : undefined,
      })
        .then(async (res) => {
          const ct = (res.headers?.get?.('content-type') || '').toLowerCase()
          if (res.status === 404 || (res.ok && !ct.includes('application/json'))) {
            throw new Error('后端账本路由尚未挂载：请重启一次 DSH 服务以加载新版服务端插件，再点击重试')
          }
          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          const json = await res.json()
          if (!json || json.ok !== true) throw new Error(json?.message || '账本数据异常')
          return json
        })
        .then((json) => {
          if (!alive) return
          setData(json)
          setLoading(false)
        })
        .catch((err) => {
          if (!alive || err?.name === 'AbortError') return
          setError(String(err?.message || err || '读取失败'))
          setLoading(false)
        })
      return () => {
        alive = false
        if (controller) {
          try { controller.abort() } catch {}
        }
      }
    }, [range, refreshTick])

    const totals = data?.totals || {
      totalTokens: 0,
      inputTokens: 0,
      outputTokens: 0,
      cacheReadTokens: 0,
      cacheWriteTokens: 0,
      reasoningTokens: 0,
      cacheHitRate: 0,
      calls: 0,
      sessions: 0,
      projects: 0,
      models: 0,
    }
    const models = Array.isArray(data?.models) ? data.models : []
    const projects = Array.isArray(data?.projects) ? data.projects : []
    const daily = Array.isArray(data?.daily) ? data.daily : []
    const maxDaily = daily.reduce((mx, d) => Math.max(mx, Number(d?.total) || 0), 0)

    const modelNameCounts = React.useMemo(() => {
      const counts = new Map()
      for (let i = 0; i < models.length; i++) {
        const nm = models[i].model
        counts.set(nm, (counts.get(nm) || 0) + 1)
      }
      return counts
    }, [models])

    const modelColorMap = React.useMemo(() => {
      const m = new Map()
      for (let i = 0; i < models.length; i++) {
        m.set(models[i].key, getScarletModelTone(i))
      }
      return m
    }, [models])

    const providerOptions = React.useMemo(() => {
      const map = new Map()
      for (let i = 0; i < models.length; i++) {
        const m = models[i]
        const prov = m.provider || 'unknown'
        let entry = map.get(prov)
        if (!entry) {
          entry = { provider: prov, totalTokens: 0, modelCount: 0, calls: 0 }
          map.set(prov, entry)
        }
        entry.totalTokens += Number(m.totalTokens) || 0
        entry.modelCount += 1
        entry.calls += Number(m.calls) || 0
      }
      return [...map.values()].sort((a, b) => b.totalTokens - a.totalTokens || b.calls - a.calls)
    }, [models])

    const activeProvider =
      providerFilter !== 'all' && providerOptions.some((opt) => opt.provider === providerFilter)
        ? providerFilter
        : 'all'

    const activeProviderMeta = React.useMemo(
      () => (activeProvider === 'all' ? null : providerOptions.find((opt) => opt.provider === activeProvider) || null),
      [activeProvider, providerOptions],
    )

    const filteredModels = React.useMemo(
      () => (activeProvider === 'all' ? models : models.filter((m) => m.provider === activeProvider)),
      [models, activeProvider],
    )

    const filteredModelsTotal = React.useMemo(() => {
      if (activeProvider === 'all') return totals.totalTokens
      return filteredModels.reduce((acc, m) => acc + (Number(m.totalTokens) || 0), 0)
    }, [activeProvider, filteredModels, totals.totalTokens])

    const filteredProjects = React.useMemo(() => {
      if (activeProvider === 'all') return projects
      const out = []
      for (let i = 0; i < projects.length; i++) {
        const p = projects[i]
        const sub = Array.isArray(p.models) ? p.models.filter((pm) => pm.provider === activeProvider) : []
        if (sub.length === 0) continue
        let inputTokens = 0
        let outputTokens = 0
        let cacheReadTokens = 0
        let cacheWriteTokens = 0
        let reasoningTokens = 0
        let totalTokens = 0
        let calls = 0
        let lastUsedAt = 0
        for (let j = 0; j < sub.length; j++) {
          const pm = sub[j]
          inputTokens += Number(pm.inputTokens) || 0
          outputTokens += Number(pm.outputTokens) || 0
          cacheReadTokens += Number(pm.cacheReadTokens) || 0
          cacheWriteTokens += Number(pm.cacheWriteTokens) || 0
          reasoningTokens += Number(pm.reasoningTokens) || 0
          totalTokens += Number(pm.totalTokens) || 0
          calls += Number(pm.calls) || 0
          if ((Number(pm.lastUsedAt) || 0) > lastUsedAt) lastUsedAt = Number(pm.lastUsedAt) || 0
        }
        const promptDenom = inputTokens + cacheReadTokens + cacheWriteTokens
        const cacheHitRate = promptDenom > 0 ? Math.round((cacheReadTokens / promptDenom) * 10000) / 10000 : 0
        out.push({
          ...p,
          inputTokens,
          outputTokens,
          cacheReadTokens,
          cacheWriteTokens,
          reasoningTokens,
          totalTokens,
          calls,
          cacheHitRate,
          lastUsedAt: lastUsedAt || p.lastUsedAt,
          models: sub,
        })
      }
      return out.sort((a, b) => b.totalTokens - a.totalTokens || b.lastUsedAt - a.lastUsedAt)
    }, [projects, activeProvider])

    const filteredProjectsTotal = React.useMemo(() => {
      if (activeProvider === 'all') return totals.totalTokens
      return filteredProjects.reduce((acc, p) => acc + (Number(p.totalTokens) || 0), 0)
    }, [activeProvider, filteredProjects, totals.totalTokens])

    const spectrumSlices = React.useMemo(() => {
      const MAX_SEG = 8
      if (models.length <= MAX_SEG) {
        return models.map((m, idx) => ({
          key: m.key,
          model: m.model,
          provider: m.provider,
          totalTokens: m.totalTokens,
          tone: getScarletModelTone(idx),
          isOther: false,
        }))
      }
      const head = models.slice(0, MAX_SEG).map((m, idx) => ({
        key: m.key,
        model: m.model,
        provider: m.provider,
        totalTokens: m.totalTokens,
        tone: getScarletModelTone(idx),
        isOther: false,
      }))
      const rest = models.slice(MAX_SEG)
      const restTokens = rest.reduce((acc, x) => acc + (Number(x.totalTokens) || 0), 0)
      if (restTokens > 0) {
        head.push({
          key: '__other__',
          model: `其余 ${rest.length} 款模型`,
          provider: '汇总',
          totalTokens: restTokens,
          tone: { name: '羊皮暮灰', color: '#7D6A68' },
          isOther: true,
        })
      }
      return head
    }, [models])

    const handleCopyJson = () => {
      if (!data) return
      try {
        const text = JSON.stringify(data, null, 2)
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(text).then(() => {
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1800)
          }).catch(() => {})
        }
      } catch {}
    }

    const toggleProject = (cwdKey) => {
      setExpandedProjects((prev) => ({ ...prev, [cwdKey]: !prev[cwdKey] }))
    }

    const quote = getFlandreLedgerQuote(totals, range)
    const sourceBadge = data?.sources
      ? [
          data.sources.sqlite ? `SQLite (${data.sources.sqliteSessions})` : null,
          data.sources.jsonl ? `JSONL (${data.sources.jsonlSessions})` : null,
        ].filter(Boolean).join(' + ') || '本地只读'
      : '本地只读'

    return h(
      'div',
      {
        className: 'fl-native-section fl-ledger-section dshwv-custmenu',
        'data-flandre-ledger-section': '1',
        'data-scheme': isDark ? 'dark' : 'light',
      },

      // ── 1. Scarlet Grimoire Hero Banner (with Flandre Chibi Medallion & Dynamic Quote) ──
      h(
        'div',
        { className: 'fl-ledger-hero' },
        h(
          'div',
          { className: 'fl-ledger-hero-main' },
          h(
            'div',
            { className: 'fl-ledger-medallion', 'aria-hidden': 'true' },
            h(
              'div',
              { className: 'fl-ledger-medallion-inner' },
              chibiUrl
                ? h('img', {
                    src: chibiUrl,
                    alt: '',
                    className: 'fl-ledger-medallion-img',
                    decoding: 'async',
                  })
                : null,
            ),
          ),
          h(
            'div',
            { className: 'fl-ledger-hero-copy' },
            h('div', { className: 'fl-ledger-eyebrow' }, 'SCARLET GRIMOIRE · TOKEN LEDGER'),
            h(
              'div',
              { className: 'fl-ledger-title-row' },
              h('h2', { className: 'fl-ledger-title' }, '红魔馆魔导账本'),
              h('span', { className: 'fl-ledger-source-pill', title: '全项目历史会话本地只读聚合，不写入磁盘、不污染主界面' }, sourceBadge),
            ),
            h('p', { className: 'fl-ledger-quote' }, `「${quote}」`),
          ),
        ),
        h(
          'div',
          { className: 'fl-ledger-toolbar' },
          h(
            'div',
            { className: 'fl-ledger-range-group', role: 'group', 'aria-label': '统计时间范围' },
            LEDGER_RANGES.map((item) =>
              h(
                'button',
                {
                  key: item.id,
                  type: 'button',
                  className: 'fl-ledger-range-btn',
                  'data-active': range === item.id ? '1' : '0',
                  'aria-pressed': range === item.id ? 'true' : 'false',
                  onClick: () => {
                    setHighlightModelKey(null)
                    setRange(item.id)
                  },
                },
                item.label,
              ),
            ),
          ),
          h(
            'div',
            { className: 'fl-ledger-actions' },
            h(
              'button',
              {
                type: 'button',
                className: 'fl-btn-subtle fl-ledger-action-btn',
                disabled: loading,
                onClick: () => setRefreshTick((n) => n + 1),
                title: '立刻重新扫描本地会话账本',
              },
              loading ? '清点中…' : '重新清点',
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'fl-btn-subtle fl-ledger-action-btn',
                disabled: !data,
                onClick: handleCopyJson,
                title: '复制完整 JSON 统计报表到剪贴板',
              },
              copied ? '已复制 ✓' : '复制 JSON',
            ),
          ),
        ),
      ),

      // ── Error State ──
      error
        ? h(
            'div',
            { className: 'fl-ledger-empty', role: 'alert' },
            h('div', { className: 'fl-ledger-empty-title' }, '账本暂时未能开启'),
            h('p', { className: 'fl-ledger-empty-sub' }, error),
            h(
              'button',
              {
                type: 'button',
                className: 'fl-mode-btn',
                'data-active': '1',
                onClick: () => setRefreshTick((n) => n + 1),
              },
              '重试读取',
            ),
          )
        : null,

      // ── 2. Asymmetric 12-Col Bento Dashboard (21st.dev × Land-book × Apple HIG hierarchy, zero overflow) ──
      !error
        ? h(
            'div',
            { className: 'fl-ledger-bento', 'data-loading': loading ? '1' : '0' },

            // Bento Tile A (col-span 7): Hero Total Spend + 3-slot Internal Sub-Metric Strip
            h(
              'div',
              {
                className: 'fl-bento-card fl-bento-hero',
                title: `精确总计：${formatExactTokens(totals.totalTokens)} tokens`,
              },
              h(
                'div',
                { className: 'fl-bento-hero-head' },
                h('span', { className: 'fl-ledger-kpi-label' }, '总魔力消耗 · TOTAL TOKENS'),
                h('span', { className: 'fl-bento-calls-pill' }, `${formatExactTokens(totals.calls)} 次调用`),
              ),
              h('div', { className: 'fl-bento-hero-num' }, formatCompactTokens(totals.totalTokens)),
              h(
                'div',
                { className: 'fl-bento-subgrid' },
                h(
                  'div',
                  { className: 'fl-bento-subcell', title: `未缓存输入：${formatExactTokens(totals.inputTokens)}` },
                  h('span', { className: 'fl-bento-sublbl' }, '新输入'),
                  h('span', { className: 'fl-bento-subval' }, formatCompactTokens(totals.inputTokens)),
                ),
                h(
                  'div',
                  { className: 'fl-bento-subcell', title: `模型输出：${formatExactTokens(totals.outputTokens)}` },
                  h('span', { className: 'fl-bento-sublbl' }, '输出'),
                  h('span', { className: 'fl-bento-subval' }, formatCompactTokens(totals.outputTokens)),
                ),
                h(
                  'div',
                  {
                    className: 'fl-bento-subcell',
                    title: totals.reasoningTokens > 0
                      ? `思考链推理：${formatExactTokens(totals.reasoningTokens)}`
                      : `缓存写入：${formatExactTokens(totals.cacheWriteTokens)}`,
                  },
                  h('span', { className: 'fl-bento-sublbl' }, totals.reasoningTokens > 0 ? '思考链' : '缓存写入'),
                  h(
                    'span',
                    { className: 'fl-bento-subval' },
                    formatCompactTokens(totals.reasoningTokens > 0 ? totals.reasoningTokens : totals.cacheWriteTokens),
                  ),
                ),
              ),
            ),

            // Bento Tile B (col-span 5): Cache Shield Gauge Card
            h(
              'div',
              {
                className: 'fl-bento-card fl-bento-cache',
                title: `缓存读取 ${formatExactTokens(totals.cacheReadTokens)} · 缓存写入 ${formatExactTokens(totals.cacheWriteTokens)}`,
              },
              h(
                'div',
                { className: 'fl-bento-cache-top' },
                h(
                  'div',
                  { className: 'fl-bento-cache-copy' },
                  h('span', { className: 'fl-ledger-kpi-label' }, '结界缓存命中率'),
                  h('div', { className: 'fl-bento-cache-num' }, formatPct(totals.cacheHitRate)),
                ),
                h(CacheHitRing, { ratio: totals.cacheHitRate }),
              ),
              h(
                'div',
                { className: 'fl-bento-cache-foot' },
                h('span', { className: 'fl-bento-cache-stat' }, `复用 ${formatCompactTokens(totals.cacheReadTokens)}`),
                totals.cacheWriteTokens > 0
                  ? h('span', { className: 'fl-bento-cache-stat-muted' }, `写入 ${formatCompactTokens(totals.cacheWriteTokens)}`)
                  : null,
              ),
            ),

            // Bento Tile C (col-span 7): Scarlet Tonal Model Spectrum (with provider disambiguation)
            totals.totalTokens > 0
              ? h(
                  'div',
                  { className: 'fl-bento-card fl-bento-spectrum' },
                  h(
                    'div',
                    { className: 'fl-ledger-card-head' },
                    h('span', { className: 'fl-ledger-card-title' }, '绯金魔力谱 · 模型占比'),
                    h('span', { className: 'fl-ledger-card-hint' }, '点击色段高亮对应模型'),
                  ),
                  h(
                    'div',
                    { className: 'fl-ledger-spectrum', role: 'list', 'aria-label': '模型占比绯金色谱条' },
                    spectrumSlices.map((s) => {
                      const share = totals.totalTokens > 0 ? s.totalTokens / totals.totalTokens : 0
                      const isHi = !s.isOther && highlightModelKey === s.key
                      return h('button', {
                        key: s.key,
                        type: 'button',
                        className: 'fl-ledger-spec-seg',
                        'data-active': isHi ? '1' : '0',
                        style: {
                          flexGrow: Math.max(0.02, share),
                          backgroundColor: s.tone.color,
                        },
                        title: `${s.model} (${s.provider}) · ${formatCompactTokens(s.totalTokens)} (${formatPct(share)})`,
                        'aria-label': `${s.model} 占比 ${formatPct(share)}`,
                        onClick: () => {
                          if (s.isOther) {
                            setViewTab('models')
                            setProviderFilter('all')
                            setHighlightModelKey(null)
                            return
                          }
                          setViewTab('models')
                          if (activeProvider !== 'all' && s.provider !== activeProvider) {
                            setProviderFilter('all')
                          }
                          setHighlightModelKey((prev) => (prev === s.key ? null : s.key))
                        },
                      })
                    }),
                  ),
                  h(
                    'div',
                    { className: 'fl-ledger-legend' },
                    models.slice(0, 6).map((m, idx) => {
                      const share = totals.totalTokens > 0 ? m.totalTokens / totals.totalTokens : 0
                      const tone = getScarletModelTone(idx)
                      const dupName = (modelNameCounts.get(m.model) || 0) > 1
                      return h(
                        'button',
                        {
                          key: m.key,
                          type: 'button',
                          className: 'fl-ledger-legend-item',
                          'data-active': highlightModelKey === m.key ? '1' : '0',
                          title: `${m.model} · ${m.provider} (${formatExactTokens(m.totalTokens)} tokens)`,
                          onClick: () => {
                            setViewTab('models')
                            if (activeProvider !== 'all' && m.provider !== activeProvider) {
                              setProviderFilter('all')
                            }
                            setHighlightModelKey((prev) => (prev === m.key ? null : m.key))
                          },
                        },
                        h('span', { className: 'fl-ledger-gem-dot', style: { backgroundColor: tone.color } }),
                        h('span', { className: 'fl-ledger-legend-name' }, m.model),
                        dupName ? h('span', { className: 'fl-ledger-legend-prov' }, m.provider) : null,
                        h('span', { className: 'fl-ledger-legend-pct' }, formatPct(share)),
                      )
                    }),
                    models.length > 6
                      ? h(
                          'span',
                          { className: 'fl-ledger-legend-more', title: `共 ${models.length} 款模型，可在下方明细查看全部` },
                          `+${models.length - 6} 款`,
                        )
                      : null,
                  ),
                )
              : null,

            // Bento Tile D (col-span 5): Stacked Footprint Strip + 14-Day Magic Tide
            totals.totalTokens > 0
              ? h(
                  'div',
                  { className: 'fl-bento-card fl-bento-tide' },
                  h(
                    'div',
                    { className: 'fl-bento-footprint' },
                    h(
                      'div',
                      { className: 'fl-bento-fp-cell' },
                      h('span', { className: 'fl-bento-fp-val' }, String(totals.projects)),
                      h('span', { className: 'fl-bento-fp-lbl' }, '项目'),
                    ),
                    h(
                      'div',
                      { className: 'fl-bento-fp-cell' },
                      h('span', { className: 'fl-bento-fp-val' }, String(totals.sessions)),
                      h('span', { className: 'fl-bento-fp-lbl' }, '会话'),
                    ),
                    h(
                      'div',
                      { className: 'fl-bento-fp-cell' },
                      h('span', { className: 'fl-bento-fp-val' }, String(totals.models)),
                      h('span', { className: 'fl-bento-fp-lbl' }, '模型'),
                    ),
                  ),
                  h(
                    'div',
                    { className: 'fl-ledger-card-head' },
                    h('span', { className: 'fl-ledger-card-title' }, '近 14 日魔力潮汐'),
                    h('span', { className: 'fl-ledger-card-hint' }, maxDaily > 0 ? `峰值 ${formatCompactTokens(maxDaily)}/日` : '暂无波动'),
                  ),
                  h(
                    'div',
                    { className: 'fl-ledger-sparkline', role: 'img', 'aria-label': '近 14 日每日 Token 消耗柱状图' },
                    daily.map((d, idx) => {
                      const pct = maxDaily > 0 ? Math.max(d.total > 0 ? 8 : 3, Math.round((d.total / maxDaily) * 100)) : 4
                      const isToday = idx === daily.length - 1
                      return h(
                        'div',
                        {
                          key: d.date,
                          className: 'fl-ledger-spark-col',
                          title: `${d.date} · ${formatExactTokens(d.total)} tokens (${d.calls} 次调用)`,
                        },
                        h('div', {
                          className: 'fl-ledger-spark-bar',
                          'data-today': isToday ? '1' : '0',
                          'data-empty': d.total <= 0 ? '1' : '0',
                          style: { height: `${pct}%` },
                        }),
                        idx === 0 || idx === 6 || isToday
                          ? h('span', { className: 'fl-ledger-spark-lbl' }, isToday ? '今日' : d.date.slice(5))
                          : h('span', { className: 'fl-ledger-spark-lbl' }, ''),
                      )
                    }),
                  ),
                )
              : null,
          )
        : null,

      !error ? h(CrystalWingDivider) : null,

      // ── 4. Detail Ledger Tabs (By Model / By Project with Model Drill-Down) ──
      !error
        ? h(
            'div',
            { className: 'fl-ledger-detail-wrap' },
            h(
              'div',
              { className: 'fl-ledger-detail-head' },
              h(
                'div',
                { className: 'fl-ledger-tabs', role: 'tablist', 'aria-label': '账本拆解维度' },
                h(
                  'button',
                  {
                    type: 'button',
                    role: 'tab',
                    className: 'fl-ledger-tab',
                    'aria-selected': viewTab === 'models' ? 'true' : 'false',
                    'data-active': viewTab === 'models' ? '1' : '0',
                    onClick: () => setViewTab('models'),
                  },
                  `按模型细账 (${activeProvider === 'all' ? models.length : `${filteredModels.length}/${models.length}`})`,
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    role: 'tab',
                    className: 'fl-ledger-tab',
                    'aria-selected': viewTab === 'projects' ? 'true' : 'false',
                    'data-active': viewTab === 'projects' ? '1' : '0',
                    onClick: () => setViewTab('projects'),
                  },
                  `按项目下钻 (${activeProvider === 'all' ? projects.length : `${filteredProjects.length}/${projects.length}`})`,
                ),
              ),
              highlightModelKey && viewTab === 'models'
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'fl-btn-subtle fl-ledger-clear-hi',
                      onClick: () => setHighlightModelKey(null),
                    },
                    '取消高亮',
                  )
                : activeProviderMeta
                  ? h(
                      'div',
                      { className: 'fl-ledger-filter-summary' },
                      h(
                        'span',
                        { className: 'fl-ledger-card-hint' },
                        `${activeProvider} · ${formatCompactTokens(activeProviderMeta.totalTokens)} (${formatPct(totals.totalTokens > 0 ? activeProviderMeta.totalTokens / totals.totalTokens : 0)})`,
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'fl-btn-subtle fl-ledger-clear-hi',
                          onClick: () => setProviderFilter('all'),
                        },
                        '清除筛选',
                      ),
                    )
                  : h('span', { className: 'fl-ledger-card-hint' }, viewTab === 'projects' ? '点击任意项目展开该项目的分模型消耗' : '按总 Token 降序排列'),
            ),

            // Provider Filter Bar (shown automatically when 2+ providers exist)
            providerOptions.length > 1
              ? h(
                  'div',
                  { className: 'fl-ledger-provider-bar', role: 'group', 'aria-label': '按供应商筛选细账' },
                  h('span', { className: 'fl-ledger-prov-label' }, '供应商'),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'fl-ledger-prov-chip',
                      'data-active': activeProvider === 'all' ? '1' : '0',
                      'aria-pressed': activeProvider === 'all' ? 'true' : 'false',
                      onClick: () => setProviderFilter('all'),
                    },
                    h('span', null, '全部'),
                    h('span', { className: 'fl-ledger-prov-tok' }, `${providerOptions.length}`),
                  ),
                  providerOptions.map((opt) => {
                    const isSel = activeProvider === opt.provider
                    return h(
                      'button',
                      {
                        key: opt.provider,
                        type: 'button',
                        className: 'fl-ledger-prov-chip',
                        'data-active': isSel ? '1' : '0',
                        'aria-pressed': isSel ? 'true' : 'false',
                        title: `${opt.provider} · ${opt.modelCount} 款模型 · ${formatExactTokens(opt.totalTokens)} tokens (${opt.calls} 次调用)`,
                        onClick: () => {
                          setHighlightModelKey(null)
                          setProviderFilter((prev) => (prev === opt.provider ? 'all' : opt.provider))
                        },
                      },
                      h('span', { className: 'fl-ledger-prov-name' }, opt.provider),
                      h('span', { className: 'fl-ledger-prov-tok' }, formatCompactTokens(opt.totalTokens)),
                    )
                  }),
                )
              : null,

            // Empty State
            !loading && totals.totalTokens <= 0
              ? h(
                  'div',
                  { className: 'fl-ledger-empty' },
                  h('div', { className: 'fl-ledger-empty-title' }, '当前时间范围内暂无模型消耗记录'),
                  h('p', { className: 'fl-ledger-empty-sub' }, '开始一段对话后，每次模型请求的输入、缓存命中、输出与思考 Token 都会自动记入这本账本。'),
                )
              : null,

            // Models Tab
            viewTab === 'models' && filteredModels.length > 0
              ? h(
                  'div',
                  { className: 'fl-ledger-list' },
                  filteredModels.map((m) => {
                    const tone = modelColorMap.get(m.key) || SCARLET_TONAL_PALETTE[0]
                    const share = filteredModelsTotal > 0 ? m.totalTokens / filteredModelsTotal : 0
                    const globalShare = totals.totalTokens > 0 ? m.totalTokens / totals.totalTokens : 0
                    const isHi = highlightModelKey === m.key
                    return h(
                      'div',
                      {
                        key: m.key,
                        className: 'fl-ledger-row',
                        'data-highlight': isHi ? '1' : '0',
                      },
                      h(
                        'div',
                        { className: 'fl-ledger-row-top' },
                        h(
                          'div',
                          { className: 'fl-ledger-row-id' },
                          h('span', { className: 'fl-ledger-gem-diamond', style: { backgroundColor: tone.color }, title: tone.name }),
                          h('span', { className: 'fl-ledger-model-name' }, m.model),
                          providerOptions.length > 1
                            ? h(
                                'button',
                                {
                                  type: 'button',
                                  className: 'fl-ledger-provider-pill fl-ledger-provider-btn',
                                  'data-active': activeProvider === m.provider ? '1' : '0',
                                  title: activeProvider === m.provider ? '点击取消供应商筛选' : `仅查看 ${m.provider} 供应商的模型`,
                                  onClick: () => {
                                    setHighlightModelKey(null)
                                    setProviderFilter((prev) => (prev === m.provider ? 'all' : m.provider))
                                  },
                                },
                                m.provider,
                              )
                            : h('span', { className: 'fl-ledger-provider-pill' }, m.provider),
                        ),
                        h(
                          'div',
                          {
                            className: 'fl-ledger-row-total',
                            title: activeProvider === 'all'
                              ? `精确值：${formatExactTokens(m.totalTokens)} tokens`
                              : `精确值：${formatExactTokens(m.totalTokens)} tokens · 占 ${activeProvider} ${formatPct(share)} · 占总计 ${formatPct(globalShare)}`,
                          },
                          h('span', { className: 'fl-ledger-num-strong' }, formatCompactTokens(m.totalTokens)),
                          h('span', { className: 'fl-ledger-share-badge' }, formatPct(share)),
                        ),
                      ),
                      h(
                        'div',
                        { className: 'fl-ledger-bar-track' },
                        h('div', {
                          className: 'fl-ledger-bar-fill',
                          style: { width: `${Math.max(2, share * 100).toFixed(1)}%`, backgroundColor: tone.color },
                        }),
                      ),
                      h(
                        'div',
                        { className: 'fl-ledger-chips' },
                        h('span', { className: 'fl-ledger-chip', title: formatExactTokens(m.inputTokens) }, `输入 ${formatCompactTokens(m.inputTokens)}`),
                        h('span', { className: 'fl-ledger-chip', title: formatExactTokens(m.outputTokens) }, `输出 ${formatCompactTokens(m.outputTokens)}`),
                        h('span', { className: 'fl-ledger-chip fl-ledger-chip-cache', title: formatExactTokens(m.cacheReadTokens) }, `缓存读 ${formatCompactTokens(m.cacheReadTokens)} · ${formatPct(m.cacheHitRate)}`),
                        m.cacheWriteTokens > 0
                          ? h('span', { className: 'fl-ledger-chip', title: formatExactTokens(m.cacheWriteTokens) }, `缓存写 ${formatCompactTokens(m.cacheWriteTokens)}`)
                          : null,
                        m.reasoningTokens > 0
                          ? h('span', { className: 'fl-ledger-chip fl-ledger-chip-reason', title: formatExactTokens(m.reasoningTokens) }, `思考 ${formatCompactTokens(m.reasoningTokens)}`)
                          : null,
                        h('span', { className: 'fl-ledger-chip-meta' }, `${m.calls} 次 · ${m.sessions} 会话 · ${formatRelativeDate(m.lastUsedAt)}`),
                      ),
                    )
                  }),
                )
              : null,

            // Projects Tab (Expandable to reveal per-model breakdown inside each project)
            viewTab === 'projects' && filteredProjects.length > 0
              ? h(
                  'div',
                  { className: 'fl-ledger-list' },
                  filteredProjects.map((p) => {
                    const pKey = p.cwd || '__no_cwd__'
                    const isOpen = Boolean(expandedProjects[pKey])
                    const share = filteredProjectsTotal > 0 ? p.totalTokens / filteredProjectsTotal : 0
                    return h(
                      'div',
                      { key: pKey, className: 'fl-ledger-row fl-ledger-project-row', 'data-open': isOpen ? '1' : '0' },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'fl-ledger-project-btn',
                          'aria-expanded': isOpen ? 'true' : 'false',
                          onClick: () => toggleProject(pKey),
                        },
                        h(
                          'div',
                          { className: 'fl-ledger-row-top' },
                          h(
                            'div',
                            { className: 'fl-ledger-proj-id' },
                            h('span', { className: 'fl-ledger-chev', 'aria-hidden': 'true' }, isOpen ? '▾' : '▸'),
                            h(
                              'div',
                              { className: 'fl-ledger-proj-titles' },
                              h('span', { className: 'fl-ledger-model-name' }, p.name),
                              p.cwd ? h('span', { className: 'fl-ledger-proj-path', title: p.cwd }, p.cwd) : null,
                            ),
                          ),
                          h(
                            'div',
                            { className: 'fl-ledger-row-total', title: `精确值：${formatExactTokens(p.totalTokens)} tokens` },
                            h('span', { className: 'fl-ledger-num-strong' }, formatCompactTokens(p.totalTokens)),
                            h('span', { className: 'fl-ledger-share-badge' }, formatPct(share)),
                          ),
                        ),
                        h(
                          'div',
                          { className: 'fl-ledger-bar-track' },
                          h('div', {
                            className: 'fl-ledger-bar-fill fl-ledger-bar-project',
                            style: { width: `${Math.max(2, share * 100).toFixed(1)}%` },
                          }),
                        ),
                        h(
                          'div',
                          { className: 'fl-ledger-chips' },
                          activeProvider === 'all' ? h('span', { className: 'fl-ledger-chip' }, `${p.sessions} 会话`) : null,
                          h('span', { className: 'fl-ledger-chip' }, `${p.calls} 次调用`),
                          h('span', { className: 'fl-ledger-chip fl-ledger-chip-cache' }, `缓存命中 ${formatPct(p.cacheHitRate)}`),
                          h('span', { className: 'fl-ledger-chip' }, `${p.models.length} 款模型`),
                          h('span', { className: 'fl-ledger-chip-meta' }, `最近 ${formatRelativeDate(p.lastUsedAt)}`),
                        ),
                      ),

                      // Nested per-model breakdown for this project
                      isOpen
                        ? h(
                            'div',
                            { className: 'fl-ledger-sublist' },
                            p.models.map((pm) => {
                              const tone = modelColorMap.get(pm.key) || SCARLET_TONAL_PALETTE[0]
                              const subShare = p.totalTokens > 0 ? pm.totalTokens / p.totalTokens : 0
                              return h(
                                'div',
                                { key: pm.key, className: 'fl-ledger-subrow' },
                                h(
                                  'div',
                                  { className: 'fl-ledger-subrow-head' },
                                  h(
                                    'div',
                                    { className: 'fl-ledger-row-id' },
                                    h('span', { className: 'fl-ledger-gem-dot', style: { backgroundColor: tone.color } }),
                                    h('span', { className: 'fl-ledger-submodel-name' }, pm.model),
                                    h('span', { className: 'fl-ledger-provider-pill' }, pm.provider),
                                  ),
                                  h(
                                    'div',
                                    { className: 'fl-ledger-row-total' },
                                    h('span', { className: 'fl-ledger-subnum' }, formatCompactTokens(pm.totalTokens)),
                                    h('span', { className: 'fl-ledger-share-badge' }, formatPct(subShare)),
                                  ),
                                ),
                                h(
                                  'div',
                                  { className: 'fl-ledger-chips' },
                                  h('span', { className: 'fl-ledger-chip' }, `输入 ${formatCompactTokens(pm.inputTokens)}`),
                                  h('span', { className: 'fl-ledger-chip' }, `输出 ${formatCompactTokens(pm.outputTokens)}`),
                                  h('span', { className: 'fl-ledger-chip fl-ledger-chip-cache' }, `缓存读 ${formatCompactTokens(pm.cacheReadTokens)} · ${formatPct(pm.cacheHitRate)}`),
                                  pm.reasoningTokens > 0
                                    ? h('span', { className: 'fl-ledger-chip fl-ledger-chip-reason' }, `思考 ${formatCompactTokens(pm.reasoningTokens)}`)
                                    : null,
                                  h('span', { className: 'fl-ledger-chip-meta' }, `${pm.calls} 次`),
                                ),
                              )
                            }),
                          )
                        : null,
                    )
                  }),
                )
              : null,
          )
        : null,
    )
  }

  const FlandreLedgerSection = withResolvedTheme(FlandreLedgerSectionInner)
  return {
    FlandreLedgerSection,
    FlandreLedgerSectionIcon,
  }
}
//#endregion

//#region src/ui.js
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

function createUiComponents(React, store, assets, themeApi) {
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
//#endregion

//#region src/client.entry.js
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

const name = 'dsh-theme-flandre'
const inject = ['theme', 'slots']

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

function apply(ctx, React) {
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
//#endregion

    exports.name = name;
    exports.inject = inject;
    exports.apply = function flandreApply(ctx) {
      return apply(ctx, React);
    };
    return module.exports;
  }
});
