import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useControllable } from '../_internal/useControllable'
import { ICONS, activate, defaults as ICON_PHYSICS, draw, makeState, standardPhysics, update, type IconState } from '../AnimatedIcons/engine'
import { Button } from '../Button'
import { geometry, highlightPath, tween, type Physics } from '../Select/liquidSelect'
import { COMMAND_PALETTE_DEFAULTS as D, type MagmaCommand } from './CommandPalette.defaults'
import type { MagmaCommandPaletteProps } from './MagmaCommandPalette.types'
import styles from './MagmaCommandPalette.module.css'
import { useMotionMode, useMotionProps } from '../../foundations/motionMode'
import { nativeProps } from '../_internal/props'
import { useEvent } from '../_internal/useEvent'

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const svgProps = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.65, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const
const iconConfig = (id: MagmaCommand['icon']) => ICONS.find((c) => c[0] === id)!

/**
 * Magma Command Palette: search, filter and run commands. The selection is ONE shared SVG shape driven by the
 * Select's liquid highlight engine, and every icon is a Magma Animated Icon. Standard motion swaps the liquid shape for a
 * plain rounded bar that slides between rows, with no curvature.
 */
export function MagmaCommandPalette(rawProps: MagmaCommandPaletteProps) {
  const { ref: forwardedRef, ...native } = rawProps
  const {  commands, labels, duration = D.duration, stretch = D.stretch, viscosity = D.viscosity, elasticity = D.elasticity,
  open, defaultOpen = true, onOpenChange, shortcut = false, onExecute, compact = false, className,
} = useMotionProps('commandPalette', rawProps)
  const standard = useMotionMode(rawProps.motion) === 'standard'
  const iconPhysics = standard ? standardPhysics : ICON_PHYSICS
  const uid = useId().replace(/:/g, '')
  const [isOpen, setOpen] = useControllable<boolean>(open, defaultOpen, onOpenChange)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const input = useRef<HTMLInputElement>(null), openBtn = useRef<HTMLButtonElement>(null)
  const results = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null), hl = useRef<HTMLDivElement>(null), hlSvg = useRef<SVGSVGElement>(null), hlPath = useRef<SVGPathElement>(null)
  const rows = useRef<(HTMLButtonElement | null)[]>([]), icons = useRef<(SVGSVGElement | null)[]>([])
  const searchIcon = useRef<SVGSVGElement>(null)
  const states = useRef<Map<string, IconState>>(new Map())
  const sim = useRef({ pos: [0, 40, 0] as [number, number, number], cancel: undefined as undefined | (() => void), active: 0, frame: 0, last: 0, closing: false })
  const cfg = useRef({ physics: { preset: 'soft', liquid: true, stretch, viscosity, elasticity, maxStretch: D.maxStretch, maxLateral: D.maxLateral } as Physics, duration })

  useEffect(() => { cfg.current = { physics: { ...cfg.current.physics, stretch, viscosity, elasticity }, duration } }, [stretch, viscosity, elasticity, duration])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return commands.filter((c) => c.label.toLowerCase().includes(q))
  }, [commands, query])

  // ---- Icons: the engine of Animated Icons, one frame loop that stops when everything rests ------------------
  const nextFrame = useRef<FrameRequestCallback>(() => {})
  const tick = useCallback((now: number) => {
    const s = sim.current
    const dt = Math.min(0.032, (now - s.last) / 1000 || 0.016)
    s.last = now
    let moving = false
    states.current.forEach((st) => { if (update(st, dt)) moving = true })
    s.frame = moving ? requestAnimationFrame(nextFrame.current) : 0
  }, [])
  useLayoutEffect(() => { nextFrame.current = tick }, [tick])
  const kick = useCallback(() => { const s = sim.current; if (!s.frame) { s.last = performance.now(); s.frame = requestAnimationFrame(tick) } }, [tick])
  const play = useCallback((st: IconState | undefined) => { if (!st) return; activate(st, reducedMotion()); kick() }, [kick])

  // ---- Shared selection --------------------------------------------------------------------------------------
  const paint = useCallback((y: number, h: number, p = 0, dir = 1, still = false) => {
    sim.current.pos = [y, h, p]
    const b = bar.current
    if (standard && b) {
      b.style.transition = still ? 'none' : ''
      b.style.transform = `translateY(${y}px)`
      b.style.height = `${h}px`
      return
    }
    if (hl.current && hlPath.current) hlPath.current.setAttribute('d', highlightPath(cfg.current.physics, hl.current.clientWidth, y, h, p, dir))
  }, [standard])
  const select = useCallback((index: number, instant = false) => {
    const list = rows.current.filter(Boolean) as HTMLButtonElement[]
    const box = results.current, shape = hl.current
    if (!list.length || !box || !shape) return
    const i = (index + list.length) % list.length
    sim.current.active = i
    setActive(i)
    const el = list[i]!
    const target = el.offsetTop, H = el.offsetHeight
    sim.current.cancel?.()
    shape.style.height = `${box.scrollHeight}px`
    hlSvg.current?.setAttribute('viewBox', `0 0 ${shape.clientWidth} ${box.scrollHeight}`)
    if (instant || reducedMotion()) return paint(target, H, 0, 1, true)
    // Standard: the bar glides by CSS transition; there is no shape to tween.
    if (standard) return paint(target, H)
    const [y, h, p] = sim.current.pos
    sim.current.cancel = tween(cfg.current.duration, (t) => paint(...geometry(cfg.current.physics, t, y, h, target, H, p)))
  }, [paint, standard])

  // A new list of rows: fresh icons, selection back on the first row, rows rising in.
  const listKey = filtered.map((c) => c.id).join('|')
  const reseed = useEvent(() => {
    states.current.forEach((_, k) => { if (k !== 'search') states.current.delete(k) })
    filtered.forEach((c, i) => {
      const svg = icons.current[i]
      if (!svg) return
      const st = makeState(iconConfig(c.icon), svg, iconPhysics)
      states.current.set(c.id, st)
      draw(st)
    })
    rows.current.length = filtered.length
    if (filtered.length) select(0, true)
    if (!reducedMotion()) rows.current.forEach((b, i) => b?.animate([{ opacity: 0, transform: 'translateY(3px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 160, delay: i * 9, fill: 'backwards' }))
  })
  useLayoutEffect(() => {
    if (isOpen) reseed()
  }, [listKey, isOpen, reseed])

  useLayoutEffect(() => {
    if (!isOpen || !searchIcon.current) return
    const all = states.current
    const st = makeState(iconConfig('search'), searchIcon.current, iconPhysics)
    all.set('search', st)
    draw(st)
    return () => { all.delete('search') }
  }, [isOpen, iconPhysics])

  useEffect(() => () => { const s = sim.current; s.cancel?.(); cancelAnimationFrame(s.frame); s.frame = 0 }, [])

  // The highlight follows the width of the card.
  useEffect(() => {
    const box = results.current
    if (!isOpen || !box) return
    const ro = new ResizeObserver(() => { const r = rows.current[sim.current.active]; if (r) select(sim.current.active, true) })
    ro.observe(box)
    return () => ro.disconnect()
  }, [isOpen, select])

  // ---- Open / close -------------------------------------------------------------------------------------------
  const wasOpen = useRef(isOpen)
  useEffect(() => {
    if (isOpen && !wasOpen.current) input.current?.focus({ preventScroll: true })
    if (!isOpen && wasOpen.current && sim.current.closing) openBtn.current?.focus({ preventScroll: true })
    sim.current.closing = false
    wasOpen.current = isOpen
  }, [isOpen])
  useEffect(() => {
    if (!shortcut) return
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(!isOpen) }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [shortcut, isOpen, setOpen])

  const execute = (c: MagmaCommand) => {
    play(states.current.get(c.id))
    if (c.icon === 'copy' && typeof navigator !== 'undefined') navigator.clipboard?.writeText(window.location.href).catch(() => {})
    onExecute?.(c)
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); sim.current.closing = true; setOpen(false); return }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); select(sim.current.active + (e.key === 'ArrowDown' ? 1 : -1)); return }
    if (e.key === 'Enter' && e.target === input.current && filtered[sim.current.active]) { e.preventDefault(); execute(filtered[sim.current.active]!) }
  }

  const cls = [styles.root, className].filter(Boolean).join(' ')
  if (!isOpen) {
    return (
      <div {...nativeProps(native)} ref={forwardedRef} className={cls}>
        <Button ref={openBtn} variant="outline" onClick={() => setOpen(true)}>{labels.open}{shortcut ? ' · ⌘ K' : ''}</Button>
      </div>
    )
  }

  return (
    <div {...nativeProps(native)} ref={forwardedRef} className={cls}>
      <div className={styles.palette} data-compact={compact || undefined} onKeyDown={onKeyDown}>
        <div className={styles.search}>
          <span className={styles.icon} onClick={() => { input.current?.focus(); play(states.current.get('search')) }}><svg ref={searchIcon} {...svgProps} /></span>
          <input
            ref={input} className={styles.input} value={query} placeholder={labels.placeholder} autoComplete="off" aria-label={labels.placeholder}
            role="combobox" aria-expanded="true" aria-controls={`${uid}-list`} aria-activedescendant={filtered[active] ? `${uid}-${filtered[active]!.id}` : undefined}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => play(states.current.get('search'))}
            onInput={() => { const s = states.current.get('search'); if (s && !s.running) play(s) }}
          />
          <kbd>Esc</kbd>
        </div>
        <div ref={results} className={styles.results} id={`${uid}-list`} role="listbox" aria-label={labels.placeholder}>
          <div ref={hl} className={styles.highlight} hidden={!filtered.length} aria-hidden="true">
            {standard
              ? <div ref={bar} className={styles.bar} />
              : <svg ref={hlSvg} preserveAspectRatio="none"><path ref={hlPath} /></svg>}
          </div>
          {filtered.map((c, i) => {
            const heading = c.group !== (i > 0 ? filtered[i - 1]!.group : '') ? c.group : null
            return (
              <div key={c.id} className={styles.item} role="group" aria-label={c.group || undefined}>
                {heading && <h3 className={styles.heading} aria-hidden="true">{heading}</h3>}
                <button
                  ref={(el) => { rows.current[i] = el }} id={`${uid}-${c.id}`} type="button" role="option" className={styles.cmd} aria-selected={i === active} tabIndex={-1}
                  onPointerEnter={() => { select(i); if (c.icon === 'search') play(states.current.get(c.id)) }}
                  onClick={() => execute(c)}
                >
                  <span className={styles.icon}><svg ref={(el) => { icons.current[i] = el }} {...svgProps} /></span>
                  <span className={styles.label}>{c.label}</span>
                </button>
              </div>
            )
          })}
          {!filtered.length && <p className={styles.empty}>{labels.empty}</p>}
        </div>
        <footer className={styles.footer}><span>↑ ↓ {labels.navigate}</span><span>↵ {labels.select}</span><span>Esc {labels.close}</span></footer>
      </div>
    </div>
  )
}
