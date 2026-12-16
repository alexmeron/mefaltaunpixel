/**
 * Default liquid behaviour of every Slider that does not pass its own physics props.
 * It is also the "Magma" preset of the slider detail page. Single source of truth.
 */
export const SLIDER_DEFAULTS = {
  liquid: true,
  /** Maximum bulge of the fill edge, in px. */
  amplitude: 24,
  /** 0 reacts instantly, 1 is thick and slow to respond. */
  viscosity: 0.45,
  stiffness: 140,
  damping: 12,
  mass: 1.2,
  /** Edge speed (px/s) at which the bulge reaches ~76% of its amplitude. */
  velocityRef: 1050,
} as const

/** Interaction features of the Slider. All on by default. */
export const SLIDER_INTERACTION_DEFAULTS = {
  animatedNumbers: true,
  editable: true,
  precisionMode: true,
  doubleClickReset: true,
  rubberBanding: true,
  dynamicContrast: true,
  hoverFeedback: true,
  /** Faint tick marks along the track, visible only while dragging. */
  guides: true,
  /** Shows a lock next to each value so it can be frozen. Off by default. */
  lockable: false,
} as const
