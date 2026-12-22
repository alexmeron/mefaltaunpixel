import type { MotionMode } from '../../foundations/motionMode'
import type { CALENDAR_DEFAULTS, CalendarMode } from './Calendar.defaults'
import type { WithNative } from '../_internal/props'

/** A selection: UTC-midnight timestamps. In Single Date `end` equals `start`; `null` is no selection. */
export interface CalendarValue { start: number | null; end: number | null }

export interface CalendarLabels {
  previousMonth: string
  nextMonth: string
  calendar: string
  clear: string
  noDate: string
  chooseDate: string
  chooseEnd: string
  dateSelected: string
  /** `{n}` is the number of days. */
  daysSelected: string
  releaseToConfirm: string
}

/** The props of the component itself. `MagmaCalendarProps` adds every attribute of the native `<div>`. */
export interface MagmaCalendarOwnProps extends Partial<Omit<typeof CALENDAR_DEFAULTS, 'mode'>> {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  mode?: CalendarMode
  /** Initial selection. Defaults to the reference's: a week around today (range) or today (single). */
  defaultValue?: CalendarValue
  onChange?: (value: CalendarValue) => void
  /** BCP 47 tag for month and weekday names. */
  locale?: string
  labels?: Partial<CalendarLabels>
  /** Drops the shadow, for calendars that sit inside a card of their own. */
  flat?: boolean
  className?: string
}

/** `id`, `role`, `style`, `title`, `data-*`, `aria-*`, events and `ref` go to the root element. */
export type MagmaCalendarProps = WithNative<MagmaCalendarOwnProps, 'div'>
