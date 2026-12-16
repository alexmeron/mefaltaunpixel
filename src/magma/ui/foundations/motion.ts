import type { Transition } from 'motion/react'

/** Spring presets. Tune here; components never inline spring values. */
export const spring = {
  fast: { type: 'spring', visualDuration: 0.15, bounce: 0.1 },
  default: { type: 'spring', visualDuration: 0.25, bounce: 0.15 },
  smooth: { type: 'spring', visualDuration: 0.35, bounce: 0.1 },
  elastic: { type: 'spring', visualDuration: 0.35, bounce: 0.25 },
} as const satisfies Record<string, Transition>

/** Per-component choices built from the presets above. */
export const motionTokens = {
  buttonPress: { scale: 0.97, transition: spring.fast },
  switchThumb: spring.default,
  sliderClick: spring.default,
  sliderSettle: spring.fast,
  sliderRelease: spring.elastic,
  sliderHandle: spring.fast,
} as const
