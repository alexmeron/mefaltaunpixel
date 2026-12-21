import { useEffect, useState, type CSSProperties, type Ref } from 'react'
import { AVATAR_INITIALS, type MagmaAvatarPerson } from './Avatar.defaults'
import styles from './MagmaAvatar.module.css'

/** True while `src` has loaded. A photo that is missing or fails never shows: the initials stay. */
const loaded = new Set<string>()
function usePhoto(src?: string) {
  const [done, setDone] = useState<{ src?: string; ok: boolean }>({ ok: false })
  useEffect(() => {
    if (!src || loaded.has(src)) return
    let live = true
    const img = new Image()
    img.onload = () => { loaded.add(src); if (live) setDone({ src, ok: true }) }
    img.onerror = () => { if (live) setDone({ src, ok: false }) }
    img.src = src
    return () => { live = false; img.onload = img.onerror = null }
  }, [src])
  return !!src && (loaded.has(src) || (done.src === src && done.ok))
}

function faceStyle(person: MagmaAvatarPerson, photo: boolean): CSSProperties {
  const sheet = !!person.cell
  return {
    '--tint': person.tint,
    '--photo': photo && person.src ? `url(${person.src})` : 'none',
    '--x': sheet ? `${person.cell![0] * 50}%` : 'center',
    '--y': sheet ? `${person.cell![1] * 100}%` : 'center',
    '--bs': sheet ? '300% 200%' : 'cover',
  } as CSSProperties
}

interface Props {
  person: MagmaAvatarPerson
  /** Force the initials even when there is a photo. */
  initials?: boolean
  className?: string
  ref?: Ref<HTMLSpanElement>
}

/** The circle: a photo, or the initials on the person's tint. */
export function MagmaAvatarFace({ person, initials = false, className, ref }: Props) {
  const photo = usePhoto(person.src) && !initials
  return (
    <span ref={ref} className={[styles.face, !photo && styles.initials, className].filter(Boolean).join(' ')} style={faceStyle(person, photo)} aria-hidden>
      {photo ? '' : AVATAR_INITIALS(person.name)}
    </span>
  )
}
