import { heartDrops, type Drop } from '../AnimatedIcons/engine'
import type { MagmaRatingVariant } from './Rating.defaults'

/** Physics and interaction of the Rating, ported one to one from the approved reference. Canvas 340 x 94 units, drawn at 2x. */
export interface RatingParams { variant: MagmaRatingVariant; step: number; stiffness: number; damping: number; elasticity: number; locked: boolean; /** Standard motion: no confetti and no kick on confirm. */ calm: boolean }
export interface RatingHooks { onCommit: (value: number) => void; onDisplay: (value: number) => void }
export interface RatingEngine { setValue: (value: number) => void; update: () => void; refresh: () => void; destroy: () => void }

const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(x, b))

let starPath: Path2D | null = null
/** Built on first use so importing the module never touches Path2D (prerender runs in Node). */
function getStar() {
  if (starPath) return starPath
  const near = (p: number[], q: number[], f: number) => p.map((v, k) => v + (q[k]! - v) * f) as [number, number]
  const pts = Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 13.8 : 26; return [r * Math.cos(a), r * Math.sin(a)] as [number, number] })
  const star = new Path2D()
  pts.forEach((p, i) => {
    const f = i % 2 ? .15 : .26, a = near(p, pts[(i + 9) % 10]!, f), b = near(p, pts[(i + 1) % 10]!, f)
    if (!i) star.moveTo(...a); else star.lineTo(...a)
    star.quadraticCurveTo(...p, ...b)
  })
  star.closePath()
  return (starPath = star)
}

interface Pool { level: number; v: number; goal: number; wait: number; tilt: number; w: number; crest: number; z: number; dir: number; flow: number }
interface Front { a: number; v: number; goal: number; delay: number; bend: number; w: number }

export function createRating(canvas: HTMLCanvasElement, read: () => RatingParams, hooks: RatingHooks, initial: number): RatingEngine {
  const ctx = canvas.getContext('2d')!
  const star = getStar()
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const ac = new AbortController()
  const on = <K extends keyof HTMLElementEventMap>(type: K, fn: (e: HTMLElementEventMap[K]) => void) => canvas.addEventListener(type, fn, { signal: ac.signal })

  let raf = 0, last = 0, ink = '#fff', shown = NaN, variant = read().variant
  const r = {
    value: initial, preview: null as number | null, x: initial, v: 0, px: 0, hover: 0, inside: false, drag: null as number | null,
    pulse: 0, at: 0, lag: 0, lv: 0, lastX: 0, lastT: 0, stretch: 0, drops: [] as Drop[], t: 0,
  }
  const pools: Pool[] = Array.from({ length: 5 }, () => ({ level: 0, v: 0, goal: 0, wait: 0, tilt: 0, w: 0, crest: 0, z: 0, dir: 1, flow: 0 }))
  const fronts: Front[] = Array.from({ length: 5 }, () => ({ a: 0, v: 0, goal: 0, delay: 0, bend: 0, w: 0 }))
  let previous = 0, lastScore = 0

  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }
  const pointer = (e: PointerEvent) => { const b = canvas.getBoundingClientRect(); return ((e.clientX - b.left) * 340 / b.width - 20) / 60 }

  function leave() { r.preview = null; r.inside = false; r.stretch = 0; r.drag = null; wake() }
  function move(e: PointerEvent) {
    const { locked, step } = read()
    if (locked || (r.drag !== null && e.pointerId !== r.drag)) return
    const p = pointer(e), t = performance.now(), dt = t - r.lastT
    if (r.inside && dt > 0 && dt < 120) r.stretch = clamp((p - r.lastX) * 42 / Math.max(8, dt), -1, 1)
    r.inside = true; r.lastT = t; r.lastX = p; r.px = clamp(p, 0, 5); r.preview = clamp(Math.ceil(p / step) * step, step, 5)
    if (r.drag !== null && (p < 0 || p > 5)) r.stretch = Math.tanh((p - r.px) * 2)
    wake()
  }
  function commit(value: number) {
    r.value = value; r.pulse = value ? 1 : 0; r.at = Math.max(0, Math.ceil(value) - 1)
    const { variant: v, elasticity, calm } = read(), reduce = motion.matches || calm
    // Same particles as the Heart of Animated Icons.
    if (value && !reduce) { r.drops = heartDrops(); r.t = 0 } else r.drops = []
    if (v === 'flow' && value % 1 && !reduce) fronts[r.at]!.w += 2.6
    if (v === 'liquid' && value && !reduce) {
      const p = pools[r.at]!, force = elasticity / 100
      p.z += 18 * force; p.w += (r.px < r.at + .5 ? 11 : -11) * force
    }
    hooks.onCommit(value); wake()
  }

  on('pointermove', (e) => { if (e.pointerType !== 'touch' || r.drag !== null) move(e) })
  on('pointerdown', (e) => {
    if (read().locked || e.button !== 0 || r.drag !== null) return
    try { canvas.setPointerCapture(e.pointerId) } catch { /* synthetic pointer, as in the gallery loop */ }
    // Focus for the keyboard, but the ring is only for keyboard users: see the CSS.
    canvas.dataset.pointer = ''; r.drag = e.pointerId; canvas.focus({ preventScroll: true }); move(e)
  })
  on('pointerup', (e) => { if (r.drag !== e.pointerId) return; move(e); if (r.preview !== null) commit(r.preview); leave() })
  on('pointerleave', () => { if (r.drag === null) leave() })
  on('pointercancel', (e) => { if (r.drag === e.pointerId) leave() })
  on('lostpointercapture', (e) => { if (r.drag === e.pointerId) leave() })
  on('blur', () => { delete canvas.dataset.pointer; if (r.drag === null) leave() })
  on('keydown', (e) => {
    delete canvas.dataset.pointer
    const { locked, step } = read()
    if (locked) return
    if (e.key === 'Escape') { leave(); return }
    const keys: Record<string, number> = {
      ArrowRight: r.value + step, ArrowUp: r.value + step, ArrowLeft: r.value - step, ArrowDown: r.value - step, Home: 0, End: 5, Delete: 0, Backspace: 0,
    }
    const next = keys[e.key]
    if (next === undefined) return
    e.preventDefault(); leave(); commit(clamp(next, 0, 5))
  })
  const theme = new MutationObserver(wake)
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  const root = canvas.closest('[data-mg-theme]')
  if (root) theme.observe(root, { attributes: true, attributeFilter: ['data-mg-theme'] })
  on('focus', wake)

  // Liquid: each star has its own level, sway and return wave.
  function advance(dt: number, K: number, D: number, E: number) {
    const target = r.preview ?? r.value, dir = Math.sign(target - previous)
    let busy = false, order = 0
    for (let n = 0; n < 5; n++) {
      const i = dir < 0 ? 4 - n : n, p = pools[i]!, goal = clamp(target - i, 0, 1)
      if (motion.matches) { Object.assign(p, { level: goal, v: 0, goal, wait: 0, tilt: 0, w: 0, crest: 0, z: 0, flow: 0, dir: 0 }); continue }
      if (goal !== p.goal) { p.goal = goal; p.dir = dir; p.wait = .043 * order ** .84 * (1 - .38 * Math.abs(r.stretch)); order++ }
      const flow = r.stretch * Math.exp(-1.3 * (r.px - i - .5) ** 2)
      p.w += E * 10 * (p.flow - flow); p.flow = flow
      if (p.wait > 0) { p.wait -= dt; busy = true; continue }
      if (p.dir) {
        const kick = Math.sqrt(Math.abs(goal - p.level)) * E
        p.w += p.dir * kick * (21 + 6 * Math.abs(flow) + 3 * Math.sin(i * 3.7))
        p.z += kick * (20 + 6 * Math.cos(4 * i)) * Math.sign(goal - p.level)
        p.dir = 0
      }
      const h = dt / 6
      for (let j = 0; j < 6; j++) {
        p.v += (K * .74 * (goal - p.level) - Math.sqrt(K) * (read().calm ? 1.8 : 1.25) * p.v) * h; p.level += p.v * h
        p.w += (-K * .88 * p.tilt - (3 + D * .27) * p.w) * h; p.tilt += p.w * h
        p.z += (-K * 2.35 * p.crest - (5 + D * .34) * p.z) * h; p.crest += p.z * h
      }
      if (Math.abs(p.level - goal) + Math.abs(p.v) + Math.abs(p.tilt) + Math.abs(p.w) + Math.abs(p.crest) + Math.abs(p.z) > .008) busy = true
      else Object.assign(p, { level: goal, v: 0, tilt: 0, w: 0, crest: 0, z: 0 })
    }
    previous = target
    return busy
  }
  function pour(c: CanvasRenderingContext2D, p: Pool) {
    const a = clamp(p.level, 0, 1), lean = Math.tanh(p.tilt), crest = Math.tanh(p.crest)
    c.fillStyle = ink
    if (a <= .001) return
    if (a >= .999) { c.fill(star); return }
    const y = 20 - 42 * a + .48 * Math.sin(Math.PI * a), amp = Math.min(1, 5 * a, 5 * (1 - a))
    c.clip(star)
    for (const back of [true, false]) {
      c.globalAlpha = back ? .34 : 1
      c.beginPath()
      for (let x = -26; x <= 26; x++) {
        const u = x / 22, t = back ? -u : u
        const wave = 16 * lean * Math.sin(2 * t) + 7 * crest * Math.cos(4.5 * t) - .33 * p.w * Math.sin(5 * t)
        const surface = y + amp * ((back ? .6 : 1) * wave - 2.6 * u * u)
        if (x === -26) c.moveTo(x, surface); else c.lineTo(x, surface)
      }
      c.lineTo(26, 28); c.lineTo(-26, 28); c.fill()
    }
  }

  // Flow: a side wave held inside each silhouette.
  function advanceFlow(dt: number, K: number, D: number) {
    const score = r.preview ?? r.value, reverse = score < lastScore
    let busy = false, order = 0
    for (let n = 0; n < 5; n++) {
      const i = reverse ? 4 - n : n, p = fronts[i]!, goal = clamp(score - i, 0, 1)
      if (motion.matches) { Object.assign(p, { a: goal, goal, v: 0, delay: 0, bend: 0, w: 0 }); continue }
      if (goal !== p.goal) {
        p.goal = goal
        p.delay = .059 * order++ * (1 - .46 * Math.abs(r.stretch))
        if (p.a > 0 && p.a < 1) p.delay = 0
      }
      if (p.delay > 0) { p.delay -= dt; busy = true; continue }
      const h = dt / 6
      for (let j = 0; j < 6; j++) {
        const acc = K * (p.goal - p.a) - Math.max(D, Math.sqrt(K) * 1.48) * p.v
        p.v += acc * h; p.a += p.v * h
        p.w += (.27 * acc - 1.6 * K * p.bend - (6 + .33 * D) * p.w) * h; p.bend += p.w * h
      }
      if (Math.abs(p.a - goal) + Math.abs(p.v) + Math.abs(p.bend) + Math.abs(p.w) > .005) busy = true
      else Object.assign(p, { a: goal, v: 0, bend: 0, w: 0 })
    }
    lastScore = score
    return busy
  }
  function flow(c: CanvasRenderingContext2D, p: Front, E: number) {
    const a = clamp(p.a, 0, 1)
    if (a <= 0) return
    // The reference fills with source-atop over an opaque track; clipping to the star gives the same result over a translucent one.
    c.clip(star)
    c.fillStyle = ink
    if (a >= 1) { c.fillRect(-26, -26, 52, 52); return }
    const speed = Math.tanh(.3 * p.v), curl = Math.tanh(7 * p.bend)
    const amp = Math.min(1, 5 * a, 5 * (1 - a)) * E
    const edge = 48 * (a - .5)
    c.beginPath(); c.moveTo(-26, -26)
    for (let y = -26; y <= 26; y++) {
      const u = (y + 1) / 22
      const x = edge + amp * (7 * speed * Math.cos(3.2 * u) + 14 * curl * Math.sin(3.6 * u) - .8 * p.w * Math.cos(4 * u))
      c.lineTo(clamp(x, -26, 26), y)
    }
    c.lineTo(-26, 26); c.fill()
  }

  function confetti(dt: number) {
    if (motion.matches) { r.drops = []; return false }
    if (!r.drops.length) return false
    r.t += dt
    const c = ctx
    c.save(); c.translate(50 + 60 * r.at, 48); c.scale(2.45, 2.45); c.fillStyle = ink
    let alive = false
    for (const g of r.drops) {
      const u = (r.t - g.delay) / g.duration
      if (u >= 1) continue
      alive = true
      if (u <= 0) continue
      const q = 1 - Math.pow(1 - u, 2.4)
      const x = g.x - 12 + Math.cos(g.angle) * g.distance * q
      const y = g.y - 12 + Math.sin(g.angle) * g.distance * q + 4 * u * u
      const size = g.size * Math.min(1, u * 10) * Math.pow(1 - u, .45)
      c.save(); c.globalAlpha = Math.min(1, (1 - u) * 2.8); c.translate(x, y); c.rotate((g.rotation + g.spin * u) * Math.PI / 180)
      c.beginPath()
      if (g.kind === 0) c.roundRect(-size * .35, -size, size * .7, size * 1.7, .1)
      else if (g.kind === 1) c.arc(0, 0, size * .48, 0, Math.PI * 2)
      else { c.moveTo(0, -size); c.lineTo(size * .5, 0); c.lineTo(0, size); c.lineTo(-size * .5, 0); c.closePath() }
      c.fill(); c.restore()
    }
    c.restore()
    if (!alive) r.drops = []
    return alive
  }

  function draw(E: number) {
    const c = ctx
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 340, 94)
    const target = r.preview ?? r.value
    if (target !== shown) { shown = target; hooks.onDisplay(target) }
    const progress = clamp(r.x, 0, 5), speed = clamp(r.v / 8, -1, 1), age = 1 - r.pulse
    for (let i = 0; i < 5; i++) {
      const d = r.px - i - .5, near = Math.exp(-d * d * 1.65) * r.hover
      const delay = Math.abs(i - r.at) * .095, t = age - delay
      const bounce = motion.matches || t < 0 || t > .65 ? 0 : Math.sin(t * 12) * Math.exp(-t * 5) * E
      let x = 50 + i * 60, y = 48, sx = 1, sy = 1, rot = 0
      if (variant === 'liquid') {
        const p = pools[i]!, lift = Math.tanh(p.v * .19) * E
        sx += .13 * bounce - .11 * lift; sy += .21 * bounce + .16 * lift
        y -= lift * 4 + bounce * 4; rot = .075 * Math.tanh(p.tilt)
      }
      if (variant === 'elastic') {
        const force = (r.lag * 1.35 + speed * .32) * Math.exp(-Math.pow((i + .5 - progress) * .83, 2)) * E
        x += force * 10; y -= near * 3 + 9 * bounce
        sx += Math.abs(force) * .34 - bounce * .23; sy -= Math.abs(force) * .22 - bounce * .34; rot = force * .26
      }
      c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy)
      c.fillStyle = ink; c.globalAlpha = .22; c.fill(star); c.globalAlpha = 1
      const a = clamp(progress - i, 0, 1)
      if (variant === 'liquid') pour(c, pools[i]!)
      else if (variant === 'flow') flow(c, fronts[i]!, E)
      else if (a > 0) {
        c.fillStyle = ink
        if (a >= .999) c.fill(star)
        else { c.clip(star); c.fillRect(-30, -30, 52 * a - 26 + 30, 60) }
      }
      c.restore()
    }
  }

  function frame(now: number) {
    raf = 0
    const dt = clamp((now - last) / 1000, .001, .04); last = now
    const { stiffness: K, damping: D, elasticity } = read(), E = elasticity / 100
    ink = getComputedStyle(canvas).color
    let running = false
    const target = r.preview ?? r.value, over = +r.inside
    if (motion.matches) { r.x = target; r.hover = r.v = r.lag = r.lv = r.pulse = r.stretch = 0 }
    else {
      if (now - r.lastT > 38) r.stretch *= Math.exp(-dt * 13)
      for (let j = 0; j < 6; j++) {
        const h = dt / 6
        r.v += (K * (target - r.x) - (variant === 'elastic' ? D * .87 : Math.max(D, Math.sqrt(K) * (read().calm ? 2.1 : 1.6))) * r.v) * h; r.x += r.v * h
        r.lv += (K * (r.stretch - r.lag) - D * r.lv) * h; r.lag += r.lv * h
      }
      r.hover += (over - r.hover) * (1 - Math.exp(-dt * 19)); r.pulse = Math.max(0, r.pulse - dt * 1.7)
      if (Math.abs(r.x - target) + Math.abs(r.v) + Math.abs(r.hover - over) + Math.abs(r.lag) + Math.abs(r.lv) + Math.abs(r.stretch) + r.pulse > .002) running = true
      else { r.x = target; r.hover = over; r.v = r.lv = r.lag = r.stretch = 0 }
    }
    if (variant === 'liquid' && advance(dt, K, D, E)) running = true
    if (variant === 'flow' && advanceFlow(dt, K, D)) running = true
    draw(E)
    if (confetti(dt)) running = true
    if (running) raf = requestAnimationFrame(frame)
  }

  function snap() {
    const target = r.preview ?? r.value
    pools.forEach((p, i) => { const goal = clamp(target - i, 0, 1); Object.assign(p, { level: goal, v: 0, goal, wait: 0, tilt: 0, w: 0, crest: 0, z: 0, dir: 0, flow: 0 }) })
    fronts.forEach((p, i) => { const goal = clamp(target - i, 0, 1); Object.assign(p, { a: goal, goal, v: 0, delay: 0, bend: 0, w: 0 }) })
    previous = lastScore = target; r.drops = []
  }

  wake()
  return {
    setValue(value) { if (value === r.value) return; r.value = value; wake() },
    update() {
      const p = read()
      if (p.variant !== variant) { variant = p.variant; snap() }
      if (p.locked) leave()
      wake()
    },
    refresh() { shown = NaN; wake() },
    destroy() { ac.abort(); theme.disconnect(); cancelAnimationFrame(raf); raf = 0 },
  }
}
