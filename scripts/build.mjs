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

const MODULES = [
  'tokens.js',
  'config.js',
  'styles.js',
  'effects.js',
  'ui.js',
  'client.entry.js',
]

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

// Verify 1:1 asset integrity between src/ references and lib/assets/
const assetsDir = path.join(ROOT, 'lib', 'assets')
const onDisk = new Set(fs.readdirSync(assetsDir))
const referenced = new Set()
for (const file of ['config.js', 'client.entry.js']) {
  const srcText = fs.readFileSync(path.join(SRC, file), 'utf8')
  for (const m of srcText.matchAll(/['"]([a-z0-9-]+\.(?:webp|png))['"]/gi)) {
    referenced.add(m[1])
  }
}
const missing = [...referenced].filter((f) => !onDisk.has(f))
const unused = [...onDisk].filter((f) => !referenced.has(f))
if (missing.length) {
  throw new Error(`Missing assets in lib/assets: ${missing.join(', ')}`)
}
if (unused.length) {
  console.warn(`Warning: unreferenced files in lib/assets: ${unused.join(', ')}`)
}
console.log(`Built ${OUT} (${Buffer.byteLength(bundle, 'utf8')} bytes, ${onDisk.size} assets verified)`)
