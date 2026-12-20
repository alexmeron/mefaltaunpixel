/**
 * Global defaults of every MagmaRating that does not pass its own props. Single source of truth: the
 * gallery card and the detail page both read from here. Physics are the reference's, untouched.
 */
export type MagmaRatingVariant = 'liquid' | 'flow' | 'elastic'
export type MagmaRatingSize = 'sm' | 'md' | 'lg'
export type MagmaRatingColor = 'foreground' | 'magma' | 'gold'

export const RATING_DEFAULTS = {
  variant: 'liquid' as MagmaRatingVariant,
  value: 3.5,
  /** Stars. The geometry of the reference is five. */
  max: 5,
  /** Smallest selectable step: 0.5 (half stars) or 1. */
  step: 0.5 as 0.5 | 1,
  size: 'md' as MagmaRatingSize,
  color: 'foreground' as MagmaRatingColor,
  showValue: false,
  readOnly: false,
  disabled: false,
  stiffness: 230,
  damping: 17,
  elasticity: 65,
}
