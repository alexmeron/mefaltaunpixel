import type { MotionMode } from '../../foundations/motionMode'
import type { ReactNode } from 'react'
import type { TooltipBinder } from '../Tooltip'
import type { DATA_TABLE_DEFAULTS } from './DataTable.defaults'
import type { WithNative } from '../_internal/props'

export interface DataTableColumn<T> {
  id: string
  /** Accessible name of the column: the table has no visible header. */
  header: string
  /** CSS grid track, e.g. `minmax(150px, 2.4fr)`. */
  track: string
  align?: 'start' | 'center' | 'end'
  /** `tip(key, label)` returns the props that give an element the Magma tooltip. */
  render: (row: T, tip: TooltipBinder) => ReactNode
}

export type DataTableBulkIcon = 'check' | 'archive' | 'trash'

export interface DataTableAction<T> {
  label: string
  icon: DataTableBulkIcon
  /** Receives the selected rows. */
  onSelect: (rows: T[]) => void
}

export interface DataTableLabels {
  selectRow: string
  reorderRow: string
  /** `{n}` is the number of selected rows. */
  selected: string
  clearSelection: string
  bulkActions: string
  reordered: string
  empty: string
}

/** The props of the table itself. `MagmaDataTableProps` adds every attribute of the root `<div>`. */
export interface MagmaDataTableOwnProps<T extends { id: number }> extends Partial<typeof DATA_TABLE_DEFAULTS> {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  /** Accessible name of the table. */
  label: string
  /** The rows, in their manual order. The owner keeps that order. */
  rows: T[]
  columns: DataTableColumn<T>[]
  bulkActions?: DataTableAction<T>[]
  /** Ids selected on first render only. */
  defaultSelected?: number[]
  /** Called with the ids in their new order after a drag or Alt + arrow reorder. */
  onReorder?: (ids: number[]) => void
  /** The bulk bar sits below the panel, or floats over its foot. */
  bulkPlacement?: 'below' | 'overlay'
  labels?: Partial<DataTableLabels>
  className?: string
}

/** `id`, `role`, `style`, `title`, `data-*`, `aria-*`, events and `ref` go to the root element. */
export type MagmaDataTableProps<T extends { id: number }> = WithNative<MagmaDataTableOwnProps<T>, 'div'>
