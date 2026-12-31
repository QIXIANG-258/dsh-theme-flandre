/**
 * dsh-theme-flandre — Read-only cross-project Token Ledger aggregator.
 *
 * Reads all persisted DeepSeek Harness sessions across every workspace/project
 * from BOTH storage backends without ever writing to or locking user data:
 *   1. SQLite segment store (`<sessionsRoot>/.segments/sessions.sqlite`) via Node's
 *      built-in `node:sqlite` (`DatabaseSync` with `{ readOnly: true }`), reading
 *      the `llm_calls` derived table directly so forked sessions never double-count.
 *   2. Legacy / default JSONL histories (`<sessionsRoot>/<project>/<session>/*.jsonl[.zstd]`)
 *      with incremental per-file `(size, mtimeMs)` caching, highest-generation selection,
 *      `inheritedCount` fork deduplication, and SQLite cross-engine session deduplication.
 *
 * Strictly zero external npm dependencies; gracefully degrades on Node 20 where
 * `node:sqlite` or `zlib.zstdDecompressSync` may be unavailable.
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'

const VALID_RANGES = new Set(['all', '30d', '7d', 'today'])
const DAY_MS = 86_400_000
const RESPONSE_CACHE_TTL_MS = 10_000

// Compact per-file JSONL summary cache: key = `${filePath}::${size}::${mtimeMs}`
const jsonlFileCache = new Map()
const responseCache = new Map()

let sqliteModulePromise = null
async function loadSqliteModule() {
  if (!sqliteModulePromise) {
    sqliteModulePromise = import('node:sqlite')
      .then((mod) => (mod && typeof mod.DatabaseSync === 'function' ? mod : null))
      .catch(() => null)
  }
  return sqliteModulePromise
}

function resolveDefaultDshHome() {
  const fromEnv = process.env.DSH_HOME
  if (typeof fromEnv === 'string' && fromEnv.trim().length > 0) {
    const trimmed = fromEnv.trim()
    if (trimmed === '~') return os.homedir()
    if (trimmed.startsWith('~/') || trimmed.startsWith('~\\')) {
      return path.resolve(path.join(os.homedir(), trimmed.slice(2)))
    }
    return path.resolve(trimmed)
  }
  return path.resolve(path.join(os.homedir(), '.dsh'))
}

export function resolveSessionsRoot(ctx) {
  try {
    const sp = ctx?.get?.('sessionPersistence')
    if (sp && typeof sp.rootPath === 'string' && sp.rootPath.trim()) {
      return path.resolve(sp.rootPath)
    }
  } catch {
    // fallback below
  }
  try {
    const hp = ctx?.get?.('dshHomePath')
    if (typeof hp === 'function') {
      const p = hp('sessions')
      if (typeof p === 'string' && p.trim()) return path.resolve(p)
    }
  } catch {
    // fallback below
  }
  return path.join(resolveDefaultDshHome(), 'sessions')
}

function computeRangeCutoff(range, nowMs) {
  if (range === 'today') {
    const d = new Date(nowMs)
    d.setHours(0, 0, 0, 0)
    return d.getTime()
  }
  if (range === '7d') return nowMs - 7 * DAY_MS
  if (range === '30d') return nowMs - 30 * DAY_MS
  return 0
}

function formatLocalDay(tsMs) {
  const d = new Date(tsMs)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function normalizeCwd(rawCwd) {
  if (typeof rawCwd !== 'string') return ''
  const trimmed = rawCwd.trim()
  if (!trimmed) return ''
  // Normalize trailing slashes while keeping drive roots like `D:\` or `/` intact
  if (trimmed.length > 3 && (trimmed.endsWith('/') || trimmed.endsWith('\\'))) {
    return trimmed.replace(/[\\/]+$/, '')
  }
  return trimmed
}

function projectDisplayName(cwd) {
  if (!cwd) return '未指定工作区'
  const norm = cwd.replace(/[\\/]+$/, '')
  const base = path.basename(norm)
  return base || norm
}

function toSafeInt(v) {
  const n = Number(v)
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0
}

function parseJsonlGenerationRank(fileName) {
  // Matches canonical DSH JSONL names like `v4.jsonl.zstd`, `session.v4.jsonl`, `events.jsonl`, etc.
  const lower = fileName.toLowerCase()
  const isZstd = lower.endsWith('.jsonl.zstd')
  const isPlain = !isZstd && lower.endsWith('.jsonl')
  if (!isZstd && !isPlain) return null
  // Ignore temp/partial/backup artifacts
  if (lower.startsWith('.') || lower.includes('.tmp') || lower.includes('.bak')) return null
  const stem = isZstd ? lower.slice(0, -'.jsonl.zstd'.length) : lower.slice(0, -'.jsonl'.length)
  const vMatch = /(?:^|[._-])v(\d+)$/.exec(stem)
  const version = vMatch ? Number(vMatch[1]) : 0
  return { version, isZstd, fileName }
}

function extractUsageFromEvent(ev) {
  if (!ev || typeof ev !== 'object') return null
  const type = typeof ev.type === 'string' ? ev.type : ''
  const time = toSafeInt(ev.time ?? ev.timestamp ?? ev.ts)
  const seq = Number.isInteger(ev.seq) ? ev.seq : null

  // Primary v3/v4 DSH format: `assistant/message` and `compaction/summary`
  const data = ev.data && typeof ev.data === 'object' ? ev.data : ev
  let usageObj = null
  let provider = ''
  let model = ''

  if (type === 'assistant/message') {
    usageObj = data.usage
    provider = data?.message?.source?.provider || data?.source?.provider || data?.provider || ''
    model = data?.message?.source?.model || data?.source?.model || data?.model || ''
  } else if (type === 'compaction/summary') {
    usageObj = data.usage
    provider = data.provider || ''
    model = data.model || ''
  } else if (
    (type === 'assistant' || type === 'llm/response' || type === 'turn/usage' || type === 'message') &&
    data.usage &&
    typeof data.usage === 'object'
  ) {
    usageObj = data.usage
    provider = data.provider || data?.message?.source?.provider || ''
    model = data.model || data?.message?.source?.model || ''
  } else {
    return null
  }

  if (!usageObj || typeof usageObj !== 'object') return null
  const inputTokens = toSafeInt(usageObj.inputTokens ?? usageObj.promptTokens ?? usageObj.prompt_tokens)
  const outputTokens = toSafeInt(usageObj.outputTokens ?? usageObj.completionTokens ?? usageObj.completion_tokens)
  const cacheReadTokens = toSafeInt(usageObj.cacheReadTokens ?? usageObj.cache_read_input_tokens ?? usageObj.cached_tokens)
  const cacheWriteTokens = toSafeInt(usageObj.cacheWriteTokens ?? usageObj.cache_creation_input_tokens)
  const reasoningTokens = toSafeInt(usageObj.reasoningTokens ?? usageObj.reasoning_tokens)

  if (inputTokens + outputTokens + cacheReadTokens + cacheWriteTokens + reasoningTokens === 0) {
    return null
  }

  return {
    seq,
    time,
    provider: typeof provider === 'string' && provider.trim() ? provider.trim() : 'unknown',
    model: typeof model === 'string' && model.trim() ? model.trim() : 'unknown',
    inputTokens,
    outputTokens,
    cacheReadTokens,
    cacheWriteTokens,
    reasoningTokens,
  }
}

function readJsonlSessionFile(filePath, stat, isZstd) {
  const cacheKey = `${filePath}::${stat.size}::${Math.floor(stat.mtimeMs)}`
  const cached = jsonlFileCache.get(cacheKey)
  if (cached) return { ok: true, entry: cached }

  let rawText = ''
  try {
    if (isZstd) {
      if (typeof zlib.zstdDecompressSync !== 'function') {
        return { ok: false, skippedZstd: true }
      }
      const compressed = fs.readFileSync(filePath)
      rawText = zlib.zstdDecompressSync(compressed).toString('utf8')
    } else {
      rawText = fs.readFileSync(filePath, 'utf8')
    }
  } catch {
    return { ok: false, skippedZstd: false }
  }

  const lines = rawText.split(/\r?\n/)
  let sessionId = ''
  let cwd = ''
  let createdAt = 0
  let inheritedCount = 0
  const calls = []
  let headerParsed = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue
    let parsed
    try {
      parsed = JSON.parse(line)
    } catch {
      continue
    }
    if (!parsed || typeof parsed !== 'object') continue

    if (
      !headerParsed &&
      (!parsed.type || parsed.type === 'session' || parsed.type === 'session/header') &&
      (parsed.id || parsed.sessionId || parsed.version !== undefined)
    ) {
      headerParsed = true
      sessionId = String(parsed.id || parsed.sessionId || '')
      cwd = normalizeCwd(parsed.cwd || parsed.workingDirectory || '')
      createdAt = toSafeInt(parsed.createdAt)
      inheritedCount = toSafeInt(parsed.inheritedCount ?? parsed.inheritedEventCount ?? parsed.seedLength)
      continue
    }
    headerParsed = true

    const rec = extractUsageFromEvent(parsed)
    if (!rec) continue
    // Skip events inherited from a parent session in forked JSONL logs to avoid double-counting
    if (inheritedCount > 0 && rec.seq !== null && rec.seq < inheritedCount) continue
    calls.push({
      time: rec.time || createdAt || Math.floor(stat.mtimeMs),
      provider: rec.provider,
      model: rec.model,
      input: rec.inputTokens,
      output: rec.outputTokens,
      cacheRead: rec.cacheReadTokens,
      cacheWrite: rec.cacheWriteTokens,
      reasoning: rec.reasoningTokens,
    })
  }

  if (!sessionId) {
    sessionId = path.basename(path.dirname(filePath)) || path.basename(filePath)
  }

  const entry = {
    filePath,
    sessionId,
    cwd,
    createdAt: createdAt || Math.floor(stat.mtimeMs),
    calls,
  }
  jsonlFileCache.set(cacheKey, entry)
  return { ok: true, entry }
}

function collectBestJsonlFiles(sessionsRoot) {
  const bestByDir = new Map()
  const stack = [{ dir: sessionsRoot, depth: 0 }]

  while (stack.length > 0) {
    const { dir, depth } = stack.pop()
    if (depth > 4) continue
    let entries
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true })
    } catch {
      continue
    }
    for (let i = 0; i < entries.length; i++) {
      const ent = entries[i]
      if (ent.name === '.segments' || ent.name === 'node_modules') continue
      const full = path.join(dir, ent.name)
      if (ent.isDirectory()) {
        if (!ent.name.startsWith('.')) {
          stack.push({ dir: full, depth: depth + 1 })
        }
      } else if (ent.isFile()) {
        const rank = parseJsonlGenerationRank(ent.name)
        if (!rank) continue
        const prev = bestByDir.get(dir)
        if (
          !prev ||
          rank.version > prev.version ||
          (rank.version === prev.version && rank.isZstd && !prev.isZstd)
        ) {
          bestByDir.set(dir, { ...rank, filePath: full })
        }
      }
    }
  }

  return [...bestByDir.values()]
}

async function readSqliteCalls(sessionsRoot, cutoffMs) {
  const dbPath = path.join(sessionsRoot, '.segments', 'sessions.sqlite')
  if (!fs.existsSync(dbPath)) {
    return { available: false, sessionIds: new Set(), calls: [], sessionCount: 0 }
  }
  const sqliteMod = await loadSqliteModule()
  if (!sqliteMod) {
    return { available: false, sessionIds: new Set(), calls: [], sessionCount: 0 }
  }

  let db = null
  try {
    db = new sqliteMod.DatabaseSync(dbPath, { readOnly: true })
    const tableRows = db.prepare("SELECT name FROM sqlite_schema WHERE type = 'table'").all()
    const tableNames = new Set(tableRows.map((r) => String(r.name)))
    if (!tableNames.has('llm_calls') || !tableNames.has('sessions')) {
      return { available: false, sessionIds: new Set(), calls: [], sessionCount: 0 }
    }

    // Build session lookup + map each physical segment_id to its earliest owning session
    // so forked sessions sharing ancestor segments are never double-counted.
    const sessionRows = db.prepare('SELECT session_key, session_id, cwd, head_segment_id FROM sessions ORDER BY session_key ASC').all()
    const sessionIds = new Set()
    const sessionByKey = new Map()
    const segOwner = new Map() // segment_id -> { sessionId, cwd }

    for (let i = 0; i < sessionRows.length; i++) {
      const r = sessionRows[i]
      const sid = String(r.session_id || '')
      const cwd = normalizeCwd(r.cwd || '')
      const key = Number(r.session_key) || 0
      sessionIds.add(sid)
      sessionByKey.set(key, { sessionId: sid, cwd })
      if (r.head_segment_id !== null && r.head_segment_id !== undefined) {
        const hSeg = Number(r.head_segment_id)
        if (!segOwner.has(hSeg)) segOwner.set(hSeg, { sessionId: sid, cwd })
      }
    }

    if (tableNames.has('segment_paths')) {
      const ownerRows = db.prepare(`
        SELECT m.member_id AS segment_id, MIN(s.session_key) AS min_key
        FROM sessions s
        JOIN segment_paths m ON m.segment_id = s.head_segment_id
        GROUP BY m.member_id
      `).all()
      for (let i = 0; i < ownerRows.length; i++) {
        const segId = Number(ownerRows[i].segment_id)
        const minKey = Number(ownerRows[i].min_key)
        const owner = sessionByKey.get(minKey)
        if (owner) segOwner.set(segId, owner)
      }
    }

    const callSql = cutoffMs > 0
      ? 'SELECT segment_id, time, provider, model, input_tokens, output_tokens, cache_read_tokens, cache_write_tokens, reasoning_tokens FROM llm_calls WHERE time >= ?'
      : 'SELECT segment_id, time, provider, model, input_tokens, output_tokens, cache_read_tokens, cache_write_tokens, reasoning_tokens FROM llm_calls'
    const callRows = cutoffMs > 0 ? db.prepare(callSql).all(cutoffMs) : db.prepare(callSql).all()

    const calls = new Array(callRows.length)
    for (let i = 0; i < callRows.length; i++) {
      const row = callRows[i]
      const owner = segOwner.get(Number(row.segment_id))
      calls[i] = {
        sessionId: owner ? owner.sessionId : `seg-${row.segment_id}`,
        cwd: owner ? owner.cwd : '',
        time: toSafeInt(row.time),
        provider: typeof row.provider === 'string' && row.provider.trim() ? row.provider.trim() : 'unknown',
        model: typeof row.model === 'string' && row.model.trim() ? row.model.trim() : 'unknown',
        input: toSafeInt(row.input_tokens),
        output: toSafeInt(row.output_tokens),
        cacheRead: toSafeInt(row.cache_read_tokens),
        cacheWrite: toSafeInt(row.cache_write_tokens),
        reasoning: toSafeInt(row.reasoning_tokens),
      }
    }

    return {
      available: true,
      sessionIds,
      calls,
      sessionCount: sessionRows.length,
    }
  } catch {
    return { available: false, sessionIds: new Set(), calls: [], sessionCount: 0 }
  } finally {
    if (db) {
      try { db.close() } catch {}
    }
  }
}

function createBucket() {
  return {
    totalTokens: 0,
    inputTokens: 0,
    outputTokens: 0,
    cacheReadTokens: 0,
    cacheWriteTokens: 0,
    reasoningTokens: 0,
    calls: 0,
    sessions: new Set(),
    lastUsedAt: 0,
  }
}

function addCallToBucket(b, call) {
  const total = call.input + call.output + call.cacheRead + call.cacheWrite
  b.totalTokens += total
  b.inputTokens += call.input
  b.outputTokens += call.output
  b.cacheReadTokens += call.cacheRead
  b.cacheWriteTokens += call.cacheWrite
  b.reasoningTokens += call.reasoning
  b.calls += 1
  if (call.sessionId) b.sessions.add(call.sessionId)
  if (call.time > b.lastUsedAt) b.lastUsedAt = call.time
  return total
}

function computeCacheHitRate(b) {
  const promptTotal = b.inputTokens + b.cacheReadTokens + b.cacheWriteTokens
  if (promptTotal <= 0) return 0
  return Math.min(1, b.cacheReadTokens / promptTotal)
}

function finalizeBucket(b) {
  return {
    totalTokens: b.totalTokens,
    inputTokens: b.inputTokens,
    outputTokens: b.outputTokens,
    cacheReadTokens: b.cacheReadTokens,
    cacheWriteTokens: b.cacheWriteTokens,
    reasoningTokens: b.reasoningTokens,
    cacheHitRate: Number(computeCacheHitRate(b).toFixed(4)),
    calls: b.calls,
    sessions: b.sessions.size,
    lastUsedAt: b.lastUsedAt,
  }
}

export async function aggregateTokenLedger(sessionsRoot, options = {}) {
  const range = VALID_RANGES.has(options.range) ? options.range : 'all'
  const forceRefresh = Boolean(options.refresh)
  const nowMs = typeof options.nowMs === 'number' ? options.nowMs : Date.now()
  const cacheKey = `${sessionsRoot}::${range}`

  if (!forceRefresh) {
    const cached = responseCache.get(cacheKey)
    if (cached && nowMs - cached.at < RESPONSE_CACHE_TTL_MS) {
      return cached.payload
    }
  }

  const cutoffMs = computeRangeCutoff(range, nowMs)
  const sqliteRes = await readSqliteCalls(sessionsRoot, cutoffMs)

  // Read JSONL sessions not already represented in SQLite
  let jsonlFiles = []
  let jsonlSessionsCount = 0
  let skippedZstd = 0
  const jsonlCalls = []
  if (fs.existsSync(sessionsRoot)) {
    jsonlFiles = collectBestJsonlFiles(sessionsRoot)
    const activeCacheKeys = new Set()
    for (let i = 0; i < jsonlFiles.length; i++) {
      const item = jsonlFiles[i]
      let stat
      try {
        stat = fs.statSync(item.filePath)
        if (!stat.isFile()) continue
      } catch {
        continue
      }
      activeCacheKeys.add(`${item.filePath}::${stat.size}::${Math.floor(stat.mtimeMs)}`)
      const res = readJsonlSessionFile(item.filePath, stat, item.isZstd)
      if (!res.ok) {
        if (res.skippedZstd) skippedZstd += 1
        continue
      }
      const entry = res.entry
      if (sqliteRes.sessionIds.has(entry.sessionId)) continue
      jsonlSessionsCount += 1
      for (let j = 0; j < entry.calls.length; j++) {
        const c = entry.calls[j]
        if (cutoffMs > 0 && c.time < cutoffMs) continue
        jsonlCalls.push({
          sessionId: entry.sessionId,
          cwd: entry.cwd,
          time: c.time,
          provider: c.provider,
          model: c.model,
          input: c.input,
          output: c.output,
          cacheRead: c.cacheRead,
          cacheWrite: c.cacheWrite,
          reasoning: c.reasoning,
        })
      }
    }
    // Prune stale cache keys when files change or are deleted
    if (jsonlFileCache.size > activeCacheKeys.size + 64) {
      for (const k of jsonlFileCache.keys()) {
        if (!activeCacheKeys.has(k)) jsonlFileCache.delete(k)
      }
    }
  }

  const allCalls = sqliteRes.calls.length > 0 && jsonlCalls.length > 0
    ? sqliteRes.calls.concat(jsonlCalls)
    : sqliteRes.calls.length > 0
      ? sqliteRes.calls
      : jsonlCalls

  const globalBucket = createBucket()
  const modelMap = new Map()
  const projectMap = new Map()

  // Prepare last 14 local calendar days for activity sparkline
  const dailyMap = new Map()
  const todayStart = new Date(nowMs)
  todayStart.setHours(0, 0, 0, 0)
  for (let d = 13; d >= 0; d--) {
    const dayKey = formatLocalDay(todayStart.getTime() - d * DAY_MS)
    dailyMap.set(dayKey, { date: dayKey, total: 0, input: 0, output: 0, cacheRead: 0, calls: 0 })
  }

  for (let i = 0; i < allCalls.length; i++) {
    const call = allCalls[i]
    const total = addCallToBucket(globalBucket, call)

    const mKey = `${call.provider}/${call.model}`
    let mEntry = modelMap.get(mKey)
    if (!mEntry) {
      mEntry = { key: mKey, provider: call.provider, model: call.model, bucket: createBucket() }
      modelMap.set(mKey, mEntry)
    }
    addCallToBucket(mEntry.bucket, call)

    const pKey = call.cwd || '__no_cwd__'
    let pEntry = projectMap.get(pKey)
    if (!pEntry) {
      pEntry = {
        cwd: call.cwd,
        name: projectDisplayName(call.cwd),
        bucket: createBucket(),
        models: new Map(),
      }
      projectMap.set(pKey, pEntry)
    }
    addCallToBucket(pEntry.bucket, call)

    let pmEntry = pEntry.models.get(mKey)
    if (!pmEntry) {
      pmEntry = { key: mKey, provider: call.provider, model: call.model, bucket: createBucket() }
      pEntry.models.set(mKey, pmEntry)
    }
    addCallToBucket(pmEntry.bucket, call)

    if (call.time > 0) {
      const dayKey = formatLocalDay(call.time)
      const dayObj = dailyMap.get(dayKey)
      if (dayObj) {
        dayObj.total += total
        dayObj.input += call.input
        dayObj.output += call.output
        dayObj.cacheRead += call.cacheRead
        dayObj.calls += 1
      }
    }
  }

  const models = [...modelMap.values()]
    .map((m) => ({
      key: m.key,
      provider: m.provider,
      model: m.model,
      ...finalizeBucket(m.bucket),
    }))
    .sort((a, b) => b.totalTokens - a.totalTokens || b.calls - a.calls)

  const projects = [...projectMap.values()]
    .map((p) => ({
      cwd: p.cwd,
      name: p.name,
      ...finalizeBucket(p.bucket),
      models: [...p.models.values()]
        .map((pm) => ({
          key: pm.key,
          provider: pm.provider,
          model: pm.model,
          ...finalizeBucket(pm.bucket),
        }))
        .sort((a, b) => b.totalTokens - a.totalTokens || b.calls - a.calls),
    }))
    .sort((a, b) => b.totalTokens - a.totalTokens || b.lastUsedAt - a.lastUsedAt)

  const globalFinal = finalizeBucket(globalBucket)
  const payload = {
    ok: true,
    generatedAt: nowMs,
    range,
    sources: {
      sqlite: sqliteRes.available,
      jsonl: jsonlFiles.length > 0,
      sqliteSessions: sqliteRes.sessionCount,
      jsonlSessions: jsonlSessionsCount,
      skippedZstd,
    },
    totals: {
      ...globalFinal,
      projects: projects.length,
      models: models.length,
    },
    daily: [...dailyMap.values()],
    models,
    projects,
  }

  responseCache.set(cacheKey, { at: nowMs, payload })
  return payload
}

export function createLedgerRequestHandler(ctx) {
  return async function serveLedgerResource(request) {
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
      return new Response(JSON.stringify({ ok: false, error: 'bad_request' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
      })
    }

    const subPath = parsedUrl.pathname.replace(/^\/flandre-ledger\/?/, '')
    if (subPath !== 'usage' && subPath !== '') {
      return new Response(JSON.stringify({ ok: false, error: 'not_found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
      })
    }

    const rangeParam = (parsedUrl.searchParams.get('range') || 'all').toLowerCase()
    const range = VALID_RANGES.has(rangeParam) ? rangeParam : 'all'
    const refresh = parsedUrl.searchParams.get('refresh') === '1'
    const sessionsRoot = resolveSessionsRoot(ctx)

    try {
      const data = await aggregateTokenLedger(sessionsRoot, { range, refresh })
      const body = method === 'HEAD' ? null : JSON.stringify(data)
      return new Response(body, {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
        },
      })
    } catch (err) {
      const body = method === 'HEAD' ? null : JSON.stringify({
        ok: false,
        error: 'ledger_read_failed',
        message: String(err?.message || err || 'unknown error'),
      })
      return new Response(body, {
        status: 500,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
        },
      })
    }
  }
}

export function clearLedgerCaches() {
  jsonlFileCache.clear()
  responseCache.clear()
}
