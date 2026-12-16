/**
 * Global defaults of every Magma toast that does not pass its own props. Single source of truth:
 * the gallery card and the detail page both read from here.
 */
export type MagmaToastVariant = 'success' | 'info' | 'warning' | 'error'

export const TOAST_DEFAULTS = {
  variant: 'success' as MagmaToastVariant,
  /** Background tinted with the semantic colour. Off = neutral surface. */
  tinted: true,
  undo: true,
  /** Circular timer around the Close button. */
  loader: true,
  /** ms before the front toast dismisses itself. */
  duration: 6500,
}

/** Most toasts visible at once; the oldest one is dismissed when a fourth arrives. */
export const TOAST_LIMIT = 3
