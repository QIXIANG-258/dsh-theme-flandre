/**
 * Zero-dependency bundler for dsh-theme-flandre.
 * Stitches src/{tokens,config,styles,effects,ui,client.entry}.js into
 * lib/client.js wrapped in DSH's `window.__ModuleLoader__.load(...)` contract.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(ROOT, 'src')
const OUT = path.join(ROOT, 'lib', 'client.js')
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
const FLANDRE_VERSION = String(PKG.version || '0.4.x')

const MODULES = [
  'boot-shared.js',
  'tokens.js',
  'config.js',
  'styles.js',
  'effects.js',
  'atmosphere.js',
  'ui-controls.js',
  'ledger-ui.js',
  'ui.js',
  'client.entry.js',
]

const onDiskSrc = fs.readdirSync(SRC).filter((f) => f.endsWith('.js'))
const unbundledSrc = onDiskSrc.filter((f) => !MODULES.includes(f))
if (unbundledSrc.length) {
  throw new Error(`Unbundled src/*.js files missing from MODULES: ${unbundledSrc.join(', ')}`)
}

function stripImportsAndExports(code, fileName) {
  let out = code
  // Remove local ES import lines (single or multi-line)
  out = out.replace(/^import\s+[\s\S]*?from\s+['"]\.\/[^'"]+['"]\s*;?\r?\n?/gm, '')
  // Turn `export const|function|class` into plain declarations
  out = out.replace(/^export\s+(const|let|var|function|async\s+function|class)\s+/gm, '$1 ')
  return `//#region src/${fileName}\n${out.trim()}\n//#endregion`
}

const chunks = MODULES.map((file) => {
  const raw = fs.readFileSync(path.join(SRC, file), 'utf8')
  return stripImportsAndExports(raw, file)
})

const bundle = `window.__ModuleLoader__.load({
  id: "dsh-theme-flandre",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var _reactMod = require("react");
    var React = (_reactMod && _reactMod.createElement) ? _reactMod : (_reactMod && _reactMod.default ? _reactMod.default : _reactMod);
    var FLANDRE_VERSION = ${JSON.stringify(FLANDRE_VERSION)};

${chunks.join('\n\n')}

    exports.name = name;
    exports.inject = inject;
    exports.apply = function flandreApply(ctx) {
      return apply(ctx, React);
    };
    return module.exports;
  }
});
`

fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, bundle, 'utf8')

// Verify 1:1 asset integrity between src/ references and lib/assets/ + lib/media/
const assetsDir = path.join(ROOT, 'lib', 'assets')
const mediaDir = path.join(ROOT, 'lib', 'media')
const onDiskAssets = new Set(fs.readdirSync(assetsDir))
const onDiskMedia = new Set(fs.existsSync(mediaDir) ? fs.readdirSync(mediaDir) : [])
const refAssets = new Set()
const refMedia = new Set()
for (const file of ['config.js', 'client.entry.js']) {
  const srcText = fs.readFileSync(path.join(SRC, file), 'utf8')
  for (const m of srcText.matchAll(/['"]([a-z0-9-]+\.(?:webp|png|woff2))['"]/gi)) {
    if (!m[1].startsWith('boot-')) refAssets.add(m[1])
  }
  for (const m of srcText.matchAll(/['"]([a-z0-9-]+\.mp4)['"]/gi)) {
    refMedia.add(m[1])
  }
}
const BOOT_MEDIA_SOURCES = [
  path.join(SRC, 'boot-shared.js'),
  path.join(ROOT, 'lib', 'boot-splash.js'),
]
for (const bootSrc of BOOT_MEDIA_SOURCES) {
  if (!fs.existsSync(bootSrc)) continue
  const bootText = fs.readFileSync(bootSrc, 'utf8')
  for (const m of bootText.matchAll(/['"]([a-z0-9-]+\.(?:webp|png|mp4|woff2))['"]/gi)) {
    refMedia.add(m[1])
  }
}
const missingAssets = [...refAssets].filter((f) => !onDiskAssets.has(f))
const unusedAssets = [...onDiskAssets].filter((f) => !refAssets.has(f))
const missingMedia = [...refMedia].filter((f) => !onDiskMedia.has(f))
const unusedMedia = [...onDiskMedia].filter((f) => !refMedia.has(f))
if (missingAssets.length) {
  throw new Error(`Missing assets in lib/assets: ${missingAssets.join(', ')}`)
}
if (missingMedia.length) {
  throw new Error(`Missing media in lib/media: ${missingMedia.join(', ')}`)
}
if (unusedAssets.length) {
  console.warn(`Warning: unreferenced files in lib/assets: ${unusedAssets.join(', ')}`)
}
if (unusedMedia.length) {
  console.warn(`Warning: unreferenced files in lib/media: ${unusedMedia.join(', ')}`)
}
console.log(`Built ${OUT} (${Buffer.byteLength(bundle, 'utf8')} bytes, ${onDiskAssets.size} assets + ${onDiskMedia.size} media files verified)`)
