/**
 * dsh-theme-flandre — Node host anchor & immutable MP4 wallpaper carrier.
 *
 * Keeps the theme fiber active so `@deepseek-ai/dsh-client-modules` serves
 * `./client` and `./assets/*`, and optionally mounts a strict read-only
 * `/flandre-media/<file>.mp4` route on `@deepseek-ai/dsh-host-webserver`
 * (with HTTP 206 Range streaming) so live Hero covers play as hardware-decoded
 * H.264 MP4 without animated-WebP color banding or CPU decode overhead.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildBootSplashInjections } from './boot-splash.js'
import { createLedgerRequestHandler } from './token-ledger.js'

export const name = 'dsh-theme-flandre'

const MEDIA_PREFIX = '/flandre-media'
const LEDGER_PREFIX = '/flandre-ledger'
const MEDIA_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'media')
const SAFE_MEDIA_RE = /^[a-z0-9-]+\.(?:mp4|webp)$/
const MEDIA_MIME = {
  '.mp4': 'video/mp4',
  '.webp': 'image/webp',
}
const MEDIA_CACHE_REVALIDATE = 'public, max-age=0, must-revalidate'
const MEDIA_CACHE_IMMUTABLE = 'public, max-age=604800, immutable'

// Lazy in-memory buffer cache (max 4 MP4s ~= 11.8 MiB) keyed by mtimeMs + size:
// eliminates per-request file open & 64KB async stream-pull overhead while staying 100% fresh if files change.
const mediaBufferCache = new Map()

function readCachedMediaBuffer(filePath, stat) {
  const cached = mediaBufferCache.get(filePath)
  if (cached && cached.size === stat.size && cached.mtimeMs === stat.mtimeMs) {
    return cached.data
  }
  const data = fs.readFileSync(filePath)
  mediaBufferCache.set(filePath, { size: stat.size, mtimeMs: stat.mtimeMs, data })
  return data
}

export async function serveMediaResource(request) {
  const method = (request?.method || 'GET').toUpperCase()
  if (method !== 'GET' && method !== 'HEAD') {
    return new Response(null, {
      status: 405,
      headers: { Allow: 'GET, HEAD', 'Cache-Control': 'no-store' },
    })
  }

  let parsedUrl
  try {
    parsedUrl = new URL(request.url, 'http://127.0.0.1')
  } catch {
    return new Response(null, { status: 400, headers: { 'Cache-Control': 'no-store' } })
  }
  const pathname = parsedUrl.pathname

  const rel = pathname.startsWith(`${MEDIA_PREFIX}/`) ? pathname.slice(MEDIA_PREFIX.length + 1) : ''
  if (!SAFE_MEDIA_RE.test(rel)) {
    return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }

  const filePath = path.resolve(MEDIA_DIR, rel)
  if (!filePath.startsWith(MEDIA_DIR + path.sep)) {
    return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }

  let stat
  try {
    stat = fs.statSync(filePath)
    if (!stat.isFile()) throw new Error('not a file')
  } catch {
    return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }

  const total = stat.size
  const ext = path.extname(rel).toLowerCase()
  const contentType = MEDIA_MIME[ext] || 'application/octet-stream'
  const etag = `"${rel}-${stat.size}-${Math.floor(stat.mtimeMs)}"`
  const cacheControl = parsedUrl.searchParams.has('v') ? MEDIA_CACHE_IMMUTABLE : MEDIA_CACHE_REVALIDATE
  const baseHeaders = {
    'Content-Type': contentType,
    'Accept-Ranges': 'bytes',
    'Cache-Control': cacheControl,
    ETag: etag,
    'X-Content-Type-Options': 'nosniff',
  }

  const rangeHeader = request.headers?.get?.('range') || ''
  if (rangeHeader) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim())
    if (!match || (match[1] === '' && match[2] === '')) {
      return new Response(null, {
        status: 416,
        headers: { 'Content-Range': `bytes */${total}`, 'Cache-Control': 'no-store' },
      })
    }
    let start
    let end
    if (match[1] === '') {
      const suffixLen = Number(match[2])
      if (!Number.isFinite(suffixLen) || suffixLen <= 0) {
        return new Response(null, {
          status: 416,
          headers: { 'Content-Range': `bytes */${total}`, 'Cache-Control': 'no-store' },
        })
      }
      start = Math.max(0, total - suffixLen)
      end = total - 1
    } else {
      start = Number(match[1])
      end = match[2] === '' ? total - 1 : Math.min(total - 1, Number(match[2]))
    }
    if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= total) {
      return new Response(null, {
        status: 416,
        headers: { 'Content-Range': `bytes */${total}`, 'Cache-Control': 'no-store' },
      })
    }
    const chunkLen = end - start + 1
    const headers = {
      ...baseHeaders,
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': String(chunkLen),
    }
    const body = method === 'HEAD' ? null : readCachedMediaBuffer(filePath, stat).subarray(start, end + 1)
    return new Response(body, { status: 206, headers })
  }

  if (request.headers?.get?.('if-none-match') === etag) {
    return new Response(null, { status: 304, headers: baseHeaders })
  }

  const body = method === 'HEAD' ? null : readCachedMediaBuffer(filePath, stat)
  return new Response(body, {
    status: 200,
    headers: {
      ...baseHeaders,
      'Content-Length': String(total),
    },
  })
}

export function apply(ctx) {
  if (ctx && typeof ctx.inject === 'function') {
    ctx.inject(['webServer'], (webCtx) => {
      if (!webCtx?.webServer || typeof webCtx.webServer.register !== 'function') return
      webCtx.effect(
        () => webCtx.webServer.register({
          kind: 'prefix',
          path: MEDIA_PREFIX,
          auth: 'anonymous',
          resource: serveMediaResource,
        }),
        'dsh-theme-flandre: media route',
      )
      webCtx.effect(
        () => webCtx.webServer.register({
          kind: 'prefix',
          path: LEDGER_PREFIX,
          auth: 'required',
          resource: createLedgerRequestHandler(webCtx),
        }),
        'dsh-theme-flandre: token ledger route',
      )
      if (typeof webCtx.on === 'function') {
        webCtx.on('webserver/index-inject', (table) => {
          if (Array.isArray(table)) {
            table.push(...buildBootSplashInjections())
          }
        })
      }
    })
  }
}
