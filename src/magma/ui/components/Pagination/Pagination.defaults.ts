/**
 * Global defaults of every MagmaPagination that does not pass its own props. Single source of truth: the gallery
 * card and the detail page both read from here. The values are the reference's: with them the motion is exactly
 * its constants (320 ms, 3.6 / 2.5 curves, 0.085 lag, 20 px of stretch).
 */
export type MagmaPaginationVariant = 'liquid' | 'compact'

export const PAGINATION_DEFAULTS = {
  variant: 'liquid' as MagmaPaginationVariant,
  total: 24,
  page: 2,
  /** ms. Liquid slides for 320; Compact rolls its digits in 240. */
  duration: { liquid: 320, compact: 240 } as Record<MagmaPaginationVariant, number>,
  /** Liquid only. */
  stretch: 18,
  viscosity: 25,
  elasticity: 12,
}
