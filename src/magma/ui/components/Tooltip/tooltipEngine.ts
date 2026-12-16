import { TOOLTIP_SLOW, type MagmaTooltipTool, type MagmaTooltipVariant } from './Tooltip.defaults'

/** Everything the engine reads on each frame. Numbers only; the React side keeps it current. */
export interface TooltipConfig {
  /** 0 flat, 1 soft, 2 magma, as in the reference. */
  preset: 0 | 1 | 2
  offset: number
  delay: number
  duration: number
  stretch: number
  viscosity: number
  elasticity: number
  arrowStretch: number
  magnetism: number
  shared: boolean
  slow: boolean
}

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const TYPE_OF: Record<MagmaTooltipVariant, 0 | 1 | 2> = { elastic: 0, liquid: 1, floating: 2 }

/** The tooltip silhouette: rounded body plus, depending on the variant, a plain, liquid or no arrow. */
function tipShape(cfg: TooltipConfig, w: number, h: number, r: number, arrowX: number, arrowLength: number, lean: number, power: number, dir: number, type: 0 | 1 | 2) {
  const k = 0.55228475
  const bend = power * (cfg.preset === 2 ? 5 : 2.4)
  const mid = clamp(w * (dir > 0 ? 0.34 : 0.66), r, w - r)
  const x = clamp(arrowX, r + 9, w - r - 9)
  const a = arrowLength
  const half = type === 1 ? 6.6 + Math.min(4, a * 0.14) : 7
  const point = x + lean
  let d = `M${r} 0`
  d += ` C${mix(r, mid, 0.52)} 0 ${mix(r, mid, 0.72)} ${bend} ${mid} ${bend} C${mix(mid, w - r, 0.25)} ${bend} ${mix(mid, w - r, 0.55)} 0 ${w - r} 0`
  d += ` C${w - r + k * r} 0 ${w} ${r - k * r} ${w} ${r}`
  d += ` L${w} ${h - r}`
  d += ` C${w} ${h - r + k * r} ${w - r + k * r} ${h} ${w - r} ${h}`
  if (type === 0) {
    d += ` L${x + 7} ${h} C${x + 4} ${h} ${x + 3} ${h + 2} ${x + 1.5} ${h + 4} Q${x} ${h + 6} ${x - 1.5} ${h + 4} C${x - 3} ${h + 2} ${x - 4} ${h} ${x - 7} ${h} L${r} ${h}`
  } else if (type === 1) {
    const tr = Math.min(2.5, a * 0.23)
    d += ` L${x + half} ${h} C${x + half * 0.45} ${h} ${point + tr * 1.35} ${h + a * 0.58} ${point + tr} ${h + a - tr} Q${point} ${h + a + tr * 0.65} ${point - tr} ${h + a - tr} C${point - tr * 1.35} ${h + a * 0.58} ${x - half * 0.45} ${h} ${x - half} ${h} L${r} ${h}`
  } else {
    d += ` C${mix(w - r, mid, 0.52)} ${h} ${mix(w - r, mid, 0.72)} ${h - bend} ${mid} ${h - bend} C${mix(mid, r, 0.25)} ${h - bend} ${mix(mid, r, 0.55)} ${h} ${r} ${h}`
  }
  d += ` C${r - k * r} ${h} 0 ${h - r + k * r} 0 ${h - r} L0 ${r} C0 ${r - k * r} ${r - k * r} 0 ${r} 0Z`
  return d
}

export interface TooltipElements {
  root: HTMLElement
  tip: HTMLElement
  content: HTMLElement
  path: SVGPathElement
  measure: HTMLElement
}

interface Geometry { x: number; y: number; w: number; h: number; arrowX: number; length: number; lean: number; power: number; opacity: number }

/**
 * One tooltip: the physical simulation of its SVG shape, ported one to one from the reference.
 * It owns no React state; it reads buttons through `button(i)` and reports the open one with `onActive`.
 */
export class TooltipEngine {
  visible = false
  index = -1
  private frame = 0
  private followFrame = 0
  private follow = 0
  private dir = 1
  private anchor = 0
  private anchorTop = 0
  private state: Geometry = { x: 0, y: 0, w: 0, h: 0, arrowX: 0, length: 5, lean: 0, power: 0, opacity: 0 }

  readonly variant: MagmaTooltipVariant
  readonly cfg: () => TooltipConfig
  private els: TooltipElements
  private tools: () => MagmaTooltipTool[]
  private button: (i: number) => HTMLElement | undefined
  private onActive: (i: number) => void

  constructor(
    variant: MagmaTooltipVariant,
    els: TooltipElements,
    cfg: () => TooltipConfig,
    tools: () => MagmaTooltipTool[],
    button: (i: number) => HTMLElement | undefined,
    onActive: (i: number) => void,
  ) {
    this.variant = variant
    this.els = els
    this.cfg = cfg
    this.tools = tools
    this.button = button
    this.onActive = onActive
  }

  private get type() { return TYPE_OF[this.variant] }

  magnetic(ratio: number) {
    const c = this.cfg()
    if (this.type !== 2 || !this.visible || reducedMotion() || !c.preset) return
    const target = (ratio - 0.5) * c.magnetism * 0.36
    cancelAnimationFrame(this.followFrame)
    const run = () => {
      this.follow = mix(this.follow, target, 0.2)
      this.render()
      if (Math.abs(target - this.follow) > 0.05) this.followFrame = requestAnimationFrame(run)
    }
    run()
  }

  private render() {
    const s = this.state
    const { tip, path } = this.els
    const r = this.type === 2 ? s.h / 2 : 10
    tip.style.width = `${s.w}px`
    tip.style.height = `${s.h}px`
    tip.style.transform = `translate3d(${s.x + this.follow}px,${s.y}px,0)`
    tip.style.opacity = String(s.opacity)
    path.setAttribute('d', tipShape(this.cfg(), s.w, s.h, r, s.arrowX, s.length, s.lean, s.power, this.dir, this.type))
  }

  private fill(el: HTMLElement, tool: MagmaTooltipTool) {
    const label = document.createElement('span')
    label.textContent = tool.label
    if (!tool.shortcut) { el.replaceChildren(label); return }
    const kbd = document.createElement('kbd')
    kbd.textContent = tool.shortcut
    el.replaceChildren(label, kbd)
  }

  show(i: number) {
    if (this.index === i && this.visible) return
    const { tip, content, measure, root } = this.els
    const c = this.cfg()
    cancelAnimationFrame(this.frame)
    cancelAnimationFrame(this.followFrame)
    const shared = this.visible && c.shared
    const src = { ...this.state }
    src.x += this.follow
    this.follow = 0
    this.onActive(i)
    this.index = i
    this.visible = true
    const btn = this.button(i)
    if (!btn) return
    this.fill(measure, this.tools()[i])
    const size = measure.getBoundingClientRect()
    const r = btn.getBoundingClientRect()
    const parent = root.getBoundingClientRect()
    // Inside a rotated or scaled parent the viewport rects no longer match the tooltip's own coordinates: use the
    // layout (offset) geometry there. Untransformed, the original measures apply unchanged.
    const turned = root.offsetWidth > 0 && Math.abs(parent.width / root.offsetWidth - 1) > 0.002
    let w = Math.ceil(size.width)
    let h = Math.ceil(size.height)
    let anchor = r.left - parent.left + r.width / 2 - 1
    let top = r.top - parent.top - 1
    if (turned) {
      let left = 0, above = 0
      for (let n: HTMLElement | null = btn; n && n !== root; n = n.offsetParent as HTMLElement | null) { left += n.offsetLeft; above += n.offsetTop }
      w = Math.ceil(measure.offsetWidth); h = Math.ceil(measure.offsetHeight)
      anchor = left + btn.offsetWidth / 2 - 1
      top = above - 1
    }
    const bounds = turned ? root.offsetWidth : parent.width
    const x = clamp(anchor - w / 2, 10, bounds - w - 12)
    const gap = c.offset + (this.type === 2 ? 0 : 4)
    const y = top - h - gap
    const dest: Geometry = { x, y, w, h, arrowX: anchor - x, length: 5, lean: 0, power: 0, opacity: 1 }
    this.dir = x >= src.x ? 1 : -1
    const dir = this.dir
    const start = performance.now()
    const duration = c.duration * (c.slow ? TOOLTIP_SLOW : 1)
    const flat = c.preset === 0
    const reduced = reducedMotion()
    tip.style.visibility = 'visible'
    this.fill(content, this.tools()[i])
    this.anchor = anchor
    this.anchorTop = top

    const run = (now: number) => {
      const t = reduced ? 1 : clamp((now - start) / duration)
      const ease = 1 - (1 - t) ** 3.65
      const wave = Math.sin(Math.PI * t ** 0.74) * (1 - t) ** 0.5
      const spring = Math.sin(t * Math.PI * 2.7) * Math.sin(t * Math.PI) * c.elasticity * 0.0016
      if (shared) {
        const lag = 1 - (1 - t) ** (3.65 - c.viscosity * 0.014)
        const travel = Math.min(1, Math.abs(x - src.x) / 55)
        const extra = flat ? 0 : wave * c.stretch * 0.57 * travel
        const left = mix(src.x, x, dir > 0 ? lag : ease) - (dir > 0 ? extra : 0)
        const right = mix(src.x + src.w, x + w, dir > 0 ? ease : lag) + (dir < 0 ? extra : 0)
        const anchorEase = this.type === 1 ? 1 - (1 - t) ** 5.8 : ease
        const targetAnchor = mix(src.x + src.arrowX, anchor, anchorEase)
        const lean = this.type === 1 && !flat ? dir * wave * c.arrowStretch * 0.13 * travel : 0
        this.state = {
          x: left, y: mix(src.y, y, ease) - spring * 6, w: right - left, h: mix(src.h, h, ease),
          arrowX: targetAnchor - left,
          length: this.type === 1 ? 5 + wave * c.arrowStretch * 0.035 * travel : 5,
          lean, power: flat ? 0 : wave * travel, opacity: 1,
        }
        content.style.opacity = String(clamp((t - 0.03) / 0.54))
        content.style.filter = `blur(${(1 - ease) * 2}px)`
        content.style.transform = `translate(calc(-50% + ${(1 - ease) * dir * 6}px),-50%)`
      } else {
        const growth = flat ? 1 : mix(c.preset === 2 ? 0.66 : 0.84, 1, ease) + spring
        const width = w * growth
        const height = h * growth
        const px = x + (w - width) / 2
        const py = y + (h - height) + (flat ? 0 : (1 - ease) * (this.type === 1 ? 7 : 10))
        let length = 5
        if (this.type === 1 && !flat) {
          const available = Math.max(5, top - (py + height))
          const adhesion = 1 - clamp((t - 0.12) / 0.58)
          const amount = adhesion * adhesion * (3 - 2 * adhesion)
          length = 5 + ((available - 5) * amount * c.arrowStretch) / 70
          length += Math.sin(t * Math.PI * 3.1) * Math.sin(t * Math.PI) * c.elasticity * 0.045
          length = clamp(length, 3, available + 1)
        }
        this.state = { x: px, y: py, w: width, h: height, arrowX: anchor - px, length, lean: 0, power: flat ? 0 : wave * 0.35, opacity: clamp(t * 3.7) }
        content.style.opacity = String(clamp((t - 0.05) * 2.8))
        content.style.filter = `blur(${(1 - ease) * 2.5}px)`
        content.style.transform = `translate(-50%,-50%) scale(${growth})`
      }
      if (t >= 1) {
        this.state = dest
        content.style.opacity = '1'
        content.style.filter = 'none'
        content.style.transform = 'translate(-50%,-50%)'
      }
      this.render()
      if (t < 1) this.frame = requestAnimationFrame(run)
    }
    run(start)
  }

  hide(instant = false) {
    cancelAnimationFrame(this.frame)
    cancelAnimationFrame(this.followFrame)
    const { tip, content } = this.els
    if (!this.visible) {
      tip.style.visibility = 'hidden'
      return
    }
    this.visible = false
    this.onActive(-1)
    const c = this.cfg()
    const src = { ...this.state }
    const start = performance.now()
    const duration = c.duration * 0.65 * (c.slow ? TOOLTIP_SLOW : 1)
    const reduced = reducedMotion()
    const run = (now: number) => {
      const t = instant || reduced ? 1 : clamp((now - start) / duration)
      const ease = t * t
      const flat = c.preset === 0
      const scale = flat ? 1 : 1 - ease * 0.16
      const w = src.w * scale
      const h = src.h * scale
      const x = src.x + (src.w - w) / 2
      const y = src.y + src.h - h + (flat ? 0 : ease * 8)
      const available = Math.max(5, this.anchorTop - (y + h))
      this.state = {
        x, y, w, h, arrowX: this.anchor - x,
        // On leaving the arrow only stretches a little (at most 4px), not all the way to the trigger.
        length: this.type === 1 && !flat ? 5 + Math.min(available - 5, 4) * ((Math.sin(t * Math.PI) * c.arrowStretch) / 100) : 5,
        lean: 0, power: 0, opacity: src.opacity * (1 - t),
      }
      content.style.transform = `translate(-50%,-50%) scale(${scale})`
      this.render()
      if (t < 1) this.frame = requestAnimationFrame(run)
      else {
        tip.style.visibility = 'hidden'
        this.index = -1
        this.follow = 0
      }
    }
    run(start)
  }

  destroy() {
    cancelAnimationFrame(this.frame)
    cancelAnimationFrame(this.followFrame)
  }
}

/** One toolbar of a group: its engine and the way to mark its selected tool. */
export interface TooltipMember { engine: TooltipEngine; select: (i: number) => void }

/**
 * Coordinates the toolbars that share a page: with `sync` on, hovering one drives them all. Also
 * owns the open/close timers and the comparison sequence, so a lone toolbar uses it the same way.
 */
export class TooltipGroup {
  sync = false
  playing = false
  private onPlayingChange?: (playing: boolean) => void
  private members = new Set<TooltipMember>()
  private openTimer = 0
  private closeTimer = 0
  private timers: number[] = []

  /** Reports when the comparison sequence starts and stops. */
  watchPlaying(fn: (playing: boolean) => void) { this.onPlayingChange = fn; return () => { this.onPlayingChange = undefined; this.stop() } }

  add(m: TooltipMember) { this.members.add(m); return () => { this.members.delete(m); m.engine.destroy() } }
  private targets(src: TooltipMember) { return this.sync ? [...this.members] : [src] }

  enter(src: TooltipMember, index: number, instant = false) {
    window.clearTimeout(this.openTimer)
    window.clearTimeout(this.closeTimer)
    if (!this.sync) this.members.forEach((m) => { if (m !== src) m.engine.hide(true) })
    const group = this.targets(src)
    const show = () => group.forEach((m) => m.engine.show(index))
    if (instant || group.some((m) => m.engine.visible)) show()
    else this.openTimer = window.setTimeout(show, src.engine.cfg().delay)
  }

  leave() {
    window.clearTimeout(this.openTimer)
    window.clearTimeout(this.closeTimer)
    this.closeTimer = window.setTimeout(() => this.hideAll(), 100)
  }

  /** Touch: show now and close on its own. */
  tap(src: TooltipMember, index: number) {
    this.stop()
    this.enter(src, index, true)
    window.clearTimeout(this.closeTimer)
    this.closeTimer = window.setTimeout(() => this.hideAll(), 1900)
  }

  hideAll(instant = false) {
    window.clearTimeout(this.openTimer)
    window.clearTimeout(this.closeTimer)
    this.members.forEach((m) => m.engine.hide(instant))
  }

  select(src: TooltipMember, i: number) { this.targets(src).forEach((m) => m.select(i)) }
  magnetic(src: TooltipMember, ratio: number) { this.targets(src).forEach((m) => m.engine.magnetic(ratio)) }

  setSync(sync: boolean) { this.sync = sync; this.hideAll(true) }

  /** Stops the comparison sequence, if running. */
  stop() {
    this.timers.forEach(window.clearTimeout)
    this.timers = []
    if (this.playing) { this.playing = false; this.onPlayingChange?.(false) }
  }

  /** Runs every toolbar through the same tools, one after another, to compare the animations. */
  play() {
    if (this.playing) { this.stop(); this.hideAll(); return }
    const first = [...this.members][0]
    if (!first) return
    this.hideAll(true)
    this.playing = true
    this.onPlayingChange?.(true)
    const seq = [0, 1, 2, 3, 4, 5, 6, 3, 0]
    const c = first.engine.cfg()
    const delay = c.duration * (c.slow ? TOOLTIP_SLOW : 1) + 300
    seq.forEach((index, j) => this.timers.push(window.setTimeout(() => this.members.forEach((m) => m.engine.show(index)), j * delay)))
    this.timers.push(window.setTimeout(() => { this.hideAll(); this.stop() }, seq.length * delay))
  }
}
