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
  rating: {
    // Hovers across the stars and confirms a few scores, like a person would: preview first, then a click.
    script: async (s, wait) => {
      const cv = $<HTMLCanvasElement>(s, 'canvas')
      if (!cv) return
      const fire = (type: string, x: number) => {
        drove = performance.now()
        const b = cv.getBoundingClientRect()
        cv.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 1, pointerType: 'mouse', button: 0, clientX: x, clientY: b.top + b.height / 2 }))
      }
      const xOf = (score: number) => { const b = cv.getBoundingClientRect(); return b.left + (20 + 60 * (score - 0.25)) / 340 * b.width }
      let at = xOf(3.5)
      for (const score of [5, 2.5, 4, 1.5, 3.5]) {
        const to = xOf(score)
        for (let k = 1; k <= 14; k++) { fire('pointermove', at + (to - at) * k / 14); await wait(28) }
        at = to
        await wait(320)
        fire('pointerdown', to); fire('pointerup', to); cv.blur()
        await wait(1500)
      }
    },
    cleanup: (s) => { const cv = $(s, 'canvas'); if (cv) { drove = performance.now(); cv.dispatchEvent(new PointerEvent('pointerleave', { pointerId: 1, pointerType: 'mouse' })) } },
  },
  pagination: {
    // Walks the pages the way a person would: jumps, steps, a step back, and home again.
    script: async (s, wait) => {
      const stage = $(s, '[role="group"]')
      if (!stage) return
      const arrows = () => $$(stage, ':scope > button')
      const page = (n: string) => click($$(stage, ':scope > div button').find((b) => b.textContent === n))
      page('4'); await wait(900)
      for (let i = 0; i < 5; i++) { click(arrows()[1]); await wait(i < 2 ? 650 : 480) }
      click(arrows()[0]); await wait(600)
      click(arrows()[0]); await wait(900)
      page('1'); await wait(1100)
      click(arrows()[1]); await wait(1400)
    },
  },
  // Runs along the faces (each rises, the tooltip follows), opens the group, visits the two new ones and closes it again.
  avatar: {
    script: async (s, wait) => {
      const faces = () => $$(s, 'button[aria-pressed]:not([disabled]), button[aria-label]:not([aria-expanded]):not([disabled])')
      const more = () => $(s, 'button[aria-expanded]')
      const over = async (i: number, ms: number) => { const b = faces()[i]; pointer(b, 'pointerover'); await wait(ms); pointer(b, 'pointerout') }
      for (const i of [0, 1, 2, 3]) await over(i, 650)
      await wait(300)
      click(more()); await wait(1100)
      for (const i of [4, 5]) await over(i, 800)
      await wait(300)
      click(more()); await wait(1400)
    },
    cleanup: (s) => {
      $$(s, 'button[aria-label]').forEach((b) => pointer(b, 'pointerout'))
      const m = $(s, 'button[aria-expanded="true"]'); if (m) click(m)
    },
  },
  // Opens the surface, lets the caption settle, closes it again.
  activity: {
    // Open, hold two seconds, close, move to the next formation (the demo listens); after the last, back to the first.
    script: async (s, wait) => {
      const b = $(s, 'button[aria-expanded]')
      click(b); await wait(2200)
      click(b); await wait(900)
      b?.dispatchEvent(new CustomEvent('activity-next', { bubbles: true }))
      await wait(700)
    },
    cleanup: (s) => { const b = $(s, 'button[aria-expanded="true"]'); if (b) click(b) },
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

/**
 * Loops only the showcase plays. They differ from the gallery's in two ways: they are quicker, and they leave the
 * component in its expressive state (guides showing, last tooltip open) because the scene ends while it is still on.
 */
const SHOWCASE_LOOPS: Record<string, Loop> = {
  // The first tab is already selected, so clicking it would show nothing: go straight to the next ones and stop on the last. One lap: 3.3 s.
  tabs: {
    script: async (s, wait) => { const tabs = $$(s, '[role="tab"]'); for (const i of [1, 2, 3]) { click(tabs[i]); await wait(1100) } },
  },
  // Every slider in turn: hover (the guides appear), press the thumb, drag twice, let go. The last one keeps its
  // guides. One lap with three sliders: 7.3 s.
  slider: {
    script: async (s, wait) => {
      const paths = [[0.9, 0.35], [0.8, 0.3], [0.2, 0.7]]
      const thumbs = $$(s, '[role="slider"]')
      for (let k = 0; k < thumbs.length; k++) {
        const t = thumbs[k]!
        const box = t.getBoundingClientRect()
        const fire = (type: string, f: number, buttons = 1) => {
          drove = performance.now()
          t.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 77, pointerType: 'mouse', button: 0, buttons, clientX: box.left + box.width * f, clientY: box.top + box.height / 2 }))
        }
        const now = +(t.getAttribute('aria-valuenow') ?? 0), min = +(t.getAttribute('aria-valuemin') ?? 0), max = +(t.getAttribute('aria-valuemax') ?? 100)
        let from = (now - min) / ((max - min) || 1)
        fire('pointerover', from, 0)
        await wait(450)
        fire('pointerdown', from)
        for (const to of paths[k % paths.length]!) {
          for (let n = 1; n <= 24; n++) { fire('pointermove', from + ((to - from) * n) / 24); await wait(22) }
          from = to
          await wait(300)
        }
        fire('pointerup', from, 0)
        await wait(250)
        if (k < thumbs.length - 1) { t.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, pointerId: 77, pointerType: 'mouse' })); await wait(100) }
      }
    },
  },
  // A range, two months forward (the month slides), another range there, two months back, a last range. One lap: 9.3 s.
  calendar: {
    script: async (s, wait) => {
      const day = (n: string) => $$(s, 'button[data-date]:not([data-outside])').find((b) => b.textContent === n)
      const nav = (label: string) => $(s, `button[aria-label="${label}"]`)
      const range = async (a: string, b: string, rest: number) => { click(day(a)); await wait(600); click(day(b)); await wait(rest) }
      await range('6', '12', 1200)
      for (let i = 0; i < 2; i++) { click(nav('Next month')); await wait(900) }
      await range('10', '18', 1200)
      for (let i = 0; i < 2; i++) { click(nav('Previous month')); await wait(900) }
      await range('17', '24', 1500)
    },
  },
  // Every tool in turn, 0.75 s each; the last tooltip stays open. One lap: n x 0.85 s - 0.1 s.
  tooltip: {
    script: async (s, wait) => {
      const tools = $$(s, 'button[aria-pressed]')
      for (let i = 0; i < tools.length; i++) {
        pointer(tools[i], 'pointerover')
        await wait(750)
        if (i < tools.length - 1) { pointer(tools[i], 'pointerout'); await wait(100) }
      }
      await wait(700)
    },
  },
  // The table the way a person uses it: hover two avatars, tick two rows, drag a row down and back, untick. One lap: 8.3 s.
  table: {
    script: async (s, wait) => {
      const avatars = $$(s, 'span[tabindex="0"][aria-label]')
      for (const a of [avatars[0], avatars[3]]) { pointer(a, 'pointerover'); await wait(800); pointer(a, 'pointerout'); await wait(200) }
      const boxes = $$(s, 'input[type="checkbox"]')
      for (const i of [0, 4]) { click(boxes[i]); await wait(600) }
      await wait(1000)
      const drag = async (from: number, rows: number) => {
        const grips = $$(s, '[data-grip]')
        const g = grips[from], next = grips[from + Math.sign(rows)]
        if (!g || !next) return
        const a = g.getBoundingClientRect()
        const total = (next.getBoundingClientRect().top - a.top) * Math.abs(rows)
        const x = a.left + a.width / 2, y = a.top + a.height / 2
        const fire = (type: string, dy: number, buttons = 1) => {
          drove = performance.now()
          g.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 55, pointerType: 'mouse', button: 0, buttons, clientX: x, clientY: y + dy }))
        }
        fire('pointerdown', 0)
        for (let n = 1; n <= 16; n++) { fire('pointermove', (total * n) / 16); await wait(16) }
        await wait(150)
        fire('pointerup', total, 0)
        await wait(700)
      }
      await drag(0, 2)
      await drag(2, -2)
      for (const i of [4, 0]) { click(boxes[i]); await wait(500) }
      await wait(900)
    },
  },
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useCardLoop(id: string, card: RefObject<HTMLElement | null>, index: number, showcase = false, enabled = true, startDelay?: number) {
  useEffect(() => {
    const el = card.current
    const loop = (showcase && SHOWCASE_LOOPS[id]) || LOOPS[id]
    const stage = el?.querySelector<HTMLElement>('[data-stage]')
    if (!el || !loop || !stage || reduced() || !enabled) return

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
        try { await w(startDelay ?? (index % 5) * 450); while (!c.signal.aborted) { await loop.script(stage, w); await w(400) } } catch { /* stopped */ }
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
  }, [id, card, index, showcase, enabled, startDelay])
}
