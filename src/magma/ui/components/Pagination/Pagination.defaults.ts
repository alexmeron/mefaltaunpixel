/**
 * Global defaults of every MagmaPagination that does not pass its own props. Single source of truth: the gallery
 * card and the detail page both read from here. The values are the reference's: with them the motion is exactly
 * its constants (320 ms, 3.6 / 2.5 curves, 0.085 lag, 20 px of stretch).
 *
 * Two choices: the kind of pagination (`variant`: the complete list of pages, or the compact counter) and, for the
 * complete list only, how it moves (`motion`: liquid, the default, or standard). The compact counter has no liquid
 * motion: it is always the standard one.
 */
export type MagmaPaginationVariant = 'complete' | 'compact'

export const PAGINATION_DEFAULTS = {
  variant: 'complete' as MagmaPaginationVariant,
  total: 24,
  page: 2,
  /** ms. The complete list slides for 320; the compact counter rolls its digits in 240. */
  duration: { complete: 320, compact: 240 } as Record<MagmaPaginationVariant, number>,
  /** Liquid motion of the complete list only. */
  stretch: 18,
  viscosity: 25,
  elasticity: 12,
}
