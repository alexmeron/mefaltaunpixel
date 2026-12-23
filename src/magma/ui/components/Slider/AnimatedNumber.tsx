import { animate, useMotionValue, useMotionValueEvent, type MotionValue } from 'motion/react'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { useEvent } from '../_internal/useEvent'
import { formatNumber } from './formatNumber'
import styles from './Slider.module.css'

const SPRING = { type: 'spring', visualDuration: 0.22, bounce: 0.08 } as const
/** A digit never travels more than this many positions, so fast drags do not pile up animations. */
const MAX_TRAVEL = 3

const mod = (n: number, m: number) => ((n % m) + m) % m

/** One column of the odometer. Driven imperatively: no React render per frame. */
function Digit({ digit, reduced, register }: { digit: number; reduced: boolean; register: (api: DigitApi | null) => void }) {
  const position = useMotionValue(digit)
  const target = useRef(digit)
  const upper = useRef<HTMLSpanElement>(null)
  const lower = useRef<HTMLSpanElement>(null)
  const stack = useRef<HTMLSpanElement>(null)

  const paint = useCallback((p: number) => {
    const whole = Math.floor(p)
    if (upper.current) upper.current.textContent = String(mod(whole, 10))
    if (lower.current) lower.current.textContent = String(mod(whole + 1, 10))
    if (stack.current) stack.current.style.transform = `translateY(${-(p - whole) * 50}%)`
  }, [])
  // The column registers once. `register` is a new closure each render and `reduced` can change, so both go through events.
  const registerColumn = useEvent(register)
  const roll = useEvent((next: number, direction: number) => {
    if (mod(target.current, 10) === next) return
    // Roll in the direction of the change, even across 9 -> 0.
    const delta = direction >= 0 ? mod(next - target.current, 10) : -mod(target.current - next, 10)
    target.current += delta
    if (reduced) return void position.jump(target.current)
    // Cap the travel so quick drags never queue a long roll.
    if (Math.abs(target.current - position.get()) > MAX_TRAVEL) position.jump(target.current - Math.sign(delta) * MAX_TRAVEL)
    animate(position, target.current, SPRING)
  })
  useLayoutEffect(() => {
    paint(position.get())
    registerColumn({ set: roll })
    return () => registerColumn(null)
  }, [paint, position, registerColumn, roll])
  useMotionValueEvent(position, 'change', paint)

  return (
    <span className={styles.digit}>
      <span ref={stack} className={styles.digitStack}>
        <span ref={upper} />
        <span ref={lower} />
      </span>
    </span>
  )
}

interface DigitApi { set: (digit: number, direction: number) => void }

interface AnimatedNumberProps {
  source: MotionValue<number>
  decimals: number
  reduced: boolean
}

/** A precision counter: every digit rolls on its own, up when the value grows and down when it shrinks. */
export function AnimatedNumber({ source, decimals, reduced }: AnimatedNumberProps) {
  const [text, setText] = useState(() => formatNumber(source.get(), decimals))
  const columns = useRef(new Map<number, DigitApi>())
  const previous = useRef(source.get())
  // The "shape" (which characters are digits) only changes when the length or the sign changes.
  const shape = (t: string) => t.replace(/\d/g, '#')
  const currentShape = useRef(shape(text))

  useMotionValueEvent(source, 'change', (value) => {
    const next = formatNumber(value, decimals)
    const direction = Math.sign(value - previous.current)
    previous.current = value
    if (shape(next) !== currentShape.current) {
      currentShape.current = shape(next)
      setText(next)
      return
    }
    ;[...next].forEach((char, i) => {
      if (/\d/.test(char)) columns.current.get(i)?.set(Number(char), direction)
    })
  })

  return (
    <span className={styles.number} aria-hidden>
      {[...text].map((char, i) =>
        /\d/.test(char) ? (
          // Keyed by the shape, so a change in length rebuilds the columns at the right digits.
          <Digit
            key={`${shape(text)}-${i}`}
            digit={Number(char)}
            reduced={reduced}
            register={(api) => (api ? columns.current.set(i, api) : columns.current.delete(i))}
          />
        ) : (
          <span key={`${shape(text)}-${i}`} className={styles.glyph}>{char}</span>
        ),
      )}
    </span>
  )
}
