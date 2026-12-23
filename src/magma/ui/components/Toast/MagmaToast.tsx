import { Toast } from '@base-ui/react/toast'
import { Undo2 } from 'lucide-react'
import { useContext, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { MagmaRootContext } from '../../foundations/rootContext'
import { TOAST_DEFAULTS, TOAST_LIMIT } from './Toast.defaults'
import type { MagmaToastProviderProps } from './MagmaToast.types'
import { ConfigContext, type ToastConfig, type ToastData } from './toastContext'
import scope from '../../scope.module.css'
import styles from './MagmaToast.module.css'
import { MotionProvider } from '../../foundations/MotionProvider'
import { useMotionMode } from '../../foundations/motionMode'

/** Symbol (24 x 24 paths) of each tone. */
const SYMBOLS: Record<string, string> = {
  success: 'M12 3a9 9 0 100 18 9 9 0 000-18M8 12l3 3 5-6',
  info: 'M12 3a9 9 0 100 18 9 9 0 000-18M12 11v5M12 7.5v.1',
  warning: 'M10.3 4.5a2 2 0 013.4 0l7.2 12.6a2 2 0 01-1.7 3H4.8a2 2 0 01-1.7-3zM12 9v4M12 16.5v.1',
  error: 'M12 3a9 9 0 100 18 9 9 0 000-18M9 9l6 6m0-6l-6 6',
  neutral: 'M9 5L4 10l5 5M4 10h10a5 5 0 010 10',
}

/** Timers, stack order and rendering of the toasts. Only the front toast consumes its time. */
function MagmaToastViewport() {
  const mode = useMotionMode()
  const config = useContext(ConfigContext)!
  const root = useContext(MagmaRootContext)
  const { toasts, close } = Toast.useToastManager<ToastData>()
  const [paused, setPaused] = useState(false)
  const view = useRef<HTMLDivElement>(null)
  const clocks = useRef(new Map<string, { remaining: number; total: number; started: number; timer: number }>())

  const live = toasts.filter((t) => t.transitionStatus !== 'ending').sort((a, b) => (b.data?.n ?? 0) - (a.data?.n ?? 0))
  const front = live[0]?.id
  const oldest = live.length > TOAST_LIMIT ? live[live.length - 1].id : undefined
  const order = new Map(live.map((t, i) => [t.id, i]))

  useEffect(() => {
    const map = clocks.current
    const now = performance.now()
    toasts.forEach((t) => { if (!map.has(t.id)) { const d = t.data?.duration ?? config.duration; map.set(t.id, { remaining: d, total: d, started: 0, timer: 0 }) } })
    map.forEach((c, id) => {
      const t = toasts.find((x) => x.id === id)
      if (!t) { window.clearTimeout(c.timer); map.delete(id); return }
      const running = id === front && !paused && t.transitionStatus !== 'ending'
      if (running && !c.timer) { c.started = now; c.timer = window.setTimeout(() => close(id), c.remaining) }
      if (!running && c.timer) { window.clearTimeout(c.timer); c.timer = 0; c.remaining = Math.max(0, c.remaining - (now - c.started)) }
    })
    if (oldest) close(oldest)
  }, [toasts, front, paused, oldest, close, config.duration])
  useEffect(() => () => clocks.current.forEach((c) => window.clearTimeout(c.timer)), [])

  // The loader around Close shrinks with the time left.
  useEffect(() => {
    if (!config.loader || !toasts.length) return
    let id = 0
    const draw = () => {
      const now = performance.now()
      clocks.current.forEach((c, key) => {
        const left = Math.max(0, c.remaining - (c.timer ? now - c.started : 0))
        view.current?.querySelector<HTMLElement>(`[data-mg-id="${key}"]`)?.style.setProperty('--progress', `${(100 * left) / c.total}%`)
      })
      id = requestAnimationFrame(draw)
    }
    id = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(id)
  }, [toasts.length, config.loader])

  return (
    <Toast.Portal container={root ?? undefined}>
      <Toast.Viewport
        ref={view} className={`${scope.scope} ${styles.viewport}`} data-motion={mode} aria-label={config.viewportLabel}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false) }}
        style={{ ['--stack' as string]: String(Math.max(0, live.length - 1)) } as CSSProperties}
      >
        {toasts.map((t) => {
          const i = order.get(t.id) ?? live.length
          const tone = t.type ?? 'success'
          return (
            <Toast.Root
              key={t.id} toast={t} data-mg-id={t.id} data-tone={tone} data-tinted={config.tinted && !t.data?.neutral ? '' : undefined}
              data-behind={i > 0 ? '' : undefined} data-depth={i > 0 ? i : undefined} className={styles.toast} style={{ ['--i' as string]: i } as CSSProperties}
              inert={i > 0 || t.transitionStatus === 'ending' ? true : undefined}
            >
              <div className={styles.main}>
                <svg className={styles.symbol} viewBox="0 0 24 24" aria-hidden><path d={SYMBOLS[tone] ?? SYMBOLS.success} /></svg>
                <div className={styles.content}>
                  <Toast.Title className={styles.title} />
                  <Toast.Description className={styles.description} />
                </div>
              </div>
              {t.actionProps && <Toast.Action className={styles.undo}><Undo2 aria-hidden />{t.actionProps.children}</Toast.Action>}
              <Toast.Close className={styles.close} data-loader={config.loader ? '' : undefined} aria-label={config.closeLabel}>
                <span className={styles.cross} aria-hidden />
              </Toast.Close>
            </Toast.Root>
          )
        })}
      </Toast.Viewport>
    </Toast.Portal>
  )
}

/**
 * Magma Toast. Base UI manages the live region, focus and swipe; Magma drives the timers (only the front
 * toast runs, hover and focus pause it) and the stack, which never unfolds.
 */
export function MagmaToastProvider({
  children, tinted = TOAST_DEFAULTS.tinted, undo = TOAST_DEFAULTS.undo, loader = TOAST_DEFAULTS.loader, duration = TOAST_DEFAULTS.duration,
  undoLabel = 'Undo', closeLabel = 'Dismiss notification', viewportLabel = 'Notifications',
  undoneTitle = 'Changes undone', undoneDescription = 'Previous state restored.', motion,
}: MagmaToastProviderProps) {
  const mode = useMotionMode(motion)
  const config = useMemo<ToastConfig>(
    () => ({ tinted, undo, loader, duration, undoLabel, closeLabel, viewportLabel, undoneTitle, undoneDescription }),
    [tinted, undo, loader, duration, undoLabel, closeLabel, viewportLabel, undoneTitle, undoneDescription],
  )
  return (
    <MotionProvider mode={mode}>
      <ConfigContext.Provider value={config}>
        <Toast.Provider timeout={0} limit={TOAST_LIMIT + 1}>
          {children}
          <MagmaToastViewport />
        </Toast.Provider>
      </ConfigContext.Provider>
    </MotionProvider>
  )
}
