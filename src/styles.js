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

import { FLANDRE_PRISM_COLORS } from './tokens.js'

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

export function buildStaticThemeCss(fonts) {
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

export function buildStaticUiCss() {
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
