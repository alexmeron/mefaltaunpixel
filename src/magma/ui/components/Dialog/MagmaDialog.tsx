import { Dialog } from '@base-ui/react/dialog'
import { X } from 'lucide-react'
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { MagmaRootContext } from '../../foundations/rootContext'
import { useControllable } from '../_internal/useControllable'
import scope from '../../scope.module.css'
import { DIALOG_DEFAULTS, DIALOG_SUPPORT } from './Dialog.defaults'
import type { MagmaDialogProps } from './MagmaDialog.types'
import styles from './MagmaDialog.module.css'
import { useMotionProps } from '../../foundations/motionMode'
import { mergeRefs, nativeProps } from '../_internal/props'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Plays keyframes and resolves when done. Reduced motion collapses every duration to 0. */
const play = (el: Element, frames: Keyframe[], duration: number, easing = 'ease-out', delay = 0) =>
  el.animate(frames, { duration: reducedMotion() ? 0 : duration, delay: reducedMotion() ? 0 : delay, easing, fill: 'both' }).finished

/**
 * Magma Dialog. Base UI gives the portal, focus trap, focus restoration, Escape and outside press;
 * the opening and dismissing are Magma's, ported one to one from the reference. The dialog stays
 * mounted while its dismiss animation runs.
 */
export function MagmaDialog(rawProps: MagmaDialogProps) {
  const { ref: forwardedRef, ...native } = rawProps
  const {  trigger, title, description, children, footer, closeLabel = 'Close dialog', variant = DIALOG_DEFAULTS.variant,
  stagger = DIALOG_DEFAULTS.stagger, elastic = DIALOG_DEFAULTS.elastic, backdropMotion = DIALOG_DEFAULTS.backdropMotion, morph = DIALOG_DEFAULTS.morph,
  open: openProp, defaultOpen = false, onOpenChange, initialFocus, className,
} = useMotionProps('dialog', rawProps)
  const root = useContext(MagmaRootContext)
  const [open, setOpen] = useControllable<boolean>(openProp, defaultOpen, (next) => onOpenChange?.(next))
  const triggerEl = useRef<HTMLButtonElement | null>(null)
  const popup = useRef<HTMLDivElement | null>(null)
  const backdrop = useRef<HTMLDivElement | null>(null)
  const busy = useRef(false)
  // Flags in force while this dialog is open, fixed when it opens so a mid-flight change cannot break the dismiss.
  const active = useRef({ variant, morph: false, elastic: false, blur: false })
  const can = DIALOG_SUPPORT[variant]

  const origin = useCallback(() => {
    const a = triggerEl.current?.getBoundingClientRect()
    const b = popup.current?.getBoundingClientRect()
    if (!a || !b) return 'none'
    return `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width},${a.height / b.height})`
  }, [])

  const backdropFrames = useCallback((opening: boolean, duration: number) => {
    const el = backdrop.current
    if (!el) return Promise.resolve()
    const start = { opacity: 0, backdropFilter: active.current.blur ? 'blur(0px)' : 'blur(4px)' }
    const end = { opacity: 1, backdropFilter: 'blur(4px)' }
    return play(el, opening ? [start, end] : [end, start], duration, 'cubic-bezier(.25,.6,.3,1)')
  }, [])

  const runOpen = useCallback(async () => {
    const el = popup.current
    if (!el) return
    const reduced = reducedMotion()
    const a = (active.current = {
      variant, morph: morph && can.morph && !reduced, elastic: elastic && can.elastic && !reduced, blur: backdropMotion && can.backdropMotion && !reduced,
    })
    busy.current = true
    const start = a.morph ? origin() : variant === 'magma' ? 'translateY(22px) scale(.86)' : variant === 'soft' ? 'translateY(8px) scale(.96)' : 'none'
    let frames: Keyframe[]
    let duration: number
    let easing: string
    if (variant === 'magma') {
      frames = [{ transform: start, opacity: 0 }, { transform: 'translateY(-3px) scale(1.045)', opacity: 1, offset: 0.55 }, { transform: 'scale(.985)', opacity: 1, offset: 0.79 }, { transform: 'scale(1)', opacity: 1 }]
      duration = 560; easing = 'linear'
    } else if (variant === 'soft') {
      frames = [{ transform: start, opacity: 0 }, { transform: 'none', opacity: 1 }]
      duration = a.morph ? 380 : 260; easing = 'cubic-bezier(.16,1,.3,1)'
    } else {
      frames = [{ transform: 'none', opacity: 0 }, { transform: 'none', opacity: 1 }]
      duration = 150; easing = 'ease-out'
    }
    if (reduced) frames = [{ opacity: 0 }, { opacity: 1 }]
    const jobs: Promise<unknown>[] = [backdropFrames(true, a.blur ? duration : 200), play(el, frames, duration, easing)]
    if (stagger && can.stagger && !reduced) {
      const parts = [...el.querySelectorAll('[data-enter]')]
      parts.forEach((p, i) => jobs.push(play(p, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0px)' }], variant === 'magma' ? 210 : 150, 'cubic-bezier(.16,1,.3,1)', (variant === 'magma' ? 100 : 45) + i * 25)))
    }
    try { await Promise.all(jobs) } catch { /* interrupted: the element is gone */ }
    ;[el, backdrop.current, ...el.querySelectorAll('[data-enter]')].forEach((n) => n?.getAnimations().forEach((x) => x.cancel()))
    busy.current = false
  }, [backdropFrames, backdropMotion, can, elastic, morph, origin, stagger, variant])

  // Starts the opening the moment the popup attaches, before it can paint unanimated.
  const attachPopup = useCallback((el: HTMLDivElement | null) => {
    popup.current = el
    if (el) void runOpen()
  }, [runOpen])
  // Stable on purpose: a new ref callback every render would detach and re-attach the popup, replaying the opening each time.
  const popupRef = useMemo(() => mergeRefs(attachPopup, forwardedRef), [attachPopup, forwardedRef])

  const close = useCallback(async () => {
    const el = popup.current
    if (!el || busy.current) return
    busy.current = true
    const a = active.current
    const end = a.morph ? origin() : a.variant === 'flat' ? 'none' : 'translateY(8px) scale(.96)'
    const duration = a.elastic ? 340 : a.morph ? 320 : a.variant === 'flat' ? 120 : 200
    const frames: Keyframe[] = a.elastic
      ? [{ transform: 'none', opacity: 1 }, { transform: 'scale(1.018)', opacity: 1, offset: 0.18 }, { transform: 'scale(.965)', opacity: 0.95, offset: 0.52 }, { transform: a.morph ? end : 'translateY(12px) scale(.87)', opacity: 0 }]
      : [{ transform: 'none', opacity: 1 }, { transform: reducedMotion() ? 'none' : end, opacity: 0 }]
    try { await Promise.all([backdropFrames(false, duration), play(el, frames, duration, a.elastic ? 'linear' : 'cubic-bezier(.4,0,.7,1)')]) } catch { /* ignore */ }
    busy.current = false
    setOpen(false)
  }, [backdropFrames, origin, setOpen])

  // `close` for the body and footer goes through state, so rendering them never touches the refs.
  const [closeSignal, setCloseSignal] = useState(0)
  const api = useMemo(() => ({ close: () => setCloseSignal((n) => n + 1) }), [])
  const handled = useRef(0)
  useEffect(() => {
    // Each request is served once: `close` changes identity as the dialog closes, and must not re-run the dismiss.
    if (closeSignal === handled.current) return
    handled.current = closeSignal
    void close()
  }, [closeSignal, close])
  const render = (n: MagmaDialogProps['children']) => (typeof n === 'function' ? n(api) : n)

  return (
    <Dialog.Root open={open} onOpenChange={(next) => { if (next) setOpen(true); else void close() }}>
      <Dialog.Trigger ref={triggerEl} render={trigger as React.ReactElement} />
      <Dialog.Portal container={root ?? undefined}>
        <div className={`${scope.scope} ${styles.overlay}`}>
          <Dialog.Backdrop ref={backdrop} className={styles.backdrop} />
          <Dialog.Popup {...nativeProps(native, ['title'])} ref={popupRef} className={[styles.dialog, className].filter(Boolean).join(' ')} initialFocus={initialFocus}>
            <Dialog.Close className={styles.close} aria-label={closeLabel} data-enter><X aria-hidden /></Dialog.Close>
            <Dialog.Title className={styles.title} data-enter>{title}</Dialog.Title>
            {description && <Dialog.Description className={styles.description} data-enter>{description}</Dialog.Description>}
            {children && <div className={styles.body} data-enter>{render(children)}</div>}
            {footer && <div className={styles.footer} data-enter>{render(footer)}</div>}
          </Dialog.Popup>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
