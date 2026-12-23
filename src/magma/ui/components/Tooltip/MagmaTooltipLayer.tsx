import { useEffect, useId, useLayoutEffect, useRef, type FocusEvent, type PointerEvent, type ReactNode, type Ref } from 'react'
import { useMotionMode, type MotionMode } from '../../foundations/motionMode'
import { TOOLTIP_DEFAULTS, TOOLTIP_PRESETS } from './Tooltip.defaults'
import { TooltipEngine, TooltipGroup, type TooltipConfig, type TooltipMember } from './tooltipEngine'
import styles from './MagmaTooltip.module.css'

/** Props to spread on any element that should show the Magma tooltip. */
export interface TooltipTriggerProps {
  ref: Ref<HTMLElement>
  onPointerEnter: (e: PointerEvent<HTMLElement>) => void
  onPointerLeave: (e: PointerEvent<HTMLElement>) => void
  onPointerDown: (e: PointerEvent<HTMLElement>) => void
  onFocus: (e: FocusEvent<HTMLElement>) => void
  onBlur: () => void
}
export type TooltipBinder = (key: string, label: string) => TooltipTriggerProps

const SOFT = TOOLTIP_PRESETS.soft
const CONFIG: TooltipConfig = {
  preset: 1, offset: TOOLTIP_DEFAULTS.offset, delay: TOOLTIP_DEFAULTS.delay, shared: TOOLTIP_DEFAULTS.shared, slow: false,
  duration: SOFT.duration, stretch: SOFT.stretch, viscosity: SOFT.viscosity, elasticity: SOFT.elasticity, arrowStretch: SOFT.arrowStretch, magnetism: SOFT.magnetism,
}
/** Standard motion: the same tooltip with no deformation, as the Flat preset of the toolbar tooltip. */
const FLAT = TOOLTIP_PRESETS.flat
const STANDARD_CONFIG: TooltipConfig = { ...CONFIG, preset: 0, duration: FLAT.duration, stretch: 0, viscosity: 0, elasticity: 0, arrowStretch: 0, magnetism: 0 }

/**
 * The Magma tooltip (Liquid arrow, Soft, on top) for any trigger, not only the toolbar. Render `layer` inside a
 * positioned ancestor and spread `bind(key, label)` on each trigger. It joins `group`, so it shares the one
 * simulation (tooltipEngine) with every other Magma tooltip of that group. In standard motion (`motion`, or the nearest
 * MotionProvider) it does not deform: it appears and moves as a plain tooltip.
 */
export function useTooltipLayer(group: TooltipGroup, motion?: MotionMode): { layer: ReactNode; bind: TooltipBinder } {
  const standard = useMotionMode(motion) === 'standard'
  const config = useRef(standard ? STANDARD_CONFIG : CONFIG)
  useLayoutEffect(() => { config.current = standard ? STANDARD_CONFIG : CONFIG }, [standard])
  const root = useRef<HTMLDivElement>(null)
  const tip = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const path = useRef<SVGPathElement>(null)
  const measure = useRef<HTMLDivElement>(null)
  const tools = useRef<{ icon: 'move'; label: string }[]>([])
  const els = useRef(new Map<number, HTMLElement>())
  const ids = useRef(new Map<string, number>())
  const member = useRef<TooltipMember | null>(null)
  const open = useRef<HTMLElement | null>(null)
  const tipId = `mg-tip-${useId().replace(/:/g, '')}`

  useEffect(() => {
    const engine = new TooltipEngine(
      'liquid',
      { root: root.current!, tip: tip.current!, content: content.current!, path: path.current!, measure: measure.current! },
      () => config.current, () => tools.current, (i) => els.current.get(i),
      (i) => {
        // An empty tooltip has no accessible name, so it stays hidden from assistive tech until one is showing.
        if (i >= 0) tip.current?.removeAttribute('aria-hidden'); else tip.current?.setAttribute('aria-hidden', 'true')
        open.current?.removeAttribute('aria-describedby')
        open.current = i >= 0 ? els.current.get(i) ?? null : null
        open.current?.setAttribute('aria-describedby', tipId)
      },
    )
    const m: TooltipMember = { engine, select: () => {} }
    member.current = m
    const remove = group.add(m)
    return () => { remove(); member.current = null }
  }, [group, tipId])

  const bind: TooltipBinder = (key, label) => {
    let i = ids.current.get(key)
    if (i === undefined) { i = ids.current.size; ids.current.set(key, i) }
    const index = i
    tools.current[index] = { icon: 'move', label }
    return {
      ref: (el) => { if (el) els.current.set(index, el); else els.current.delete(index) },
      onPointerEnter: (e) => { if (e.pointerType === 'touch' || !member.current) return; group.stop(); group.enter(member.current, index) },
      onPointerLeave: (e) => { if (e.pointerType !== 'touch') group.leave() },
      onPointerDown: (e) => { if (e.pointerType === 'touch' && member.current) group.tap(member.current, index) },
      onFocus: (e) => { if (member.current && e.currentTarget.matches(':focus-visible')) group.enter(member.current, index, true) },
      onBlur: () => group.leave(),
    }
  }

  const layer = (
    <div ref={root} className={`${styles.root} ${styles.layer}`}>
      <div ref={tip} id={tipId} className={styles.tip} role="tooltip" aria-hidden="true">
        <svg className={styles.surface} aria-hidden><path ref={path} /></svg>
        <div ref={content} className={styles.content} />
      </div>
      <div ref={measure} className={`${styles.content} ${styles.measure}`} aria-hidden />
    </div>
  )
  return { layer, bind }
}
