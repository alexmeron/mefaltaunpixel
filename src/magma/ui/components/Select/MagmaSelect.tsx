import { Fragment, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useControllable } from '../_internal/useControllable'
import {
  COLOR_OPTIONS, SELECT_DEFAULTS, SELECT_PRESETS, type MagmaSelectOption, type MagmaSelectPreset,
} from './Select.defaults'
import { bridgePath, geometry, highlightPath, mix, tween, MAX_DEFAULTS, type Physics } from './liquidSelect'
import type { MagmaSelectProps } from './MagmaSelect.types'
import styles from './MagmaSelect.module.css'
import { useMotionProps } from '../../foundations/motionMode'
import { mergeRefs, nativeProps } from '../_internal/props'

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const toList = (v: string | string[] | undefined) => (v === undefined ? undefined : Array.isArray(v) ? v : v ? [v] : [])

/** Closes the one open select when another opens or the pointer goes elsewhere. */
let openSelect: { close: () => void } | null = null

/**
 * Magma Select: Default, Searchable, Multiple and Grouped. The highlight and the opening are liquid:
 * a physical simulation of an SVG shape, ported one to one from the reference.
 * Props left out come from SELECT_DEFAULTS, so every instance shares one tuning.
 */
export function MagmaSelect(rawProps: MagmaSelectProps) {
  const { ref: forwardedRef, ...native } = rawProps
  const {  variant = SELECT_DEFAULTS.variant, size = SELECT_DEFAULTS.size, label = 'Color', placeholder = 'Select a color',
  options = COLOR_OPTIONS, value, defaultValue, onValueChange, searchPlaceholder = 'Search colors…', emptyLabel = 'No results found',
  clearLabel = 'Clear selection', disabled = SELECT_DEFAULTS.disabled, clearable = SELECT_DEFAULTS.clearable, accent = SELECT_DEFAULTS.accent,
  preset = SELECT_DEFAULTS.preset, menuMaxHeight = 238, liquid, bridge, stretch, viscosity, elasticity, duration, className,
} = useMotionProps('select', rawProps)
  const multi = variant === 'multiple'
  const base = SELECT_PRESETS[preset as MagmaSelectPreset] ?? SELECT_PRESETS.soft
  const physics: Physics & { bridge: boolean; duration: number } = {
    preset, liquid: liquid ?? base.liquid, bridge: bridge ?? base.bridge,
    stretch: stretch ?? base.stretch, viscosity: viscosity ?? base.viscosity, elasticity: elasticity ?? base.elasticity,
    duration: duration ?? base.duration, ...MAX_DEFAULTS,
  }
  const cfg = useRef(physics)
  useLayoutEffect(() => { cfg.current = physics })

  const uid = useId().replace(/:/g, '')
  const [selected, setSelected] = useControllable<string[]>(
    toList(value), toList(defaultValue) ?? [options[0].value],
    (next) => onValueChange?.(multi ? next : next[0] ?? ''),
  )

  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false) // stays true while the closing animation runs
  const [above, setAbove] = useState(false)
  const [maxHeight, setMaxHeight] = useState(menuMaxHeight)
  const [query, setQuery] = useState('')

  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLDivElement>(null)
  const valueEl = useRef<HTMLDivElement>(null)
  const combo = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const hl = useRef<SVGSVGElement>(null)
  const hlPath = useRef<SVGPathElement>(null)
  const chevron = useRef<SVGPathElement>(null)
  const bridgeEl = useRef<SVGPathElement>(null)
  const sim = useRef({ pos: [0, 0, 0] as [number, number, number], active: '', cancel: undefined as undefined | (() => void), arrow: undefined as undefined | (() => void), link: undefined as undefined | (() => void), angle: 0, timer: 0, closing: undefined as Animation | undefined })
  const openRef = useRef(false)
  const oldValue = useRef<HTMLElement | null>(null)

  const filtered = useMemo(
    () => (variant === 'searchable' && query.trim() ? options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase())) : options),
    [options, query, variant],
  )
  const byValue = (v: string) => options.find((o) => o.value === v)
  const optId = useCallback((v: string) => `${uid}-${v}`, [uid])

  // ---- Highlight ---------------------------------------------------------------------------
  const draw = useCallback((y: number, h: number, p = 0, dir = 1) => {
    sim.current.pos = [y, h, p]
    const l = list.current
    if (l && hlPath.current) hlPath.current.setAttribute('d', highlightPath(cfg.current, l.clientWidth, y, h, p, dir))
  }, [])

  const move = useCallback((v: string, instant = false, scroll = false) => {
    const el = document.getElementById(optId(v))
    const l = list.current
    if (!el || !l || !openRef.current) return
    sim.current.active = v
    combo.current?.setAttribute('aria-activedescendant', el.id)
    const target = el.offsetTop
    const H = el.offsetHeight
    if (scroll) l.scrollTop = Math.max(target + H - l.clientHeight, Math.min(target, l.scrollTop))
    sim.current.cancel?.()
    if (instant || reducedMotion()) return draw(target, H)
    const [y, h, p] = sim.current.pos
    sim.current.cancel = tween(cfg.current.duration, (t) => draw(...geometry(cfg.current, t, y, h, target, H, p)))
  }, [draw, optId])

  /** Re-seats the highlight on the active option with no animation. */
  const jump = useCallback(() => {
    sim.current.cancel?.()
    if (hl.current && list.current) {
      hl.current.style.height = '0px'
      hl.current.style.height = `${list.current.scrollHeight}px`
    }
    move(sim.current.active, true, true)
  }, [move])

  // ---- Opening and closing -----------------------------------------------------------------
  const animateMenu = useCallback((opening: boolean, flip: boolean) => {
    const c = cfg.current
    const soft = c.preset !== 'magma'
    const reduced = reducedMotion()
    const s = sim.current
    const from = s.angle
    s.arrow?.()
    s.arrow = tween(reduced ? 0 : c.preset !== 'flat' ? 200 : 120, (t) => {
      s.angle = mix(from, +opening, 1 - (1 - t) ** 3)
      const a = 7.5 + 5 * s.angle
      chevron.current?.setAttribute('d', `M5 ${a}L10 ${20 - a}L15 ${a}`)
    })
    const path = bridgeEl.current
    s.link?.()
    path?.removeAttribute('d')
    if (c.bridge && !flip && !reduced && path) {
      s.link = tween(c.duration * (soft ? 0.55 : 0.75), (t) => {
        if (t === 1) return path.removeAttribute('d')
        const p = opening ? t : 1 - t
        path.style.opacity = String((1 - p * p) * (soft ? 0.6 : 1))
        path.setAttribute('d', bridgePath(soft, p, trigger.current?.clientWidth ?? 0))
      })
    }
    const el = menu.current
    if (!el) return
    el.getAnimations().forEach((a) => a.cancel())
    const dy = flip ? 5 : -5
    const rest = { opacity: 1, transform: 'scale(1)' }
    const frames: Keyframe[] = c.preset === 'flat'
      ? [{ opacity: +!opening }, { opacity: +opening }]
      : opening
        ? [{ opacity: 0, transform: `translateY(${dy * (soft ? 1 : 2)}px) scale(${soft ? '.99,.94' : '.96,.75'})` }, { opacity: 1, transform: `scale(1,${soft ? 1.004 : 1.018})`, offset: 0.78 }, rest]
        : [rest, { opacity: 0, transform: `translateY(${dy}px) scale(.99,.95)` }]
    const anim = el.animate(frames, {
      duration: reduced ? 0 : c.duration * (opening ? 1 : 0.65),
      easing: opening ? 'cubic-bezier(.2,.75,.22,1)' : 'cubic-bezier(.4,0,.7,.2)',
      // Closing keeps its last frame until the menu is hidden; without it the menu flashes back for a frame.
      fill: opening ? 'none' : 'forwards',
    })
    s.closing = anim
    anim.onfinish = () => { if (!openRef.current) setVisible(false) }
  }, [])

  const closeRef = useRef<() => void>(() => {})
  const close = useCallback((now = false) => {
    window.clearTimeout(sim.current.timer)
    if (!openRef.current) return
    openRef.current = false
    if (openSelect?.close === closeRef.current) openSelect = null
    sim.current.cancel?.()
    setOpen(false)
    combo.current?.removeAttribute('aria-activedescendant')
    animateMenu(false, menu.current?.dataset.above === 'true')
    if (now) setVisible(false)
  }, [animateMenu])
  useLayoutEffect(() => { closeRef.current = () => close(true) }, [close])

  const openMenu = useCallback(() => {
    if (disabled || openRef.current) return
    openSelect?.close()
    openSelect = { close: closeRef.current }
    openRef.current = true
    const rect = trigger.current!.getBoundingClientRect()
    const below = window.innerHeight - rect.bottom - 15
    const room = rect.top - 15
    const flip = below < 260 && room > below
    setAbove(flip)
    setMaxHeight(Math.max(70, Math.min(menuMaxHeight, (flip ? room : below) - (variant === 'searchable' ? 58 : 15))))
    setQuery('')
    sim.current.active = selected[0] ?? options[0]?.value ?? ''
    setVisible(true)
    setOpen(true)
    // Play the opening once the menu is in the DOM.
    requestAnimationFrame(() => {
      animateMenu(true, flip)
      const target = variant === 'searchable' ? search.current : combo.current
      target?.focus({ preventScroll: true })
    })
  }, [animateMenu, disabled, menuMaxHeight, options, selected, variant, setQuery])

  // The highlight follows the list whenever it is (re)built: opening, filtering, resizing.
  useLayoutEffect(() => {
    if (!open) return
    if (query) sim.current.active = filtered[0]?.value ?? ''
    if (list.current) list.current.scrollTop = 0
    jump()
  }, [open, query, filtered, jump, size])
  useEffect(() => {
    if (!open) return
    const onResize = () => jump()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open, jump])
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) close() }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open, close])
  useEffect(() => () => {
    const s = sim.current
    s.cancel?.(); s.arrow?.(); s.link?.(); window.clearTimeout(s.timer)
    if (openSelect?.close === closeRef.current) openSelect = null
  }, [])
  // Closing is how a select that becomes disabled leaves its open state; there is no event to hang it on.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (disabled) close(true) }, [disabled, close])

  // ---- Choosing ----------------------------------------------------------------------------
  const choose = (v: string) => {
    if (!filtered.some((o) => o.value === v)) return
    if (multi) return setSelected(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v])
    const changed = selected[0] !== v
    if (changed && cfg.current.preset !== 'flat' && !reducedMotion()) {
      const prev = valueEl.current?.firstElementChild
      oldValue.current = prev ? (prev.cloneNode(true) as HTMLElement) : null
    }
    setSelected([v])
    window.clearTimeout(sim.current.timer)
    sim.current.timer = window.setTimeout(() => { close(); combo.current?.focus({ preventScroll: true }) }, (cfg.current.preset !== 'flat' ? 135 : 60) * (reducedMotion() ? 0 : 1))
  }

  // Value transition: the old value rises and blurs out while the new one settles in.
  useLayoutEffect(() => {
    const host = valueEl.current
    const old = oldValue.current
    oldValue.current = null
    if (!host || !old || !host.firstElementChild) return
    host.style.position = 'relative'
    old.style.position = 'absolute'
    old.style.pointerEvents = 'none'
    host.appendChild(old)
    old.animate([{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-5px)', filter: 'blur(2px)' }], { duration: 140, easing: 'ease-out', fill: 'forwards' }).onfinish = () => old.remove()
    host.firstElementChild.animate(
      [{ opacity: 0, transform: 'translateY(6px)', filter: 'blur(2px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }],
      { delay: 30, fill: 'backwards', duration: 200, easing: 'ease-out' },
    )
  }, [selected])

  const clear = () => { setSelected([]); combo.current?.focus() }

  // ---- Keyboard ----------------------------------------------------------------------------
  const onKey = (e: KeyboardEvent) => {
    const k = e.key
    if (k === 'Tab' || k === 'Escape') {
      close()
      if (k === 'Escape') combo.current?.focus()
      return
    }
    if (k === 'Backspace' && multi && !openRef.current && selected.length) return setSelected(selected.slice(0, -1))
    if (!['Enter', ' ', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(k) || (k === ' ' && e.target === search.current)) return
    e.preventDefault()
    if (!openRef.current) return openMenu()
    if (k === 'Enter' || k === ' ') return choose(sim.current.active)
    const items = filtered.map((o) => o.value)
    const n = items.length
    if (n) move(items[k === 'Home' ? 0 : k === 'End' ? n - 1 : (items.indexOf(sim.current.active) + (k === 'ArrowDown' ? 1 : -1) + n) % n], false, true)
  }

  // ---- Render ------------------------------------------------------------------------------
  const valueText = selected.map((v) => byValue(v)?.label).filter(Boolean).join(', ')
  const dot = (o: MagmaSelectOption) => <><i className={styles.dot} style={{ ['--c' as string]: o.color ?? 'currentColor' }} />{o.label}</>
  const grouped = variant === 'grouped'
  const showClear = !multi && !disabled && clearable && selected.length > 0
  const listId = `${uid}-list`
  const heading = (i: number) => grouped && filtered[i].group && filtered[i].group !== filtered[i - 1]?.group

  return (
    <div {...nativeProps(native)} ref={mergeRefs(root, forwardedRef)} className={[styles.field, styles[size], accent && styles.accent, className].filter(Boolean).join(' ')} data-accent={accent || undefined}>
      <div className={styles.caption}>{label}</div>
      <div
        ref={trigger}
        className={[styles.trigger, open && styles.open].filter(Boolean).join(' ')}
        data-disabled={disabled || undefined}
        onClick={(e) => { if ((e.target as HTMLElement).closest('[data-stop]')) return; if (openRef.current) close(); else openMenu() }}
      >
        <div ref={valueEl} className={styles.value} data-empty={!selected.length || undefined}>
          {selected.length === 0 ? placeholder : selected.map((v) => {
            const o = byValue(v)
            if (!o) return null
            return multi ? (
              <span key={v} className={styles.chip}>
                {dot(o)}
                <button type="button" data-stop disabled={disabled} aria-label={`Remove ${o.label}`} onClick={(e) => { e.stopPropagation(); setSelected(selected.filter((x) => x !== v)) }}>×</button>
              </span>
            ) : <span key={v} className={styles.single}>{dot(o)}</span>
          })}
        </div>
        {showClear && <button type="button" data-stop className={styles.clear} aria-label={clearLabel} onClick={clear}>×</button>}
        <button
          ref={combo}
          type="button"
          role="combobox"
          className={styles.combo}
          disabled={disabled}
          aria-label={`${label} ${valueText}`.trim()}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          onKeyDown={onKey}
        >
          <svg viewBox="0 0 20 20" aria-hidden><path ref={chevron} d="M5 7.5L10 12.5L15 7.5" /></svg>
        </button>
      </div>
      <svg className={styles.bridge} aria-hidden><path ref={bridgeEl} /></svg>

      <div ref={menu} className={styles.menu} data-above={above} hidden={!visible}>
        {variant === 'searchable' && (
          <input
            ref={search} className={styles.search} placeholder={searchPlaceholder} aria-label={searchPlaceholder}
            value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={onKey}
          />
        )}
        <div ref={list} id={listId} role="listbox" aria-label={label} aria-multiselectable={multi} className={styles.list} style={{ maxHeight }}>
          <svg ref={hl} className={styles.highlight} aria-hidden><path ref={hlPath} /></svg>
          {filtered.map((o, i) => (
            <Fragment key={o.value}>
              {heading(i) && <div className={styles.group}>{o.group}</div>}
              <div
                id={optId(o.value)} role="option" className={styles.opt} aria-selected={selected.includes(o.value)}
                onPointerEnter={(e) => { if (e.pointerType !== 'touch') move(o.value) }}
                onPointerDown={(e) => { if (e.pointerType === 'mouse') e.preventDefault() }}
                onClick={() => choose(o.value)}
              >
                {dot(o)}
                <svg viewBox="0 0 20 20" aria-hidden><path d="M4 10.5L8.3 14.5L16 5.8" /></svg>
              </div>
            </Fragment>
          ))}
          {!filtered.length && <p className={styles.empty}>{emptyLabel}</p>}
        </div>
      </div>
    </div>
  )
}
