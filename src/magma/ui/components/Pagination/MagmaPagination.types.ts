import type { MotionMode } from '../../foundations/motionMode'
import type { MagmaPaginationVariant } from './Pagination.defaults'

export interface MagmaPaginationLabels {
  /** Accessible name of the group. */
  group: string
  previous: string
  next: string
  /** Accessible name of a page button, e.g. "Page 4". */
  page: (page: number) => string
}

export interface MagmaPaginationProps {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  labels: MagmaPaginationLabels
  variant?: MagmaPaginationVariant
  /** Number of pages. */
  total?: number
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  /** ms. Default: 320 for Liquid, 240 for Compact. */
  duration?: number
  /** Liquid: how far the selection stretches while it travels. */
  stretch?: number
  /** Liquid: how thick the travel feels. */
  viscosity?: number
  /** Liquid: how long the stretch lingers when the page changes again. */
  elasticity?: number
  /** Text under the pagination, e.g. "Page 2 of 24". */
  summary?: (page: number, total: number) => string
  className?: string
}
