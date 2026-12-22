import type { MotionMode } from '../../foundations/motionMode'
import { forwardRef, useEffect, useId, useImperativeHandle, useRef, type ComponentPropsWithoutRef } from 'react'
import { createUploader, UPLOAD_PHYSICS } from './engine'
import type { Physics, SeedItem, UploadFile, UploadLabels, UploaderHandle } from './engine'
import styles from './FileUpload.module.css'
import { useMotionMode } from '../../foundations/motionMode'
import { nativeProps } from '../_internal/props'

export interface FileUploadHandle {
  /** Queues files as if they had been dropped. `failFirst` makes the first one fail halfway. */
  add: (files: UploadFile[], failFirst?: boolean) => void
  /** Adds a row without the drop-zone ripple. */
  addQuiet: (file: UploadFile, failFirst?: boolean) => void
  reset: () => void
}

/** The props of the drop zone itself. `FileUploadProps` adds the attributes of the root `<div>` (not `ref`: that is the imperative handle). */
export interface FileUploadOwnProps {
  labels: UploadLabels
  /** Liquid physics of the fill. Read live. */
  physics?: Partial<Physics>
  /** Upload speed multiplier. */
  speed?: number
  /** Opens the drop zone fully at the start, even with rows, and folds it away after ~2 s. */
  expanded?: boolean
  /** Rows that exist from the start, without entering. */
  initial?: SeedItem[]
  className?: string
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
}

export type FileUploadProps = FileUploadOwnProps & Omit<ComponentPropsWithoutRef<'div'>, keyof FileUploadOwnProps>

/** Magma File Upload: adaptive drop zone and rows with liquid fill. Uploads are simulated, nothing is sent anywhere. */
export const FileUpload = forwardRef<FileUploadHandle, FileUploadProps>(function FileUpload({ labels, physics: physicsProp, speed = 1, expanded = false, initial, className, motion, ...native }, ref) {
  const physics = useMotionMode(motion) === 'standard' ? { amplitude: 0, viscosity: 0, ...physicsProp } : physicsProp
  const clipId = `${useId().replace(/:/g, '')}-clip`
  const zone = useRef<HTMLButtonElement>(null), input = useRef<HTMLInputElement>(null), list = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null), fluid = useRef<SVGPathElement>(null), clip = useRef<SVGPathElement>(null), content = useRef<SVGGElement>(null), inverse = useRef<SVGGElement>(null)
  const engine = useRef<UploaderHandle | null>(null)
  const live = useRef({ physics, speed, labels, initial, expanded })
  useEffect(() => { live.current = { physics, speed, labels, initial, expanded } })

  useEffect(() => {
    engine.current = createUploader(
      { zone: zone.current!, input: input.current!, list: list.current!, svg: svg.current!, fluid: fluid.current!, clip: clip.current!, content: content.current!, inverse: inverse.current! },
      { labels: live.current.labels, cls: styles, physics: () => ({ ...UPLOAD_PHYSICS, ...live.current.physics }), speed: () => live.current.speed, expanded: () => live.current.expanded },
    )
    if (live.current.initial?.length) engine.current.seed(live.current.initial)
    return () => { engine.current?.destroy(); engine.current = null }
  }, [])

  useImperativeHandle(ref, () => ({ add: (files, failFirst) => engine.current?.add(files, failFirst), addQuiet: (file, failFirst) => engine.current?.addQuiet(file, failFirst), reset: () => engine.current?.reset() }), [])

  return (
    <div {...nativeProps(native)} className={[styles.root, className].filter(Boolean).join(' ')}>
      <input ref={input} className={styles.input} type="file" multiple tabIndex={-1} aria-hidden />
      <button ref={zone} type="button" className={styles.zone} aria-label={labels.choose}>
        <svg ref={svg} aria-hidden viewBox="0 0 510 218">
          <defs><clipPath id={clipId}><path ref={clip} /></clipPath></defs>
          <path ref={fluid} fill="var(--color-text-primary)" />
          <g ref={content} fill="var(--color-text-primary)" />
          <g clipPath={`url(#${clipId})`} fill="var(--color-surface-neutral)"><g ref={inverse} fill="var(--color-surface-neutral)" /></g>
        </svg>
      </button>
      <div ref={list} className={styles.list} aria-live="polite" />
    </div>
  )
})
