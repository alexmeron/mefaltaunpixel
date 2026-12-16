/**
 * Global defaults of every MagmaProgress that does not pass its own props. Single source of truth: the gallery card,
 * the detail page, its states and its examples all read from here.
 */
export const PROGRESS_DEFAULTS = {
  /** Height of the track, in px. */
  height: 14,
  /** Progress, 0 to 100. */
  value: 0,
  /** How much the tip stretches and bulges while the value changes, 0 to 100. */
  fluidity: 85,
  /** The body of the bar ripples along with the tip. */
  bodyMotion: true,
  /** Swell of the bar while it advances (reference px at a 48 px track). */
  amplitude: 8,
  viscosity: 42,
  surfaceTension: 65,
  /** Duration of the liquid green wave at 100%, in ms. */
  colorTransition: 650,
}

/** Length of the simulated download used by the gallery card, the playground and the examples, in seconds. */
export const PROGRESS_SIMULATION_SECONDS = 4

export const PROGRESS_RANGES = {
  amplitude: { min: 0, max: 24, step: 1 },
  viscosity: { min: 0, max: 100, step: 1 },
  surfaceTension: { min: 0, max: 100, step: 1 },
}
