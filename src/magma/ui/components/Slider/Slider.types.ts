import type { MotionMode } from '../../foundations/motionMode'
import type { Ref } from 'react'
import type { WithNative } from '../_internal/props'

export type SliderVariant = 'default' | 'range' | 'bipolar'

interface SliderBase {
  label: string
  min?: number
  max?: number
  step?: number
  /** Appended to the value, e.g. "px". Included in aria-valuetext. */
  unit?: string
  disabled?: boolean
  /** Custom display text. Receives the already-rounded value. Turns the animated numbers off. */
  formatValue?: (value: number) => string
  className?: string

  /** Liquid fill: the fill edge bends with the movement. Purely visual; the value is unaffected. */
  liquid?: boolean
  /** Maximum bulge of the fill edge, in px. */
  amplitude?: number
  /** 0 reacts instantly, 1 is thick and slow to respond. */
  viscosity?: number
  /** Spring stiffness of the edge. */
  stiffness?: number
  /** Spring damping of the edge. */
  damping?: number
  /** Spring mass of the edge. */
  mass?: number
  /** Edge speed (px/s) at which the bulge reaches ~76% of its amplitude. */
  velocityRef?: number
  /** Fills with the brand accent instead of the neutral tone. */
  accent?: boolean

  /** Digits roll like a mechanical counter. Default true. */
  animatedNumbers?: boolean
  /** Double-click the number (or press Enter on the slider) to type a value. Default true. */
  editable?: boolean
  /** Hold Shift while dragging to move at 10% speed. Default true. */
  precisionMode?: boolean
  /** Double-click the track to go back to the initial value. Default true. */
  doubleClickReset?: boolean
  /** Resistance and squash when dragging past the ends. Default true. */
  rubberBanding?: boolean
  /** Text changes colour exactly where the liquid covers it. Default true. */
  dynamicContrast?: boolean
  /** Subtle tonal response and cursors on hover. Default true. */
  hoverFeedback?: boolean
  /** Faint tick marks along the track while dragging. */
  guides?: boolean
  /** Shows a lock next to each value. A locked value ignores drag, click, keyboard, typing and reset. Default false. */
  lockable?: boolean
  /** Text of the lock buttons while a value is free (tooltip and accessible name), e.g. "Lock". */
  lockLabel?: string
  /** Same, while the value is locked, e.g. "Unlock". */
  unlockLabel?: string

  /** Called every frame while the liquid moves, with the real simulation values. No re-render involved. */
  onLiquidUpdate?: (state: { velocity: number; curvature: number }) => void
  /** Called when the user starts interacting (pointer or keyboard). */
  onInteractStart?: () => void
  /** Imperative control, for demos that move the fill without React re-rendering. */
  /** Accessible names of the two range handles. */
  edgeLabels?: { min: string; max: string }
  controlRef?: Ref<SliderHandle>
}

/** One handle. `default` fills from the start, `bipolar` fills from the neutral point. */
export interface SingleSliderProps extends SliderBase {
  variant?: 'default' | 'bipolar'
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  locked?: boolean
  defaultLocked?: boolean
  onLockedChange?: (locked: boolean) => void
}

/** Two handles: the fill covers the interval between them. */
export interface RangeSliderProps extends SliderBase {
  variant: 'range'
  value?: [number, number]
  defaultValue?: [number, number]
  onValueChange?: (value: [number, number]) => void
  /** One flag per handle: [minimum, maximum]. The other handle keeps working. */
  locked?: [boolean, boolean]
  defaultLocked?: [boolean, boolean]
  onLockedChange?: (locked: [boolean, boolean]) => void
}

/** `id`, `role`, `style`, `title`, `data-*`, `aria-*`, events and `ref` go to the wrapper element. */
export type SliderProps = WithNative<(SingleSliderProps | RangeSliderProps) & { motion?: MotionMode }, 'div'>

export interface SliderHandle {
  /** Moves the fill to a percentage (0-100) as if dragged. `teleport` skips the velocity of the jump. Single-handle variants. */
  drive: (percent: number, options?: { teleport?: boolean }) => void
  /** Ends a driven movement and commits the final value. */
  release: () => void
}
