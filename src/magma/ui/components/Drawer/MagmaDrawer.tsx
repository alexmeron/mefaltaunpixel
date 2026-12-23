import { Dialog } from '@base-ui/react/dialog'
import { X } from 'lucide-react'
import { animate } from 'motion'
import { useContext, useLayoutEffect, useMemo, useRef, type PointerEvent, type ReactElement } from 'react'
import { MagmaRootContext } from '../../foundations/rootContext'
import { useControllable } from '../_internal/useControllable'
import scope from '../../scope.module.css'
import { DRAWER_DEFAULTS, DRAWER_SUPPORT, type MagmaDrawerVariant } from './Drawer.defaults'
import type { MagmaDrawerProps } from './MagmaDrawer.types'
import styles from './MagmaDrawer.module.css'
import { useMotionProps } from '../../foundations/motionMode'
import { mergeRefs, nativeProps } from '../_internal/props'
import { useEvent } from '../_internal/useEvent'

const RADIUS = 12
const INSET = 12
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const EASE: Record<MagmaDrawerVariant, (t: number) => number> = {
  magma: (t) => 1 - Math.exp(-7 * t) * Math.cos(8 * t),
  soft: (t) => 1 - (1 - t) ** 3,
  flat: (t) => 1 - (1 - t) ** 2,
}
const DURATION: Record<MagmaDrawerVariant, number> = { magma: 480, soft: 300, flat: 220 }

interface Gesture { id: number; base: number; start: number; last: number; time: number; v: number; dx: number }
/** Pulling the drawer this far to the left (px) dismisses it: it flies off to the right. */
const PULL_DISMISS = 36
/** A press on one of these belongs to the control, not to the drag. */
const CONTROLS = 'button, a, input, textarea, select, label, [contenteditable], [role="slider"], [role="switch"], [role="checkbox"], [role="radio"], [role="tab"], [role="combobox"]'

/** Pushes the page back as the drawer opens (`t` is 0 closed, 1 open). Plain DOM styling of an element the caller owns. */
function pushPage(page: HTMLElement, push: boolean, t: number) {
  page.style.transformOrigin = 'left center'
  page.style.transform = push ? `translateX(${-22 * t}px) scale(${1 - 0.045 * t})` : ''
}

/**
 * Magma Drawer. Base UI gives the portal, focus trap, focus restoration, Escape and outside press;
 * the slide, the drag and the liquid edge are Magma's, ported from the reference. The edge is a spring
 * driven by the drawer's velocity and the contact point, and it only ever deforms the SVG surface
 * behind the content. The drawer stays mounted while its dismiss animation runs.
 */
export function MagmaDrawer(rawProps: MagmaDrawerProps) {
  const { ref: forwardedRef, ...native } = rawProps
  const props = useMotionProps('drawer', rawProps)
  const {
    trigger, title, description, children, footer, closeLabel = 'Close drawer', variant = DRAWER_DEFAULTS.variant,
    open: openProp, defaultOpen = false, onOpenChange, initialFocus, className,
  } = props
  const root = useContext(MagmaRootContext)
  const [open, setOpen] = useControllable<boolean>(openProp, defaultOpen, (next) => onOpenChange?.(next))

  // Live props: the frame loop reads them every frame, so a slider in the inspector acts instantly.
  const cfg = useRef(props)
  useLayoutEffect(() => { cfg.current = props })

  const popup = useRef<HTMLDivElement | null>(null)
  const backdrop = useRef<HTMLDivElement | null>(null)
  const shape = useRef<SVGPathElement | null>(null)
  const s = useRef({
    x: 0, edge: 0, ev: 0, target: 0, center: 0.5, busy: false, closing: false, last: 0, raf: 0,
    gesture: null as Gesture | null, anim: null as { stop: () => void } | null, pushEl: null as HTMLElement | null,
  })

  const flags = () => {
    const c = cfg.current
    const v = c.variant ?? DRAWER_DEFAULTS.variant
    const sup = DRAWER_SUPPORT[v]
    const r = reduced()
    const drag = c.dragToDismiss ?? DRAWER_DEFAULTS.dragToDismiss
    return {
      v, r, drag,
      liquid: (c.liquidEdge ?? DRAWER_DEFAULTS.liquidEdge) && sup.liquidEdge && !r,
      resist: drag && (c.elasticResistance ?? DRAWER_DEFAULTS.elasticResistance) && sup.elasticResistance && !r,
      blur: (c.backdropMotion ?? DRAWER_DEFAULTS.backdropMotion) && sup.backdropMotion && !r,
      stagger: (c.stagger ?? DRAWER_DEFAULTS.stagger) && sup.stagger && !r,
      push: (c.pushContent ?? DRAWER_DEFAULTS.pushContent) && !r,
      amp: c.amplitude ?? DRAWER_DEFAULTS.amplitude,
    }
  }
  const width = () => (popup.current?.offsetWidth ?? 350) + INSET

  const draw = () => {
    const el = popup.current
    const path = shape.current
    if (!el || !path) return
    const st = s.current
    const f = flags()
    const w = el.offsetWidth
    const h = el.offsetHeight
    // Continuous ("squircle") corners: the curve starts earlier and eases in, so the radius reads softer than a circular arc.
    const r = RADIUS * 1.28
    const k = r * 0.32
    const c = clamp(st.center * h, r + 30, h - r - 30)
    const a = f.liquid ? st.edge : 0
    path.setAttribute('d', `M${r} 0 H${w - r} C${w - k} 0 ${w} ${k} ${w} ${r} V${h - r} C${w} ${h - k} ${w - k} ${h} ${w - r} ${h} H${r} C${k} ${h} 0 ${h - k} 0 ${h - r} C0 ${c + (h - r - c) * 0.55} ${a} ${c + 35} ${a} ${c} C${a} ${c - 35} 0 ${r + (c - r) * 0.55} 0 ${r} C0 ${k} ${k} 0 ${r} 0 Z`)
    el.style.transform = `translateX(${st.x}px)`
    const t = 1 - clamp(st.x / width(), 0, 1)
    if (backdrop.current) {
      backdrop.current.style.opacity = String(t)
      backdrop.current.style.backdropFilter = `blur(${f.blur ? 4 * t : 0}px)`
    }
    const page = cfg.current.pushTarget?.current ?? st.pushEl ?? document.querySelector<HTMLElement>('main')
    if (page && (f.push || st.pushEl)) {
      st.pushEl = page
      pushPage(page, f.push, t)
    }
  }

  const tick = (now: number) => {
    const st = s.current
    const c = cfg.current
    const dt = Math.min(0.025, (now - st.last) / 1000 || 0.016)
    st.last = now
    const k = c.stiffness ?? DRAWER_DEFAULTS.stiffness
    const damping = (c.damping ?? DRAWER_DEFAULTS.damping) + (c.viscosity ?? DRAWER_DEFAULTS.viscosity) * 12
    st.ev += (k * (st.target - st.edge) - damping * st.ev) * dt
    st.edge += st.ev * dt
    draw()
    st.raf = requestAnimationFrame(tick)
  }

  /** Slides the drawer to `to` (px). The edge target follows the velocity of the slide. */
  const slideTo = (to: number, done?: () => void) => {
    const st = s.current
    st.anim?.stop()
    st.busy = true
    const f = flags()
    const from = st.x
    st.anim = animate(0, 1, {
      duration: f.r ? 0.001 : DURATION[f.v] / 1000,
      ease: EASE[f.v],
      onUpdate: (e) => {
        const old = st.x
        st.x = from + (to - from) * e
        const g = flags()
        st.target = g.liquid ? clamp((st.x - old) * 0.8, -g.amp, g.amp) : 0
      },
      onComplete: () => { st.x = to; st.target = 0; st.busy = false; done?.() },
    })
  }

  const close = useEvent(() => {
    const st = s.current
    // Only a dismissal already under way blocks: opening and springing back are interruptible.
    if (!popup.current || (st.closing && st.busy)) return
    st.closing = true
    st.gesture = null
    slideTo(width() + 2, () => { st.closing = false; setOpen(false) })
  })
  const api = useMemo(() => ({ close }), [close])

  // Starts the opening the moment the popup attaches, before it can paint unanimated.
  const attachPopup = useEvent((el: HTMLDivElement | null) => {
    const st = s.current
    popup.current = el
    if (!el) {
      cancelAnimationFrame(st.raf)
      st.anim?.stop()
      st.busy = false
      st.closing = false
      st.gesture = null
      if (st.pushEl) { st.pushEl.style.transform = ''; st.pushEl.style.transformOrigin = ''; st.pushEl = null }
      return
    }
    const f = flags()
    st.x = width()
    st.edge = st.ev = st.target = 0
    st.center = 0.5
    st.last = performance.now()
    draw()
    st.raf = requestAnimationFrame(tick)
    if (f.stagger) {
      el.querySelectorAll('[data-stagger] > *, [data-stagger-item]').forEach((p, i) => {
        p.animate([{ opacity: 0, transform: 'translateX(9px)' }, { opacity: 1, transform: 'none' }], { duration: 220, delay: 90 + i * 30, fill: 'backwards', easing: 'ease-out' })
      })
    }
    slideTo(0)
  })
  // Stable on purpose: a new ref callback every render would detach and re-attach the popup, restarting the slide-in each time.
  const popupRef = useMemo(() => mergeRefs(attachPopup, forwardedRef), [attachPopup, forwardedRef])

  const down = (e: PointerEvent<HTMLElement>) => {
    const st = s.current
    const target = e.target as Element
    // Events from portalled children (menus) bubble here through React: only the drawer's own surface drags it.
    if ((st.closing && st.busy) || (st.gesture && !e.isPrimary) || e.button !== 0 || !flags().drag || !popup.current?.contains(target) || target.closest(CONTROLS)) return
    if (e.pointerType === 'mouse') e.preventDefault() // no text selection while pulling
    // Grabbing it mid-animation takes over from wherever it is.
    if (st.busy) { st.anim?.stop(); st.busy = false }
    st.gesture = { id: e.pointerId, base: Math.max(0, st.x), start: e.clientX, last: e.clientX, time: performance.now(), v: 0, dx: 0 }
    st.center = clamp((e.clientY - popup.current.getBoundingClientRect().top) / popup.current.offsetHeight, 0.15, 0.85)
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* the pointer is already gone: the gesture still ends on the next up */ }
  }
  const move = (e: PointerEvent<HTMLElement>) => {
    const st = s.current
    const g = st.gesture
    if (!g || g.id !== e.pointerId) return
    const now = performance.now()
    const dx = e.clientX - g.start
    const f = flags()
    g.dx = dx
    g.v = (e.clientX - g.last) / Math.max(1, now - g.time)
    g.last = e.clientX
    g.time = now
    const pos = g.base + dx
    st.x = pos >= 0 ? Math.min(pos, width()) : f.resist ? -28 * (1 - Math.exp(pos / 100)) : 0
    st.target = f.liquid ? clamp(dx * 0.35, -f.amp, f.amp) : 0
  }
  const up = (e: PointerEvent<HTMLElement>) => {
    const st = s.current
    const g = st.gesture
    if (!g) return
    const v = performance.now() - g.time < 100 ? g.v : 0
    st.gesture = null
    st.target = 0
    if (e.type !== 'pointercancel' && (st.x > width() * 0.32 || (st.x > 20 && v > 0.65) || g.dx < -PULL_DISMISS)) close()
    else slideTo(0)
  }
  const drag = { onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up, onLostPointerCapture: up }

  const render = (n: MagmaDrawerProps['children']) => (typeof n === 'function' ? n(api) : n)

  return (
    <Dialog.Root open={open} onOpenChange={(next) => { if (next) setOpen(true); else close() }}>
      <Dialog.Trigger render={trigger as ReactElement} />
      <Dialog.Portal container={root ?? undefined}>
        <div className={`${scope.scope} ${styles.overlay}`}>
          <Dialog.Backdrop ref={backdrop} className={styles.backdrop} />
          <Dialog.Popup {...nativeProps(native, ['title', 'onPointerDown', 'onPointerMove', 'onPointerUp', 'onPointerCancel'])} ref={popupRef} className={[styles.drawer, className].filter(Boolean).join(' ')} data-variant={variant} initialFocus={initialFocus} {...drag}>
            <svg className={styles.surface} aria-hidden><path ref={shape} className={styles.shape} /></svg>
            <div className={styles.handle} hidden={!(props.dragToDismiss ?? DRAWER_DEFAULTS.dragToDismiss)} aria-hidden />
            <div className={styles.head}>
              <Dialog.Close className={styles.close} aria-label={closeLabel}><X aria-hidden /></Dialog.Close>
              <Dialog.Title className={styles.title}>{title}</Dialog.Title>
              {description && <Dialog.Description className={styles.description}>{description}</Dialog.Description>}
            </div>
            {children && <div className={styles.body} data-stagger>{render(children)}</div>}
            {footer && <div className={styles.footer} data-stagger-item>{render(footer)}</div>}
          </Dialog.Popup>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
