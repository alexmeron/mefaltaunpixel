import { Toolbar } from '@base-ui/react/toolbar'
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { TOOLTIP_DEFAULTS, TOOLTIP_DIVIDERS, TOOLTIP_ICONS, TOOLTIP_PRESETS, TOOLTIP_TOOLS, type MagmaTooltipPreset } from './Tooltip.defaults'
import type { MagmaTooltipProps } from './MagmaTooltip.types'
import { TooltipEngine, TooltipGroup, type TooltipConfig, type TooltipMember } from './tooltipEngine'
import styles from './MagmaTooltip.module.css'
import { useMotionProps } from '../../foundations/motionMode'
import { mergeRefs, nativeProps } from '../_internal/props'

const PRESET_INDEX: Record<MagmaTooltipPreset, 0 | 1 | 2> = { flat: 0, soft: 1, magma: 2 }

/**
 * Magma Tooltip: a toolbar whose tooltips are liquid. Elastic, Liquid arrow and Floating share one
 * simulation (tooltipEngine), ported one to one from the reference. Props left out come from
 * TOOLTIP_DEFAULTS and the preset, so every instance shares one tuning.
 */
export function MagmaTooltip(rawProps: MagmaTooltipProps) {
  const { ref: forwardedRef, ...native } = rawProps
  const {  variant = TOOLTIP_DEFAULTS.variant, tools = TOOLTIP_TOOLS, 'aria-label': ariaLabel = 'Tools', preset = TOOLTIP_DEFAULTS.preset,
  offset = TOOLTIP_DEFAULTS.offset, delay = TOOLTIP_DEFAULTS.delay, shared = TOOLTIP_DEFAULTS.shared, accent = TOOLTIP_DEFAULTS.accent,
  slow = false, size = 'md', group, onToolSelect, leading, dividers = TOOLTIP_DIVIDERS, className, ...physics
} = useMotionProps('tooltip', rawProps)
  const base = TOOLTIP_PRESETS[preset] ?? TOOLTIP_PRESETS.soft
  const cfg: TooltipConfig = {
    preset: PRESET_INDEX[preset] ?? 1, offset, delay, shared, slow,
    duration: physics.duration ?? base.duration, stretch: physics.stretch ?? base.stretch, viscosity: physics.viscosity ?? base.viscosity,
    elasticity: physics.elasticity ?? base.elasticity, arrowStretch: physics.arrowStretch ?? base.arrowStretch, magnetism: physics.magnetism ?? base.magnetism,
  }
  const cfgRef = useRef(cfg)
  const toolsRef = useRef(tools)
  // The engine reads the latest props on every frame.
  useLayoutEffect(() => { cfgRef.current = cfg; toolsRef.current = tools })

  const own = useMemo(() => new TooltipGroup(), [])
  const grp = group ?? own
  const root = useRef<HTMLDivElement>(null)
  const tip = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const path = useRef<SVGPathElement>(null)
  const measure = useRef<HTMLDivElement>(null)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const [selected, setSelected] = useState(0)
  const [active, setActive] = useState(-1)
  const member = useRef<TooltipMember | null>(null)
  const tipId = `mg-tip-${useId().replace(/:/g, '')}`

  useEffect(() => {
    const engine = new TooltipEngine(
      variant,
      { root: root.current!, tip: tip.current!, content: content.current!, path: path.current! as SVGPathElement, measure: measure.current! },
      () => cfgRef.current, () => toolsRef.current, (i) => buttons.current[i] ?? undefined, setActive,
    )
    const m: TooltipMember = { engine, select: setSelected }
    member.current = m
    const remove = grp.add(m)
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { grp.stop(); grp.hideAll() } }
    const onResize = () => grp.hideAll(true)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => { remove(); member.current = null; document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize) }
  }, [variant, grp])

  // The group's `sync` follows the shared flag of whoever owns it; a page with several toolbars sets it itself.
  const first = useRef(true)
  useEffect(() => { if (first.current) { first.current = false; return } grp.hideAll(true) }, [preset, shared, grp])

  const m = () => member.current!
  return (
    <div {...nativeProps(native)} ref={mergeRefs(root, forwardedRef)} className={[styles.root, size === 'sm' && styles.sm, accent && styles.accent, className].filter(Boolean).join(' ')} data-variant={variant}>
      <Toolbar.Root className={styles.toolbar} aria-label={ariaLabel}>
        {leading != null && <><span className={styles.leading}>{leading}</span><Toolbar.Separator className={styles.divider} /></>}
        {tools.map((tool, i) => (
          <span key={tool.icon} className={styles.cell}>
            {dividers.includes(i) && <Toolbar.Separator className={styles.divider} />}
            <Toolbar.Button
              ref={(el) => { buttons.current[i] = el }}
              className={[styles.tool, active === i && styles.active, !onToolSelect && selected === i && styles.selected].filter(Boolean).join(' ')}
              aria-label={tool.label}
              aria-pressed={onToolSelect ? undefined : selected === i}
              aria-describedby={active === i ? tipId : undefined}
              onPointerEnter={(e) => { if (e.pointerType === 'touch') return; grp.stop(); grp.enter(m(), i) }}
              onPointerMove={(e) => {
                if (e.pointerType === 'touch') return
                const r = e.currentTarget.getBoundingClientRect()
                grp.magnetic(m(), Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)))
              }}
              onPointerDown={(e) => { if (e.pointerType === 'touch') grp.tap(m(), i) }}
              onPointerLeave={(e) => { if (e.pointerType !== 'touch') grp.leave() }}
              onClick={() => { if (onToolSelect) onToolSelect(i); else grp.select(m(), i) }}
              onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) grp.enter(m(), i, true) }}
              onBlur={() => grp.leave()}
            >
              <svg viewBox="0 0 24 24" aria-hidden><path d={TOOLTIP_ICONS[tool.icon]} /></svg>
            </Toolbar.Button>
          </span>
        ))}
      </Toolbar.Root>
      <div ref={tip} id={tipId} className={styles.tip} role="tooltip" aria-hidden={active < 0 ? true : undefined}>
        <svg className={styles.surface} aria-hidden><path ref={path} /></svg>
        <div ref={content} className={styles.content} />
      </div>
      <div ref={measure} className={`${styles.content} ${styles.measure}`} aria-hidden />
    </div>
  )
}
