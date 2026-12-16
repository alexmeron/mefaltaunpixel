import { useEffect, type RefObject } from 'react'

/**
 * Ambient motion for the gallery cards: each demo plays itself in a loop, driving the real component
 * through its own DOM (clicks, typing, hover). It stops the moment someone touches the card, resumes after
 * a pause, and only runs while the card is on screen. Never runs with reduced motion.
 */
type Wait = (ms: number) => Promise<void>
type Script = (stage: HTMLElement, wait: Wait) => Promise<void>
interface Loop { script: Script; cleanup?: (stage: HTMLElement) => void }

const $ = <T extends Element = HTMLElement>(root: Element, sel: string) => root.querySelector<T>(sel)
const $$ = <T extends Element = HTMLElement>(root: Element, sel: string) => [...root.querySelectorAll<T>(sel)]
/** When the script last acted: the focus a component takes in answer to it is not a person touching the card. */
let drove = 0
const click = (el?: Element | null) => { drove = performance.now(); (el as HTMLElement | null)?.click() }
const setInput = (el: HTMLInputElement, value: string) => {
  drove = performance.now()
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(el, value)
  el.dispatchEvent(new Event('input', { bubbles: true }))
}
const pointer = (el: Element | undefined, type: 'pointerover' | 'pointerout') =>
  el?.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: 'mouse' }))

/** Press a stepper button with Enter, held for `hold` ms (a short tap by default). */
const press = (el: Element, hold = 90) => {
  drove = performance.now()
  el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }))
  window.setTimeout(() => el.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', bubbles: true, cancelable: true })), hold)
}

const TYPED ='pixel@mefaltaunpixel.es'
const LOOPS: Record<string, Loop> = {
  input: {
    script: async (s, wait) => {
      const i = $<HTMLInputElement>(s, 'input')
      if (!i) return
      const text = TYPED
      for (let n = 1; n <= text.length; n++) { setInput(i, text.slice(0, n)); await wait(85) }
      await wait(1600)
      setInput(i, '')
      await wait(900)
    },
    // Stopped mid-typing (hover, scroll away): drop the half-typed text, but never a person's own.
    cleanup: (s) => {
      const i = $<HTMLInputElement>(s, 'input')
      if (i && i.value && TYPED.startsWith(i.value)) setInput(i, '')
    },
  },
  // Flood: press, let it fill, succeed and reset by itself before pressing again.
  button: {
    script: async (s, wait) => { click($(s, 'button')); await wait(7500) },
  },
  checkbox: {
    script: async (s, wait) => {
      // The Magma checkbox is a native input, hidden behind its liquid box.
      for (const c of $$(s, 'input[type="checkbox"]')) { click(c); await wait(650) }
      await wait(900)
    },
  },
  switch: { script: async (s, wait) => { click($(s, '[role="switch"]')); await wait(1700) } },
  slider: {
    script: async (s, wait) => {
      // Recreates a person: hover (guides appear), press the thumb, drag across, release, leave.
      const t = $(s, '[role="slider"]')
      if (!t) return
      const box = t.getBoundingClientRect()
      const at = (f: number) => ({ clientX: box.left + box.width * f, clientY: box.top + box.height / 2 })
      const fire = (type: string, f: number, buttons = 1) => {
        drove = performance.now()
        t.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 77, pointerType: 'mouse', button: 0, buttons, ...at(f) }))
      }
      const now = +(t.getAttribute('aria-valuenow') ?? 0), min = +(t.getAttribute('aria-valuemin') ?? 0), max = +(t.getAttribute('aria-valuemax') ?? 100)
      const home = (now - min) / ((max - min) || 1)
      fire('pointerover', home, 0)
      await wait(700)
      fire('pointerdown', home)
      const path = [0.9, 0.2, home]
      let from = home
      for (const to of path) {
        for (let n = 1; n <= 24; n++) { fire('pointermove', from + ((to - from) * n) / 24); await wait(22) }
        from = to
        await wait(350)
      }
      fire('pointerup', home, 0)
      await wait(500)
      t.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, pointerId: 77, pointerType: 'mouse' }))
      await wait(900)
    },
    cleanup: (s) => {
      const t = $(s, '[role="slider"]')
      if (!t) return
      const up = (type: string) => t.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 77, pointerType: 'mouse' }))
      up('pointercancel'); up('pointerout')
    },
  },
  stepper: {
    script: async (s, wait) => {
      const [minus, plus] = $$(s, 'button')
      if (!minus || !plus) return
      for (let i = 0; i < 3; i++) { press(plus); await wait(650) }
      press(plus, 1100); await wait(1500)
      for (let i = 0; i < 2; i++) { press(minus); await wait(650) }
      press(minus, 900); await wait(1300)
    },
  },
  tabs: {
    script: async (s, wait) => { for (const t of $$(s, '[role="tab"]')) { click(t); await wait(1300) } },
  },
  tooltip: {
    script: async (s, wait) => {
      const b = $$(s, 'button[aria-pressed]')
      for (const i of [0, 1, 2, 5, 6, 3]) {
        pointer(b[i], 'pointerover')
        await wait(1100)
        pointer(b[i], 'pointerout')
        await wait(i === 6 ? 700 : 120)
      }
    },
    cleanup: (s) => $$(s, 'button[aria-pressed]').forEach((b) => pointer(b, 'pointerout')),
  },
  calendar: {
    script: async (s, wait) => {
      const day = (n: string) => $$(s, 'button[data-date]:not([data-outside])').find((b) => b.textContent === n)
      for (const [a, b] of [['6', '12'], ['17', '24'], ['9', '15']]) { click(day(a)); await wait(700); click(day(b)); await wait(1800) }
    },
  },
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useCardLoop(id: string, card: RefObject<HTMLElement | null>, index: number, paused = false) {
  useEffect(() => {
    const el = card.current
    const loop = LOOPS[id]
    const stage = el?.querySelector<HTMLElement>('[data-stage]')
    if (!el || !loop || !stage || reduced() || paused) return

    let ctrl: AbortController | null = null
    let visible = false
    let touched = false
    let resume = 0
    let start = 0

    const wait = (signal: AbortSignal): Wait => (ms) => new Promise((res, rej) => {
      const t = window.setTimeout(res, ms)
      signal.addEventListener('abort', () => { clearTimeout(t); rej(new DOMException('abort', 'AbortError')) }, { once: true })
    })
    // Only undo what the loop itself left behind: a menu the user just opened must stay open.
    const stop = () => { if (!ctrl) return; ctrl.abort(); ctrl = null; loop.cleanup?.(stage) }
    const run = () => {
      if (ctrl || !visible || touched || document.hidden) return
      const c = (ctrl = new AbortController())
      const w = wait(c.signal)
      ;(async () => {
        try { await w((index % 5) * 450); while (!c.signal.aborted) { await loop.script(stage, w); await w(400) } } catch { /* stopped */ }
      })()
    }
    const touch = () => { touched = true; window.clearTimeout(resume); stop() }
    const release = () => { window.clearTimeout(resume); resume = window.setTimeout(() => { touched = false; run() }, 2500) }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start = window.setTimeout(run, 300); else { window.clearTimeout(start); stop() }
    }, { threshold: 0.5 })
    io.observe(el)
    const onVis = () => (document.hidden ? stop() : run())
    el.addEventListener('pointerenter', touch)
    const onFocus = () => { if (performance.now() - drove > 800) touch() }
    el.addEventListener('focusin', onFocus)
    el.addEventListener('pointerleave', release)
    el.addEventListener('focusout', release)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io.disconnect(); window.clearTimeout(resume); window.clearTimeout(start); stop()
      el.removeEventListener('pointerenter', touch); el.removeEventListener('focusin', onFocus)
      el.removeEventListener('pointerleave', release); el.removeEventListener('focusout', release)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [id, card, index, paused])
}
