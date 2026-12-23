import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useControllable } from '../_internal/useControllable'
import { Button } from '../Button'
import { createSelection, rollDigits } from './engine'
import { PAGINATION_DEFAULTS as D } from './Pagination.defaults'
import type { MagmaPaginationProps } from './MagmaPagination.types'
import styles from './MagmaPagination.module.css'
import { useMotionProps } from '../../foundations/motionMode'
import { nativeProps } from '../_internal/props'
import { useEvent } from '../_internal/useEvent'

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n))

/** The window of pages around the current one. `start` is where the middle run begins; it only moves when the page leaves it. */
function windowStart(page: number, total: number, start: number) {
  if (total <= 7 || page <= 1 || page >= total) return start
  let s = start
  if (page < s) s = Math.max(2, page - 2)
  if (page > (s === 2 ? 5 : s + 2)) s = Math.min(total - 3, page)
  return s
}
function pagesFor(total: number, start: number): (number | 'l' | 'r')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  if (start <= 2) return [1, 2, 3, 4, 5, 'r', total]
  if (start >= total - 4) return [1, 'l', total - 4, total - 3, total - 2, total - 1, total]
  return [1, 'l', start, start + 1, start + 2, 'r', total]
}

/**
 * Magma Pagination, two variants. Complete: every page as a button and one shared SVG selection that travels between them
 * (it stretches in liquid motion and only glides in standard motion). Compact: a counter
 * whose digits roll independently. The motion is the reference's and lives in engine.ts, not in CSS transitions.
 */
export function MagmaPagination(rawProps: MagmaPaginationProps) {
  const { ref: forwardedRef, ...native } = rawProps
  const {  labels, variant = D.variant, total: totalProp = D.total, page, defaultPage = D.page, onPageChange,
  duration, stretch = D.stretch, viscosity = D.viscosity, elasticity = D.elasticity, summary, className,
} = useMotionProps('pagination', rawProps)
  const total = Math.max(1, Math.floor(totalProp))
  const [value, setValue] = useControllable<number>(page, defaultPage, onPageChange)
  const current = clamp(value, 1, total)
  const ms = duration ?? D.duration[variant]

  const [start, setStart] = useState(2)
  const nextStart = windowStart(current, total, start)
  if (nextStart !== start) setStart(nextStart)
  const values = pagesFor(total, nextStart)
  const key = values.join(',')

  const track = useRef<HTMLDivElement>(null), path = useRef<SVGPathElement>(null), number = useRef<HTMLDivElement>(null)
  const selection = useRef<ReturnType<typeof createSelection> | null>(null)
  const params = useRef({ duration: ms, stretch, viscosity, elasticity })
  const first = useRef(true), previous = useRef(values), shown = useRef(current)

  useLayoutEffect(() => { params.current = { duration: ms, stretch, viscosity, elasticity } })

  const place = useCallback((instant: boolean) => {
    const active = track.current?.querySelector<HTMLElement>('[aria-current]')
    if (active) selection.current?.move(active.offsetLeft, active.offsetWidth, instant)
  }, [])

  // Liquid: the selection, and the pages that appear when the window moves.
  useLayoutEffect(() => {
    if (variant !== 'complete' || !path.current) return
    selection.current = createSelection(path.current, () => params.current)
    first.current = true
    return () => { selection.current?.cancel(); selection.current = null }
  }, [variant])
  // Runs when the page or the window of pages changes, and reads the latest `values`.
  const onWindowChange = useEvent((track: HTMLDivElement) => {
    if (!first.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const slots = [...track.children].slice(1) as HTMLElement[]
      slots.forEach((el, i) => {
        if (el.tagName === 'BUTTON' && previous.current[i] !== values[i]) el.animate([{ opacity: 0.25, transform: 'translateY(3px)' }, { opacity: 1, transform: 'none' }], { duration: 180 })
      })
    }
    previous.current = values
    place(first.current)
    first.current = false
  })
  useLayoutEffect(() => {
    if (variant !== 'complete' || !track.current) return
    onWindowChange(track.current)
  }, [variant, current, key, onWindowChange])
  useLayoutEffect(() => {
    const el = track.current
    if (variant !== 'complete' || !el) return
    const ro = new ResizeObserver(() => place(true))
    ro.observe(el)
    return () => ro.disconnect()
  }, [variant, place])

  // Compact: only the digits that change roll. A new duration alone must not re-roll them.
  const rollTo = useEvent((el: HTMLDivElement) => {
    const old = shown.current
    shown.current = current
    rollDigits(el, String(current).padStart(Math.max(2, String(total).length), '0'), current >= old ? 1 : -1, styles.digit!, ms / D.duration.compact)
  })
  useLayoutEffect(() => {
    if (variant !== 'compact' || !number.current) return
    rollTo(number.current)
  }, [variant, current, total, rollTo])

  // Reaching either end disables Previous or Next while it holds the focus, and the browser drops the focus on the page.
  // After a change made from inside the control, the focus goes to the selected page (complete) or the button still enabled (compact).
  const stage = useRef<HTMLDivElement>(null), fromInside = useRef(false)
  useLayoutEffect(() => {
    const root = stage.current
    if (!fromInside.current || !root) return
    fromInside.current = false
    // Only when the focus was dropped on the page: never take it from somewhere else.
    // (A button that has just been disabled still reports as focused until the browser's next focus fix-up.)
    const held = document.activeElement as HTMLButtonElement | null
    if (held && held !== document.body && !held.disabled) return
    const target = root.querySelector<HTMLElement>('[aria-current]') ?? root.querySelector<HTMLElement>('button:not(:disabled)')
    target?.focus({ preventScroll: true })
  }, [current])

  const set = (n: number) => { const next = clamp(n, 1, total); if (next !== current) { fromInside.current = true; setValue(next) } }
  const onKeyDown = (e: KeyboardEvent) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    set(e.key === 'Home' ? 1 : e.key === 'End' ? total : current + (e.key === 'ArrowRight' ? 1 : -1))
  }

  return (
    <div {...nativeProps(native)} ref={forwardedRef} className={[styles.root, className].filter(Boolean).join(' ')}>
      <div ref={stage} className={styles.stage} role="group" aria-label={labels.group} onKeyDown={onKeyDown}>
        <Button variant="ghost" iconOnly aria-label={labels.previous} disabled={current === 1} onClick={() => set(current - 1)}><ChevronLeft aria-hidden /></Button>
        {variant === 'complete' ? (
          <div ref={track} className={styles.track}>
            <svg className={styles.liquid} aria-hidden><path ref={path} /></svg>
            {values.map((v, i) => typeof v === 'number'
              ? <button key={i} type="button" className={styles.page} aria-label={labels.page(v)} aria-current={v === current ? 'page' : undefined} onClick={() => set(v)}>{v}</button>
              : <span key={i} className={styles.ellipsis}>…</span>)}
          </div>
        ) : (
          <div className={styles.counter}><div ref={number} className={styles.number} /><span> / {total}</span></div>
        )}
        <Button variant="ghost" iconOnly aria-label={labels.next} disabled={current === total} onClick={() => set(current + 1)}><ChevronRight aria-hidden /></Button>
      </div>
      {summary && <div className={styles.meta} aria-live="polite">{summary(current, total)}</div>}
    </div>
  )
}
