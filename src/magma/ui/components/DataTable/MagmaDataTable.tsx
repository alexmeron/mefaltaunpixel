import { GripVertical } from 'lucide-react'
import { animate } from 'motion/react'
import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Button } from '../Button'
import { Checkbox } from '../Checkbox'
import { MagmaTooltip, TooltipGroup, useTooltipLayer, type MagmaTooltipTool } from '../Tooltip'
import { DATA_TABLE_DEFAULTS } from './DataTable.defaults'
import { LiquidSurface } from './liquidSurface'
import type { DataTableLabels, MagmaDataTableProps } from './MagmaDataTable.types'
import styles from './MagmaDataTable.module.css'
import { useMotionMode, useMotionProps } from '../../foundations/motionMode'
import { nativeProps } from '../_internal/props'

const LABELS: DataTableLabels = {
  selectRow: 'Select row', reorderRow: 'Reorder row', selected: '{n} selected', clearSelection: 'Clear selection',
  bulkActions: 'Bulk actions', reordered: 'Row reordered', empty: 'No results found',
}
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const rowId = (el: HTMLElement) => +(el.dataset.id ?? 0)
/** How far a sliding row currently is from its layout position: where its animation has got to. */
const offsetNow = (el: HTMLElement) => { const t = getComputedStyle(el).transform; return t && t !== 'none' ? new DOMMatrix(t).m42 : 0 }

interface Drag { pointer: number; startY: number; grab: number; id: number; active: boolean; y: number }

/**
 * Magma Data Table: a liquid selection, drag to reorder and a bulk bar. Checkboxes, the grip, the avatar tooltips and the
 * bulk bar are the Magma Checkbox, Button and Tooltip. Physical state (springs, slides) lives outside React, so renders
 * never reset it.
 */
export function MagmaDataTable<T extends { id: number }>(rawProps: MagmaDataTableProps<T>) {
  const { ref: forwardedRef, ...native } = rawProps
  const props = useMotionProps('dataTable', rawProps)
  const standard = useMotionMode(rawProps.motion) === 'standard'
  const { label, rows, columns, bulkActions = [], defaultSelected, onReorder, bulkPlacement = 'below', className } = props
  const L = { ...LABELS, ...props.labels }
  const cfg = {
    liquid: props.liquidSelection ?? DATA_TABLE_DEFAULTS.liquidSelection, bulk: props.bulkMotion ?? DATA_TABLE_DEFAULTS.bulkMotion,
    reorder: props.dragReorder ?? DATA_TABLE_DEFAULTS.dragReorder, tension: props.tension ?? DATA_TABLE_DEFAULTS.tension,
    viscosity: props.viscosity ?? DATA_TABLE_DEFAULTS.viscosity,
  }

  const [picks, setSelected] = useState<ReadonlySet<number>>(() => new Set(defaultSelected))
  const [dragOrder, setDragOrder] = useState<number[] | null>(null)
  const [announce, setAnnounce] = useState('')
  // A drop must always render, even if the order did not change, so its animation never waits for another render.
  const [, rerender] = useReducer((n: number) => n + 1, 0)
  const group = useMemo(() => new TooltipGroup(), [])
  const { layer, bind } = useTooltipLayer(group)

  // A removed row can no longer be selected: the selection is what is left of the picks among the rows.
  const selected = useMemo<ReadonlySet<number>>(() => new Set(rows.filter((r) => picks.has(r.id)).map((r) => r.id)), [rows, picks])
  const list = useMemo(() => {
    if (!dragOrder) return rows
    const byId = new Map(rows.map((r) => [r.id, r]))
    const ordered = dragOrder.map((id) => byId.get(id)).filter((r): r is T => !!r)
    const placed = new Set(dragOrder)
    return [...ordered, ...rows.filter((r) => !placed.has(r.id))]
  }, [rows, dragOrder])
  // A dropped order stays until the owner sends new rows, so a table whose owner ignores onReorder still keeps the drop.
  const motion = useRef({ drag: null as Drag | null, tops: new Map<number, number>(), drop: null as { id: number; from: number } | null, focus: null as number | null })
  // New rows from the owner end a dropped order. Deriving this in render would need to read the drag ref there, so it stays an effect.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (!motion.current.drag) setDragOrder(null) }, [rows])

  const body = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const surface = useRef<LiquidSurface | null>(null)
  const live = useRef({ cfg, selected, list, onReorder, dragging: false })
  const dataRows = () => Array.from(body.current?.querySelectorAll<HTMLElement>('[data-row]') ?? [])

  // The surface lives as long as the table; its springs are never recreated by a render.
  useEffect(() => {
    const el = body.current
    const canvas = svg.current
    if (!el || !canvas) return
    const s = new LiquidSurface(el, canvas, () => ({ ...live.current.cfg, selected: live.current.selected, dragging: live.current.dragging }))
    surface.current = s
    const ro = new ResizeObserver(() => s.wake())
    ro.observe(el)
    s.wake()
    return () => { ro.disconnect(); s.destroy(); surface.current = null }
  }, [])

  useLayoutEffect(() => {
    live.current = { cfg, selected, list, onReorder, dragging: !!motion.current.drag?.active }
    surface.current?.wake()
  })

  // A removed row's spring goes with it.
  useEffect(() => {
    surface.current?.prune(new Set(rows.map((r) => r.id)))
    group.hideAll(true)
  }, [rows, group])
  useEffect(() => () => group.hideAll(true), [group])

  // Puts the dragged row under the pointer.
  const follow = useCallback(() => {
    const d = motion.current.drag
    const el = d?.active ? dataRows().find((r) => rowId(r) === d.id) : undefined
    if (!d || !el) return
    el.style.transform = 'none'
    el.style.transform = `translateY(${d.y - d.grab - el.getBoundingClientRect().top}px)`
  }, [])

  // Rows slide to their new place. A slide that is interrupted continues from where the row is on screen, so it never jumps.
  useLayoutEffect(() => {
    const m = motion.current
    const next = new Map<number, number>()
    const dragged = m.drag?.active ? m.drag.id : null
    for (const el of dataRows()) {
      const id = rowId(el)
      const top = el.offsetTop
      next.set(id, top)
      const from = m.tops.get(id)
      if (id !== dragged && !reduced() && from !== undefined && Math.abs(from - top) > 1) {
        const now = offsetNow(el)
        el.getAnimations().forEach((a) => a.cancel())
        animate(el, { transform: [`translateY(${from + now - top}px)`, 'none'] }, { duration: m.drag ? 0.26 : 0.42, ease: [0.2, 0.8, 0.2, 1] })
      }
      if (m.drop?.id === id) {
        if (!reduced()) animate(el, { transform: [`translateY(${m.drop.from - el.getBoundingClientRect().top}px)`, 'none'] }, { duration: 0.35, ease: [0.2, 0.85, 0.3, 1] })
        m.drop = null
      }
    }
    m.tops = next
    follow()
    if (m.focus !== null) { dataRows().find((r) => rowId(r) === m.focus)?.querySelector<HTMLElement>('[data-grip]')?.focus(); m.focus = null }
    surface.current?.wake()
  })

  // ---- Drag to reorder ----
  const gripDown = (e: PointerEvent<HTMLButtonElement>, id: number) => {
    const m = motion.current
    const row = e.currentTarget.closest<HTMLElement>('[data-row]')
    if (e.button !== 0 || m.drag || !live.current.cfg.reorder || !row || !body.current) return
    e.preventDefault()
    m.drag = { pointer: e.pointerId, startY: e.clientY, grab: e.clientY - row.getBoundingClientRect().top, id, active: false, y: e.clientY }
    try { body.current.setPointerCapture(e.pointerId) } catch { /* no live pointer (scripted gesture) */ }
  }
  const dragMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = motion.current.drag
    if (d?.pointer !== e.pointerId || !body.current) return
    d.y = e.clientY
    if (!d.active) {
      if (Math.abs(e.clientY - d.startY) < 4) return
      d.active = true
      live.current.dragging = true
      group.hideAll(true)
    }
    const all = dataRows()
    const el = all.find((r) => rowId(r) === d.id)
    if (!el) return
    el.setAttribute('data-dragging', '')
    const from = all.indexOf(el)
    const center = e.clientY - body.current.getBoundingClientRect().top - d.grab + el.offsetHeight / 2
    let to = from
    all.forEach((r, i) => {
      const mid = r.offsetTop + r.offsetHeight / 2
      if (i < from && center < mid && to === from) to = i
      if (i > from && center > mid) to = i
    })
    if (to !== from) {
      const ids = all.map(rowId)
      ids.splice(from, 1)
      ids.splice(to, 0, d.id)
      setDragOrder(ids)
    } else follow()
    surface.current?.wake()
  }
  const finish = useCallback((cancel: boolean) => {
    const m = motion.current
    const d = m.drag
    if (!d) return
    m.drag = null
    live.current.dragging = false
    if (body.current?.hasPointerCapture(d.pointer)) body.current.releasePointerCapture(d.pointer)
    const el = dataRows().find((r) => rowId(r) === d.id)
    if (el && d.active) {
      m.drop = { id: d.id, from: el.getBoundingClientRect().top }
      el.style.transform = 'none'
      el.removeAttribute('data-dragging')
    }
    const order = live.current.list.map((r) => r.id)
    setDragOrder(d.active && !cancel ? order : null)
    rerender()
    if (d.active && !cancel) { live.current.onReorder?.(order); setAnnounce(L.reordered) }
  }, [L.reordered])
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') finish(true) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [finish])
  const gripKey = (e: KeyboardEvent<HTMLButtonElement>, id: number) => {
    if (!e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') || !live.current.cfg.reorder) return
    e.preventDefault()
    const ids = live.current.list.map((r) => r.id)
    const i = ids.indexOf(id)
    const j = clamp(i + (e.key === 'ArrowUp' ? -1 : 1), 0, ids.length - 1)
    if (i === j) return
    ids.splice(i, 1)
    ids.splice(j, 0, id)
    motion.current.focus = id
    live.current.onReorder?.(ids)
    setAnnounce(L.reordered)
  }

  // ---- Selection and bulk bar ----
  const toggle = (id: number, on: boolean) => setSelected(() => { const n = new Set(selected); if (on) n.add(id); else n.delete(id); return n })
  const clear = () => setSelected(new Set())
  const picked = list.filter((r) => selected.has(r.id))
  const count = picked.length
  // The bar keeps its last count while it animates out, instead of flashing "0 selected".
  const [shown, setShown] = useState(count)
  if (count && count !== shown) setShown(count)
  useEffect(() => { if (!count) group.hideAll(true) }, [count, group])
  const tools: MagmaTooltipTool[] = [...bulkActions.map((a) => ({ icon: a.icon, label: a.label })), { icon: 'close', label: L.clearSelection }]
  const animated = cfg.bulk && !reduced()

  return (
    <div {...nativeProps(native, ['onKeyDown'])} ref={forwardedRef} className={className ? `${styles.root} ${className}` : styles.root} onKeyDown={(e) => { native.onKeyDown?.(e); if (e.key === 'Escape' && !motion.current.drag && selected.size) clear() }}>
      <div className={styles.panel}>
        <div className={styles.scroll}>
          <div className={styles.table} role="table" aria-label={label} style={{ ['--cols' as string]: `20px 24px ${columns.map((c) => c.track).join(' ')}` }}>
            <div className={styles.srOnly} role="row">
              <span role="columnheader">{L.reorderRow}</span>
              <span role="columnheader">{L.selectRow}</span>
              {columns.map((c) => <span key={c.id} role="columnheader">{c.header}</span>)}
            </div>
            <div
              ref={body} className={styles.body} role="rowgroup" onPointerMove={dragMove}
              onPointerUp={(e) => { if (motion.current.drag?.pointer === e.pointerId) finish(false) }}
              onPointerCancel={(e) => { if (motion.current.drag?.pointer === e.pointerId) finish(true) }}
              onLostPointerCapture={(e) => { if (motion.current.drag?.pointer === e.pointerId) finish(true) }}
            >
              <svg ref={svg} className={styles.surface} aria-hidden />
              {list.map((row, i) => (
                <div
                  key={row.id} className={styles.row} role="row" data-row data-id={row.id}
                  data-selected={selected.has(row.id) ? '' : undefined} data-flat={!cfg.liquid ? '' : undefined}
                  data-no-divider={selected.has(row.id) || (list[i + 1] && selected.has(list[i + 1].id)) ? '' : undefined}
                >
                  <div className={styles.gripCell} role="cell">
                    <Button
                      iconOnly variant="ghost" size="sm" className={styles.grip} data-grip aria-label={L.reorderRow} disabled={!cfg.reorder}
                      onPointerDown={(e) => gripDown(e, row.id)} onKeyDown={(e) => gripKey(e, row.id)}
                    ><GripVertical aria-hidden /></Button>
                  </div>
                  <div className={styles.check} role="cell">
                    <Checkbox size="sm" aria-label={L.selectRow} checked={selected.has(row.id)} onCheckedChange={(on) => toggle(row.id, on)} />
                  </div>
                  {columns.map((c) => <div key={c.id} className={styles.cell} data-align={c.align} role="cell">{c.render(row, bind)}</div>)}
                </div>
              ))}
              {!list.length && <div className={styles.empty}>{L.empty}</div>}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.bulkzone} data-placement={bulkPlacement}>
        <div className={styles.bulk} data-visible={count ? '' : undefined} data-motion={animated ? '' : undefined} inert={count ? undefined : true}>
          <MagmaTooltip
            className={styles.bulkTip} aria-label={L.bulkActions} size="sm" group={group} variant="liquid" preset={standard ? 'flat' : 'soft'}
            tools={tools} dividers={[tools.length - 1]} leading={L.selected.replace('{n}', String(shown))}
            onToolSelect={(i) => { if (i < bulkActions.length) bulkActions[i].onSelect(picked); clear() }}
          />
        </div>
      </div>
      {layer}
      <span className={styles.live} role="status">{announce}</span>
    </div>
  )
}
