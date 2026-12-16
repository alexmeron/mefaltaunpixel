import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { MagmaSpinner, MagmaStepper, Slider, Switch, Tabs, tokens } from './ui'
import { TooltipDemo } from './demos/TooltipDemo'
import styles from './MagmaCover.module.css'

const ITEMS = ['Overview', 'Activity', 'Settings'].map((label, i) => ({ value: String(i), label }))
type Theme = 'light' | 'dark'
// Follows the portfolio's theme toggle, like the Magma pages do.
const readTheme = (): Theme => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light')
const subscribeTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

/** Cover of the Magma card in Projects: real Magma components on a neutral board, light or dark with the site, no accent colour. */
export default function MagmaCover() {
  const [step, setStep] = useState(0)
  const board = useRef<HTMLDivElement>(null)
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => 'light' as Theme)

  // The tooltips are played too: hover a few tools one after another, the way a person scans a toolbar.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const buttons = [...(board.current?.querySelectorAll<HTMLElement>('button[aria-pressed]') ?? [])]
    if (!buttons.length) return
    let stopped = false
    const wait = (ms: number) => new Promise<void>((res) => window.setTimeout(res, ms))
    const fire = (el: HTMLElement | undefined, type: 'pointerover' | 'pointerout') => el?.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: 'mouse' }))
    ;(async () => {
      await wait(1500)
      while (!stopped) {
        for (const i of [0, 2, 4, 1]) {
          fire(buttons[i], 'pointerover'); await wait(1300); fire(buttons[i], 'pointerout'); await wait(250)
          if (stopped) return
        }
        await wait(900)
      }
    })()
    return () => { stopped = true; buttons.forEach((b) => fire(b, 'pointerout')) }
  }, [])

  // The slider is played like a person would: hover (the guides appear), press the thumb, drag across, let go, leave.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const track = board.current?.querySelector<HTMLElement>('[role="slider"]')
    if (!track) return
    let stopped = false
    const wait = (ms: number) => new Promise<void>((res) => window.setTimeout(res, ms))
    const fire = (type: string, f: number, buttons = 1) => {
      const box = track.getBoundingClientRect()
      track.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 91, pointerType: 'mouse', button: 0, buttons, clientX: box.left + box.width * f, clientY: box.top + box.height / 2 }))
    }
    ;(async () => {
      await wait(900)
      while (!stopped) {
        const now = +(track.getAttribute('aria-valuenow') ?? 0), min = +(track.getAttribute('aria-valuemin') ?? 0), max = +(track.getAttribute('aria-valuemax') ?? 100)
        const home = (now - min) / ((max - min) || 1)
        fire('pointerover', home, 0)
        await wait(800)
        if (stopped) break
        fire('pointerdown', home)
        let from = home
        for (const to of [0.88, 0.22, 0.64]) {
          for (let n = 1; n <= 26 && !stopped; n++) { fire('pointermove', from + ((to - from) * n) / 26); await wait(24) }
          from = to
          await wait(450)
        }
        fire('pointerup', from, 0)
        await wait(600)
        track.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, pointerId: 91, pointerType: 'mouse' }))
        await wait(1400)
      }
    })()
    return () => { stopped = true }
  }, [])

  // A slow loop: one move at a time. Still under reduced motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setStep((s) => s + 1), 2200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className={`${tokens.tokens} ${styles.cover}`} data-mg-theme={theme} aria-hidden inert>
      <div className={styles.grid} />
      <div ref={board} className={styles.board}>
        <div className={`${styles.tile} ${styles.wide} ${styles.tabsTile}`}>
          <Tabs variant="pill" aria-label="Magma" items={ITEMS} value={String(step % 3)} />
        </div>
        <div className={`${styles.tile} ${styles.wide} ${styles.slide}`}>
          <Slider label="Opacity" unit="%" defaultValue={64} />
        </div>
        <div className={`${styles.tile} ${styles.wide} ${styles.tools}`}>
          <TooltipDemo />
        </div>
        <div className={styles.row}>
          <div className={styles.tile}><Switch size="lg" aria-label="Magma" checked={step % 2 === 0} /></div>
          <div className={styles.tile}><MagmaSpinner size="lg" /></div>
          <div className={styles.tile}><MagmaStepper size="sm" className={styles.fit} label="Count" decrementLabel="Remove" incrementLabel="Add" /></div>
        </div>
      </div>
    </div>
  )
}
