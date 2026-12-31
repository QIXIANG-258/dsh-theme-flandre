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

export function createLedgerComponents(React, assets, withResolvedTheme) {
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
