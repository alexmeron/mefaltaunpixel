import type { ComponentProps } from 'react'
import type { LiquidButtonSize, LiquidButtonVariant, LiquidOutcome, LiquidPhysics } from './LiquidButton.defaults'
import type { LiquidLabels } from './liquidEngine'

export interface LiquidButtonProps extends Partial<LiquidPhysics>, Omit<ComponentProps<'button'>, 'children' | 'color' | 'onClick'> {
  /** Flood: progress with a result. Hold: press and hold to confirm. Feedback: an instant action. */
  variant?: LiquidButtonVariant
  size?: LiquidButtonSize
  /** Texts of the states. Only the ones you pass change; the rest are English. */
  labels?: Partial<LiquidLabels>
  /** Flood only: how the simulated run ends. */
  outcome?: LiquidOutcome
  /** Green wave on success, red on error (flood); coloured fill (hold, feedback). */
  semantic?: boolean
  autoReset?: boolean
  /** Flood only: shows the percentage while running. */
  percentage?: boolean
  /** Flood only: fills with the brand orange. */
  accent?: boolean
  /** Moves last 3x longer. */
  slow?: boolean
  /** Called when the interaction completes (flood: with its outcome). */
  onComplete?: (result: LiquidOutcome) => void
}
