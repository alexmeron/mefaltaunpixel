import type { MotionMode } from '../../foundations/motionMode'
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import {
  AVATAR_DEFAULTS, AVATAR_SIZES, AVATAR_STATUS_COLORS, AVATAR_STATUS_LABELS, type MagmaAvatarPerson, type MagmaAvatarSize, type MagmaAvatarStatus,
} from './Avatar.defaults'
import { MagmaAvatarFace } from './MagmaAvatarFace'
import styles from './MagmaAvatar.module.css'
import { useMotionMode } from '../../foundations/motionMode'
import { nativeProps, type WithNative } from '../_internal/props'

/** The props of the avatar itself. `MagmaAvatarProps` adds every attribute of the root `<span>`. */
export interface MagmaAvatarOwnProps {
  /**
   * `magma` (the default) or `standard`. In standard a new person cross-fades without scaling, and a new status only recolours the dot,
   * with no elastic pop. Falls back to the nearest MotionProvider.
   */
  motion?: MotionMode
  person: MagmaAvatarPerson
  size?: MagmaAvatarSize
  /** Optional status dot at the bottom right. */
  status?: MagmaAvatarStatus
  /** Show the initials instead of the photo. A photo that is missing or fails falls back to them by itself. */
  initials?: boolean
  /** Makes the avatar a button. */
  onClick?: () => void
  /** Accessible name of the button. Defaults to the person and the status. */
  'aria-label'?: string
  className?: string
}

export type MagmaAvatarProps = WithNative<MagmaAvatarOwnProps, 'span'>

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Magma Avatar: a photo or the initials, with an optional status dot. A new person fades in over the previous one
 * (180 ms, from 0.965); a new status recolours the dot and gives it a small elastic pop (360 ms). Standard motion keeps
 * the cross-fade (without the scale) and the recolouring, and drops the pop.
 */
export function MagmaAvatar({ person, size = AVATAR_DEFAULTS.size, status, initials = false, onClick, 'aria-label': ariaLabel, className, motion, ref: forwardedRef, ...native }: MagmaAvatarProps) {
  const mode = useMotionMode(motion)
  const standard = mode === 'standard'
  const front = useRef<HTMLSpanElement>(null)
  const dot = useRef<SVGSVGElement>(null)
  const last = useRef({ person, initials })
  const lastStatus = useRef(status)
  const [previous, setPrevious] = useState<{ person: MagmaAvatarPerson; initials: boolean; key: number } | null>(null)

  // A different person (or a different content mode): the old face stays underneath while the new one fades in.
  useLayoutEffect(() => {
    const was = last.current
    if (was.person === person && was.initials === initials) return
    last.current = { person, initials }
    if (reduced() || !front.current) return
    const key = performance.now()
    setPrevious({ ...was, key })
    const fade = front.current.animate(
      standard ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'scale(.965)' }, { opacity: 1, transform: 'scale(1)' }],
      { duration: 180, easing: standard ? 'ease-out' : 'cubic-bezier(.22,.72,.24,1)' },
    )
    const done = () => setPrevious((p) => (p?.key === key ? null : p))
    fade.onfinish = fade.oncancel = done
  }, [person, initials, standard])

  useEffect(() => {
    if (lastStatus.current === status) return
    lastStatus.current = status
    // Standard only recolours the dot (the fill transition in the stylesheet): no pop.
    if (reduced() || standard) return
    dot.current?.animate([{ transform: 'scale(1)' }, { transform: 'scale(.88)', offset: 0.23 }, { transform: 'scale(1.07)', offset: 0.58 }, { transform: 'scale(1)' }], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' })
  }, [status, standard])

  const label = ariaLabel ?? (status ? `${person.name}, ${AVATAR_STATUS_LABELS[status]}` : person.name)
  const body = (
    <>
      {previous && <MagmaAvatarFace key={previous.key} person={previous.person} initials={previous.initials} className={styles.previous} />}
      <MagmaAvatarFace ref={front} person={person} initials={initials} className={styles.front} />
      {status && (
        <svg ref={dot} className={styles.dot} viewBox="0 0 100 100" aria-hidden>
          <g transform="translate(86 86)">
            <circle className={styles.drop} r="12" style={{ fill: AVATAR_STATUS_COLORS[status] }} />
            <circle className={styles.hole} r="0" style={{ r: status === 'offline' ? 5.8 : 0 }} />
          </g>
        </svg>
      )}
    </>
  )
  const style = { '--avatar-size': `${AVATAR_SIZES[size]}px` } as CSSProperties
  const cls = [styles.avatar, onClick && styles.interactive, className].filter(Boolean).join(' ')
  return onClick
    ? <button {...nativeProps(native, ['onClick'])} ref={forwardedRef as never} type="button" className={cls} style={{ ...native.style, ...style }} data-motion={mode} data-size={size} aria-label={label} onClick={onClick}>{body}</button>
    : <span {...nativeProps(native)} ref={forwardedRef} className={cls} style={{ ...native.style, ...style }} data-motion={mode} data-size={size} role="img" aria-label={label}>{body}</span>
}
