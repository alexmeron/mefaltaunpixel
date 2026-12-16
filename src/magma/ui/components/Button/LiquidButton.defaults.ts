/**
 * Global defaults of every LiquidButton that does not pass its own props. Single source of truth: the
 * gallery card and the detail page both read from here. The physics are the reference's, untouched.
 */
/** The variants are behaviours, not looks: each has its own appearance, physics and states. */
export type LiquidButtonVariant = 'flood' | 'hold' | 'feedback'
export type LiquidInteraction = LiquidButtonVariant
export type LiquidOutcome = 'success' | 'error'
export type LiquidButtonSize = 'sm' | 'md' | 'lg' | 'xl'

export const LIQUID_BUTTON_DEFAULTS = {
  variant: 'flood' as LiquidButtonVariant,
  size: 'xl' as LiquidButtonSize,
  outcome: 'success' as LiquidOutcome,
  /** Green wave on success, red on error. */
  semantic: true,
  autoReset: true,
  percentage: true,
  accent: false,
  /** Moves last 3x longer. */
  slow: false,
}

/** Numeric physics. Flood: duration to spread. Hold: holdDuration to retract. Feedback: amplitude and transition. */
export const LIQUID_PHYSICS_DEFAULTS = {
  /** Flood duration, in seconds. */
  duration: 4,
  /** Height of the crest, in px (flood and feedback). */
  amplitude: 9,
  /** 0-100. How thick and slow the liquid is. */
  viscosity: 42,
  /** 0-100. Surface tension: how strongly neighbouring points pull each other. */
  tension: 65,
  /** 10-60. Share of the width the front of the flood spans. */
  spread: 30,
  /** Milliseconds. Colour wave (flood) and expansion (feedback). */
  transition: 650,
  /** Milliseconds to hold. */
  holdDuration: 1500,
  /** Crest height while holding, in px. */
  holdAmplitude: 12,
  /** Milliseconds the fill takes to retract when cancelled. */
  retract: 420,
}

export type LiquidPhysics = typeof LIQUID_PHYSICS_DEFAULTS
export type LiquidPhysicsKey = keyof LiquidPhysics

/** Which numeric parameters each interaction reads. */
export const LIQUID_RELEVANT: Record<LiquidInteraction, LiquidPhysicsKey[]> = {
  flood: ['duration', 'amplitude', 'viscosity', 'tension', 'spread', 'transition'],
  hold: ['holdDuration', 'holdAmplitude', 'retract', 'viscosity', 'tension'],
  feedback: ['amplitude', 'transition', 'viscosity', 'tension'],
}

/** Which flags each interaction reads. */
export const LIQUID_FLAGS: Record<LiquidInteraction, ('outcome' | 'semantic' | 'autoReset' | 'percentage' | 'accent' | 'slow')[]> = {
  flood: ['outcome', 'semantic', 'autoReset', 'percentage', 'accent', 'slow'],
  hold: ['semantic', 'autoReset', 'slow'],
  feedback: ['semantic', 'autoReset', 'slow'],
}
