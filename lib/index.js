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

export const name = 'dsh-theme-flandre'

const MEDIA_PREFIX = '/flandre-media'
const MEDIA_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'media')
const SAFE_MP4_RE = /^[a-z0-9-]+\.mp4$/
const MEDIA_CACHE_CONTROL = 'public, max-age=0, must-revalidate'

function streamToWebBody(stream) {
  const chunks = stream[Symbol.asyncIterator]()
  return new ReadableStream({
    async pull(controller) {
      try {
        const next = await chunks.next()
        if (next.done === true) controller.close()
        else controller.enqueue(next.value)
      } catch (err) {
        controller.error(err)
      }
    },
    async cancel() {
      try {
        await chunks.return?.()
      } catch {
        stream.destroy()
      }
    },
  })
}

export async function serveMediaResource(request) {
  const method = (request?.method || 'GET').toUpperCase()
  if (method !== 'GET' && method !== 'HEAD') {
    return new Response(null, {
      status: 405,
      headers: { Allow: 'GET, HEAD', 'Cache-Control': 'no-store' },
    })
  }

  let pathname = ''
  try {
    pathname = new URL(request.url, 'http://127.0.0.1').pathname
  } catch {
    return new Response(null, { status: 400, headers: { 'Cache-Control': 'no-store' } })
  }

  const rel = pathname.startsWith(`${MEDIA_PREFIX}/`) ? pathname.slice(MEDIA_PREFIX.length + 1) : ''
  if (!SAFE_MP4_RE.test(rel)) {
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
  const etag = `"${rel}-${stat.size}-${Math.floor(stat.mtimeMs)}"`
  const baseHeaders = {
    'Content-Type': 'video/mp4',
    'Accept-Ranges': 'bytes',
    'Cache-Control': MEDIA_CACHE_CONTROL,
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
    return new Response(
      method === 'HEAD' ? null : streamToWebBody(fs.createReadStream(filePath, { start, end })),
      { status: 206, headers },
    )
  }

  if (request.headers?.get?.('if-none-match') === etag) {
    return new Response(null, { status: 304, headers: baseHeaders })
  }

  return new Response(
    method === 'HEAD' ? null : streamToWebBody(fs.createReadStream(filePath)),
    {
      status: 200,
      headers: {
        ...baseHeaders,
        'Content-Length': String(total),
      },
    },
  )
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
        'dsh-theme-flandre: mp4 media route',
      )
    })
  }
}
