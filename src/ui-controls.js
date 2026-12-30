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

import { ATMOSPHERE_PRESETS } from './config.js'

export function createPanelControls(React, assets) {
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
