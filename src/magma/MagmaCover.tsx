import { useEffect, useState } from 'react'
import { Slider, Switch, Tabs, tokens } from './ui'
import styles from './MagmaCover.module.css'

const ITEMS = ['Overview', 'Activity', 'Settings'].map((label, i) => ({ value: String(i), label }))
/** Slider values the cover walks through. */
const LEVELS = [64, 22, 88, 41]

/** Cover of the Magma card in Projects: the real Switch, Slider and Tabs, always dark, always in the Magma accent. */
export default function MagmaCover() {
  const [step, setStep] = useState(0)

  // A slow loop: one move at a time. Still under reduced motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setStep((s) => s + 1), 2200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className={`${tokens.tokens} ${styles.cover}`} data-mg-theme="dark" aria-hidden inert>
      <div className={styles.stack}>
        <Tabs variant="pill" accent aria-label="Magma" items={ITEMS} value={String(step % 3)} />
        <div className={styles.slider}>
          <Slider accent label="Opacity" unit="%" value={LEVELS[step % LEVELS.length]} />
        </div>
        <div className={styles.switch}><Switch size="xl" accent aria-label="Magma" checked={step % 2 === 0} /></div>
      </div>
    </div>
  )
}
