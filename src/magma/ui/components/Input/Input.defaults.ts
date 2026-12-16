/**
 * Global defaults of every MagmaInput that does not pass its own props. Single source of truth:
 * the gallery card, the detail page and its States all read from here. No motion presets: the
 * input only has 150ms transitions.
 */
export type MagmaInputSize = 'sm' | 'md' | 'lg' | 'xl'
export type MagmaInputState = 'default' | 'error' | 'success'

export const INPUT_DEFAULTS = {
  size: 'md' as MagmaInputSize,
  state: 'default' as MagmaInputState,
  /** Label and description are shown by the gallery card and the playground; the component takes them as text. */
  label: true,
  description: true,
  leading: false,
  trailing: false,
  clearable: true,
  counter: false,
  disabled: false,
  readOnly: false,
  accent: false,
  /** Characters allowed when the counter is on. */
  counterMax: 60,
}

/** Heights (px) of the sizes: S 32, M 40, L 48, XL 56. */
export const INPUT_HEIGHTS: Record<MagmaInputSize, number> = { sm: 32, md: 40, lg: 48, xl: 56 }
