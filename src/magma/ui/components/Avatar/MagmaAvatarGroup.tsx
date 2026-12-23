import type { MotionMode } from '../../foundations/motionMode'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { TooltipGroup, useTooltipLayer } from '../Tooltip'
import {
  AVATAR_DEFAULTS, AVATAR_PEOPLE, showsInitials, type MagmaAvatarContent, type MagmaAvatarPerson,
} from './Avatar.defaults'
import { AvatarFlow } from './flow'
import { MagmaAvatarFace } from './MagmaAvatarFace'
import styles from './MagmaAvatar.module.css'
import { useMotionMode } from '../../foundations/motionMode'
import { nativeProps, type WithNative } from '../_internal/props'

/** The props of the group itself. `MagmaAvatarGroupProps` adds every attribute of the root `<div>` (`onSelect` is the group's own). */
export interface MagmaAvatarGroupOwnProps {
  /**
   * `magma` (the default) or `standard`. In standard the faces do not move each other: the one under the pointer just grows a little,
   * and the tooltip does not deform. Falls back to the nearest MotionProvider.
   */
  motion?: MotionMode
  people?: MagmaAvatarPerson[]
  content?: MagmaAvatarContent
  /** Avatars visible before the group is expanded. */
  visible?: number
  /** Index of the selected person. */
  selected?: number
  onSelect?: (index: number) => void
  defaultExpanded?: boolean
  /** Accessible name of the group. */
  'aria-label'?: string
  /** Labels of the toggle: `Show all` and `Show fewer`. */
  labels?: { showAll: string; showFewer: string }
  /** Share one tooltip simulation with other Magma tooltips. A lone group needs none. */
  tooltipGroup?: TooltipGroup
  className?: string
}

export type MagmaAvatarGroupProps = WithNative<MagmaAvatarGroupOwnProps, 'div'>

/**
 * Magma Avatar Group: overlapped faces. The one under the pointer rises while its neighbours step aside, a
 * critically damped response per avatar that keeps its velocity when the pointer changes direction. The tooltip is
 * the Magma one (Liquid arrow), shared by every avatar. Standard motion drops all of that: a plain hover that only grows the
 * face under the pointer, and a tooltip that does not deform.
 */
export function MagmaAvatarGroup({
  people = AVATAR_PEOPLE, content = AVATAR_DEFAULTS.content, visible = AVATAR_DEFAULTS.visible, selected, onSelect, defaultExpanded = false,
  'aria-label': ariaLabel = 'Choose a profile', labels = { showAll: 'Show all', showFewer: 'Show fewer' }, tooltipGroup, className, motion, ref: forwardedRef, ...native
}: MagmaAvatarGroupProps) {
  const mode = useMotionMode(motion)
  const standard = mode === 'standard'
  const own = useMemo(() => new TooltipGroup(), [])
  const tip = tooltipGroup ?? own
  const { layer, bind } = useTooltipLayer(tip, motion)
  const [expanded, setExpanded] = useState(defaultExpanded)
  const hidden = Math.max(0, people.length - visible)
  const els = useRef<(HTMLButtonElement | null)[]>([])
  const timer = useRef(0)
  const enabled = (i: number) => i < visible || expanded
  const enabledRef = useRef(enabled)
  useEffect(() => { enabledRef.current = enabled })
  const flow = useRef<AvatarFlow | null>(null)
  // The damped hover is liquid motion only. Leaving it hands the faces back to the stylesheet.
  useEffect(() => {
    if (standard) return
    flow.current = new AvatarFlow(() => els.current, (i) => enabledRef.current(i))
    const faces = els.current
    return () => {
      flow.current?.destroy(); flow.current = null; window.clearTimeout(timer.current)
      faces.forEach((el) => { el?.style.removeProperty('--push'); el?.style.removeProperty('--lift'); el?.style.removeProperty('--zoom'); if (el) el.style.zIndex = '' })
    }
  }, [standard])
  const highlight = (i: number) => flow.current?.setHot(i)

  const toggle = () => { highlight(-1); tip.hideAll(true); setExpanded((v) => !v) }
  // The pushes of the avatars that just appeared or vanished are recomputed against the new set.
  useEffect(() => { flow.current?.wake() }, [expanded])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') { highlight(-1); return }
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    const items = els.current.filter((b): b is HTMLButtonElement => !!b && !b.disabled)
    const at = items.indexOf(e.target as HTMLButtonElement)
    if (at < 0) return
    e.preventDefault()
    items[(at + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length].focus()
  }
  const touchDown = (e: PointerEvent<HTMLElement>, i: number) => {
    if (e.pointerType !== 'touch') return
    highlight(i)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => highlight(-1), 1900)
  }

  const face = (p: MagmaAvatarPerson, i: number) => <MagmaAvatarFace person={p} initials={showsInitials(content, i)} />
  return (
    <div {...nativeProps(native, ['onSelect'])} ref={forwardedRef} className={[styles.groupRoot, className].filter(Boolean).join(' ')} data-motion={mode}>
      <div
        className={styles.group} role="group" aria-label={ariaLabel}
        onPointerLeave={(e) => { if (e.pointerType !== 'touch') highlight(-1) }}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) highlight(-1) }}
        onKeyDown={onKeyDown}
      >
        {people.map((p, i) => {
          const t = bind(p.name, p.name)
          const off = !enabled(i)
          return (
            <button
              key={p.name} type="button" disabled={off} aria-label={p.name} aria-pressed={selected === undefined ? undefined : selected === i}
              className={[styles.member, off && styles.hiddenMember].filter(Boolean).join(' ')}
              ref={(el) => { els.current[i] = el; if (typeof t.ref === 'function') t.ref(el) }}
              onPointerEnter={(e) => { if (e.pointerType !== 'touch') highlight(i); t.onPointerEnter(e) }}
              onPointerLeave={t.onPointerLeave}
              onPointerDown={(e) => { t.onPointerDown(e); touchDown(e, i) }}
              onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) highlight(i); t.onFocus(e) }}
              onBlur={t.onBlur}
              onClick={() => onSelect?.(i)}
            >{face(p, i)}</button>
          )
        })}
        {hidden > 0 && (
          <button
            type="button" className={`${styles.member} ${styles.more}`} aria-expanded={expanded} aria-label={expanded ? labels.showFewer : labels.showAll}
            onPointerEnter={(e) => { if (e.pointerType !== 'touch') highlight(-1) }} onClick={toggle}
          ><span className={styles.face}>{expanded ? '−' : `+${hidden}`}</span></button>
        )}
      </div>
      {layer}
    </div>
  )
}
