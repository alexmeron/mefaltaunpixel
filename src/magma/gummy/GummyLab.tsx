import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type PointerEvent } from 'react'
import { InspectorPanel, InspectorSection } from '../inspector'
import { Slider, scope } from '../ui'
import type { GummyLive } from './GummyScene'
import styles from './GummyLab.module.css'
import { useLanguage } from '../../context/LanguageContext'

// Three.js only ever loads from here, and only once the section is near the viewport.
const GummyScene = lazy(() => import('./GummyScene'))

const copy = {
  en: { title: 'Gummy Lab', desc: 'A little experiment in shape, material and motion.', panel: 'Properties', viewer: 'Interactive 3D gummy bear. Drag to rotate.', noGl: '3D preview is not available on this device.', loading: 'Loading…',
    scale: 'Scale', rotation: 'Rotation', squish: 'Squish', transparency: 'Transparency', roughness: 'Roughness', hue: 'Hue' },
  es: { title: 'Gummy Lab', desc: 'Un pequeño experimento de forma, material y movimiento.', panel: 'Propiedades', viewer: 'Osito de gominola 3D interactivo. Arrastra para girarlo.', noGl: 'La vista 3D no está disponible en este dispositivo.', loading: 'Cargando…',
    scale: 'Escala', rotation: 'Rotación', squish: 'Aplastar', transparency: 'Transparencia', roughness: 'Rugosidad', hue: 'Tono' },
}

const DEFAULTS = { scale: 100, rotation: 15, squish: 0, transparency: 65, roughness: 22, hue: 15 }
type Values = typeof DEFAULTS

const subscribeTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}
const readTheme = () => document.documentElement.getAttribute('data-theme') ?? 'light'

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

const wrap = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180

// Damped spring for the squish release: underdamped on purpose, so the gummy wobbles before it settles.
const STIFFNESS = 210
const DAMPING = 11

export function GummyLab() {
  
  const { language } = useLanguage()
  const t = copy[language]
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => 'light')

  const [values, setValues] = useState<Values>(DEFAULTS)
  const set = <K extends keyof Values>(key: K) => (value: number | [number, number]) =>
    setValues((v) => ({ ...v, [key]: value as number }))

  const rootRef = useRef<HTMLElement>(null)
  const viewerRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [webgl] = useState(() => (typeof document === 'undefined' ? true : hasWebGL()))
  const [background, setBackground] = useState('#1a1a1c')

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '300px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // The scene background is the card surface, read from the same token the card uses.
  useEffect(() => {
    const el = viewerRef.current
    if (!el) return
    setBackground(getComputedStyle(el).backgroundColor)
  }, [theme])

  const spring = useRef({ active: false, x: 0, v: 0, raf: 0, last: 0 })
  const live = useRef<GummyLive>({ ...DEFAULTS })
  const invalidateRef = useRef<(() => void) | null>(null)
  useEffect(() => {
    live.current = { ...live.current, ...values, squish: spring.current.active ? live.current.squish : values.squish }
    invalidateRef.current?.()
  }, [values])

  // ---- Squish release: spring back to zero, in sync with the slider -----------------------------
  const stopSpring = useCallback(() => {
    cancelAnimationFrame(spring.current.raf)
    spring.current.active = false
  }, [])
  useEffect(() => stopSpring, [stopSpring])

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const releaseSquish = () => {
    const s = spring.current
    if (s.active) return
    if (values.squish === 0) return
    if (reduced()) {
      live.current.squish = 0
      setValues((v) => ({ ...v, squish: 0 }))
      invalidateRef.current?.()
      return
    }
    s.active = true
    s.x = values.squish
    s.v = 0
    s.last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min((now - s.last) / 1000, 1 / 30)
      s.last = now
      // Fixed substeps keep the integration stable.
      const steps = Math.max(1, Math.ceil(dt / (1 / 240)))
      for (let i = 0; i < steps; i++) {
        const h = dt / steps
        s.v += (-STIFFNESS * s.x - DAMPING * s.v) * h
        s.x += s.v * h
      }
      const done = Math.abs(s.x) < 0.05 && Math.abs(s.v) < 0.4
      if (done) { s.x = 0; s.v = 0 }
      live.current.squish = s.x
      invalidateRef.current?.()
      const shown = Math.round(s.x)
      setValues((v) => (v.squish === shown ? v : { ...v, squish: shown }))
      if (done) { s.active = false; return }
      s.raf = requestAnimationFrame(tick)
    }
    s.raf = requestAnimationFrame(tick)
  }

  // ---- Drag to rotate; stays in sync with the Rotation slider -----------------------------------
  const drag = useRef<{ id: number; x: number; rotation: number } | null>(null)
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { id: e.pointerId, x: e.clientX, rotation: values.rotation }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const next = Math.round(wrap(d.rotation + (e.clientX - d.x) * 0.6))
    setValues((v) => (v.rotation === next ? v : { ...v, rotation: next }))
  }
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id === e.pointerId) drag.current = null
  }

  const reset = () => {
    stopSpring()
    live.current = { ...DEFAULTS }
    setValues(DEFAULTS)
    invalidateRef.current?.()
  }

  const fallback = useMemo(() => <p className={styles.note}>{t.noGl}</p>, [t.noGl])

  return (
    <section ref={rootRef} className={styles.section} aria-labelledby="gummy-title">
      <header className={styles.head}>
        <h3 id="gummy-title" className={styles.title}>{t.title}</h3>
        <p className={styles.desc}>{t.desc}</p>
      </header>

      <div className={styles.layout}>
        <div
          ref={viewerRef}
          className={styles.viewer}
          role="img"
          aria-label={t.viewer}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          {!webgl ? fallback : near ? (
            <Suspense fallback={<p className={styles.note}>{t.loading}</p>}>
              <GummyScene live={live} invalidateRef={invalidateRef} background={background} />
            </Suspense>
          ) : null}
        </div>

        <InspectorPanel title={t.panel} onReset={reset}>
          <InspectorSection>
            <Slider lockable label={t.scale} unit="%" min={50} max={150} step={1} value={values.scale} onValueChange={set('scale')} />
            <Slider lockable variant="bipolar" label={t.rotation} unit="°" min={-180} max={180} step={1} value={values.rotation} onValueChange={set('rotation')} />
            <div
              className={scope.scope}
              onPointerDownCapture={stopSpring}
              onKeyDownCapture={stopSpring}
              onPointerUp={releaseSquish}
              onPointerCancel={releaseSquish}
              onKeyUp={releaseSquish}
            >
              <Slider
                lockable
                variant="bipolar"
                label={t.squish}
                unit="%"
                min={-100}
                max={100}
                step={1}
                value={values.squish}
                onValueChange={(v) => {
                  live.current.squish = v as number
                  set('squish')(v)
                }}
              />
            </div>
            <Slider lockable label={t.transparency} unit="%" min={0} max={100} step={1} value={values.transparency} onValueChange={set('transparency')} />
            <Slider lockable label={t.roughness} unit="%" min={0} max={100} step={1} value={values.roughness} onValueChange={set('roughness')} />
            <Slider lockable label={t.hue} unit="°" min={0} max={360} step={1} value={values.hue} onValueChange={set('hue')} />
          </InspectorSection>
        </InspectorPanel>
      </div>
    </section>
  )
}
