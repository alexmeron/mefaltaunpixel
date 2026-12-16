/**
 * Global defaults of every MagmaDataTable that does not pass its own props. Single source of truth: the
 * gallery card and the detail page both read from here.
 */
export const DATA_TABLE_DEFAULTS = {
  /** Selected rows fill with a liquid surface that merges with its neighbours. */
  liquidSelection: true,
  /** The bulk action bar springs in. */
  bulkMotion: true,
  /** Rows can be dragged by their handle. */
  dragReorder: true,
  /** 0-100. How taut the liquid surface is. */
  tension: 65,
  /** 0-100. How strongly the liquid surface is damped. */
  viscosity: 42,
}

export type DataTableEffect = 'liquidSelection' | 'bulkMotion' | 'dragReorder'
