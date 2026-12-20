import { animate, AnimatePresence, motion, useIsPresent, usePresence } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useCardLoop } from '../cardLoop'
import { tokens } from '../ui'
import { SCENES, type Scene } from './scenes'
import styles from './Film.module.css'

const EASE = [0.16, 1, 0.3, 1] as const
const INTRO_MS = 2800

type Step = { kind: 'intro' } | { kind: 'outro' } | { kind: 'scene'; scene: Scene; n: number }
const STEPS: Step[] = [{ kind: 'intro' }, ...SCENES.map((scene, n): Step => ({ kind: 'scene', scene, n })), { kind: 'outro' }]
const duration = (s: Step) => (s.kind === 'intro' ? INTRO_MS : s.kind === 'outro' ? Infinity : s.scene.hold)

/** The Magma mark, drawn in: the tile pops, the circle traces itself, the wave fills. */
function Mark() {
  return (
    <svg className={styles.mark} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-label="Magma">
      <motion.rect width="32" height="32" rx="9" fill="#29292D" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease: EASE }} style={{ transformOrigin: '16px 16px' }} />
      <motion.circle cx="16" cy="16" r="10.5" fill="none" stroke="#FFFFFF" strokeWidth="1.5" initial={{ pathLength: 0, rotate: -90 }} animate={{ pathLength: 1, rotate: 0 }} transition={{ duration: 0.9, delay: 0.25, ease: EASE }} style={{ transformOrigin: '16px 16px' }} />
      <motion.path d="M5.5 16 C9.5 16 10.5 12 14 14 C18 16 19.5 20 26.5 16 A10.5 10.5 0 0 1 5.5 16Z" fill="#FFFFFF" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.7, ease: EASE }} />
    </svg>
  )
}

/** Logo and the word side by side, the word's letters rising one after another. */
function Lockup({ tagline }: { tagline?: string }) {
  return (
    <motion.div className={styles.title} exit={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }} transition={{ duration: 0.5 }}>
      <div className={styles.lockup}>
        <Mark />
        <h1 aria-label="Magma">
          {'Magma'.split('').map((c, i) => (
            <motion.span key={i} initial={{ opacity: 0, y: '0.5em', filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.8, delay: 0.55 + i * 0.06, ease: EASE }}>{c}</motion.span>
          ))}
        </h1>
      </div>
      {tagline && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.2, ease: EASE }}>{tagline}</motion.p>}
    </motion.div>
  )
}

/**
 * Turns, zooms and blurs a component in and out. The component is mounted upright and measured before the entrance
 * is applied (a layout effect, before the first paint), so its physics never measure a rotated or scaled layout.
 */
function Entrance({ from, children }: { from: Scene['from']; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [present, safeToRemove] = usePresence()

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const controls = animate(
      el,
      { opacity: [0, 1], x: [from.x, 0], y: [from.y, 0], rotate: [from.rotate, 0], scale: [from.scale, 1], filter: ['blur(14px)', 'blur(0px)'] },
      { duration: 1.1, ease: EASE },
    )
    return () => controls.stop()
  }, [from])

  useEffect(() => {
    if (present) return
    const el = ref.current
    if (!el) { safeToRemove?.(); return }
    const controls = animate(el, { opacity: 0, x: -from.x * 0.5, y: -40, rotate: -from.rotate * 0.6, scale: 1.18, filter: 'blur(16px)' }, { duration: 0.7, ease: EASE })
    controls.then(() => safeToRemove?.())
    return () => controls.stop()
  }, [present, from, safeToRemove])

  return <div ref={ref} style={{ opacity: 0 }}>{children}</div>
}

/** The component, played by the same scripted gestures as its gallery card; they stop the moment it starts to leave. */
function Playing({ scene }: { scene: Scene }) {
  const card = useRef<HTMLDivElement>(null)
  const present = useIsPresent()
  useCardLoop(scene.id, card, 3, true, present)
  return (
    <div ref={card} className={styles.card} style={{ width: scene.width }}>
      <div data-stage className={styles.inner}>{scene.node}</div>
    </div>
  )
}

function SceneView({ scene, n }: { scene: Scene; n: number }) {
  return (
    <motion.div className={styles.layer} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <Entrance from={scene.from}><Playing scene={scene} /></Entrance>
      <motion.div className={styles.caption} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.7, delay: 0.5, ease: EASE }}>
        <span className={styles.index}>{String(n + 1).padStart(2, '0')} / {String(SCENES.length).padStart(2, '0')}</span>
        <strong>{scene.name}</strong>
        <span className={styles.tagline}>{scene.tagline}</span>
      </motion.div>
    </motion.div>
  )
}

/**
 * The directed presentation, always dark: the Magma intro, then each component enters, plays by itself and leaves,
 * then the closing card. Space starts it (so the recording can begin first), R restarts; ?autoplay=1 starts at once.
 */
export function Film({ autoplay }: { autoplay: boolean }) {
  const [i, setI] = useState(autoplay ? 0 : -1)
  const step = STEPS[i]

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space') { e.preventDefault(); setI((n) => (n < 0 ? 0 : n)) }
      if (e.key === 'r' || e.key === 'R') setI(0)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!step) return
    const ms = duration(step)
    if (!Number.isFinite(ms)) return
    const id = window.setTimeout(() => setI((n) => n + 1), ms)
    return () => window.clearTimeout(id)
  }, [i, step])

  return (
    <div className={`${tokens.tokens} ${styles.stage}`} data-mg-theme="dark">
      <div className={styles.grid} />
      <AnimatePresence mode="wait">
        {i < 0 && <motion.p key="wait" className={styles.wait} initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} exit={{ opacity: 0 }}>Press Space to start</motion.p>}
        {step?.kind === 'intro' && <div key="intro" className={styles.layer}><Lockup tagline="A motion design system" /></div>}
        {step?.kind === 'scene' && <SceneView key={step.scene.id} scene={step.scene} n={step.n} />}
        {step?.kind === 'outro' && <div key="outro" className={styles.layer}><Lockup tagline="Interfaces that behave like liquid." /></div>}
      </AnimatePresence>
    </div>
  )
}
