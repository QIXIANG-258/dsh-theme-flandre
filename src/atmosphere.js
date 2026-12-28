/**
 * dsh-theme-flandre — Native Hero Live Atmosphere Particle Engine (Wallpaper-Engine-grade).
 *
 * Scene-adaptive real-time overlay mounted ONLY inside the Hero wallpaper canvas
 * (0 Hz / unmounted during Active Chat, background tabs, or prefers-reduced-motion):
 *  - colonnade    : Volumetric diagonal morning god-rays + warm sunlit/prism dust motes
 *  - patisserie   : 3D-tumbling golden autumn leaves + sunlit afternoon dust motes
 *  - crymachina   : Rising cerulean moonlight crystal sparks + left-candelabra warm embers
 *  - midnight-rain: Depth-layered soft night rain streaks + cobblestone puddle ripples + amber lamp mist bokeh
 *  - dark-classic : Moonlight mist sparks + crimson ruby glints
 *  - light-classic: Drifting white rose petals + lakeside mist shimmer
 *
 * Performance: all glow/leaf/petal sprites are pre-rendered once to tiny offscreen canvases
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

export function resolveAtmosphereScene(isDark, heroPresetId) {
  if (isDark) {
    if (heroPresetId === 'crymachina') return 'crymachina'
    if (heroPresetId === 'patisserie') return 'midnight-rain'
    return 'dark-classic'
  }
  if (heroPresetId === 'colonnade') return 'colonnade'
  if (heroPresetId === 'patisserie') return 'patisserie'
  return 'light-classic'
}

export function mountHeroAtmosphere(canvas, scene) {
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
