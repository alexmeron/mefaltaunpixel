import type { MotionMode } from '../../foundations/motionMode'
import type { MagmaPaginationVariant } from './Pagination.defaults'
import type { WithNative } from '../_internal/props'

export interface MagmaPaginationLabels {
  /** Accessible name of the group. */
  group: string
  previous: string
  next: string
  /** Accessible name of a page button, e.g. "Page 4". */
  page: (page: number) => string
}

/** The props of the component itself. `MagmaPaginationProps` adds every attribute of the native `<div>`. */
export interface MagmaPaginationOwnProps {
  /**
   * `magma` (liquid physics, the default) or `standard` (the selection glides without stretching). Falls back to the nearest MotionProvider.
   * It only matters for `variant="complete"`: the compact counter has no liquid motion and moves the same in both modes.
   */
  motion?: MotionMode
  labels: MagmaPaginationLabels
  /** `complete`: every page as a button, with a selection that travels between them. `compact`: a counter whose digits roll. */
  variant?: MagmaPaginationVariant
  /** Number of pages. */
  total?: number
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  /** ms. Default: 320 for `complete`, 240 for `compact`. */
  duration?: number
  /** `complete` with liquid motion: how far the selection stretches while it travels. */
  stretch?: number
  /** `complete` with liquid motion: how thick the travel feels. */
  viscosity?: number
  /** `complete` with liquid motion: how long the stretch lingers when the page changes again. */
  elasticity?: number
  /** Text under the pagination, e.g. "Page 2 of 24". */
  summary?: (page: number, total: number) => string
  className?: string
}

/** `id`, `role`, `style`, `title`, `data-*`, `aria-*`, events and `ref` go to the root element. */
export type MagmaPaginationProps = WithNative<MagmaPaginationOwnProps, 'div'>
