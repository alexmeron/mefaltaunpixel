/**
 * Global defaults of every MagmaDialog that does not pass its own props. Single source of truth:
 * the gallery card and the detail page both read from here.
 */
export type MagmaDialogVariant = 'magma' | 'soft' | 'flat'

export const DIALOG_DEFAULTS = {
  variant: 'magma' as MagmaDialogVariant,
  /** Content enters one element after another, 25ms apart. Not in Flat. */
  stagger: true,
  /** Elastic dismiss, 340ms. Only in Magma. */
  elastic: true,
  /** Backdrop blurs from 0 to 4px in step with the dialog. Not in Flat. */
  backdropMotion: true,
  /** Grows from the trigger, by scale and position. Not in Flat. */
  morph: false,
}

/** Which effects each variant supports. */
export const DIALOG_SUPPORT: Record<MagmaDialogVariant, { stagger: boolean; elastic: boolean; backdropMotion: boolean; morph: boolean }> = {
  magma: { stagger: true, elastic: true, backdropMotion: true, morph: true },
  soft: { stagger: true, elastic: false, backdropMotion: true, morph: true },
  flat: { stagger: false, elastic: false, backdropMotion: false, morph: false },
}
