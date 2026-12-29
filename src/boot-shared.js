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

export const BOOT_LINEART_FILE = 'boot-flandre-lineart.webp'
export const BOOT_BOKEH_FILE = 'boot-flandre-bokeh.webp'
export const BOOT_MEDIA_REV = '2'
export const BOOT_LINEART_URL = `./flandre-media/${BOOT_LINEART_FILE}?v=${BOOT_MEDIA_REV}`
export const BOOT_BOKEH_URL = `./flandre-media/${BOOT_BOKEH_FILE}?v=${BOOT_MEDIA_REV}`

export const BOOT_STORAGE_KEY = 'dsh.theme.flandre.v1'
export const BOOT_SCHEME_HINT_KEY = 'dsh.theme.flandre.bootScheme'

export function buildBootEmblemSvg(idPrefix = 'flBoot') {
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

export function buildBootMarkup(idPrefix = 'flBoot', extraHtml = '') {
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

export function buildBootCss(rootId = 'fl-boot-splash', isPreview = false) {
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
