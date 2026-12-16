/**
 * Global defaults of every MagmaCalendar that does not pass its own props. Single source of truth: the gallery card,
 * the detail page and its states all read from here. Values are the reference's, untouched.
 */
export const CALENDAR_DEFAULTS = {
  mode: 'range' as 'single' | 'range',
  /** Bridges between range days vary in shape, delay and speed. */
  organicConnections: true,
  /** The range hands over from the end of a week to the start of the next one. */
  weekTransfer: true,
  /** In Single Date, the indicator slides to the new day as a stretching drop. */
  liquidIndicator: true,
  /** Press and drag across the calendar to select a range. */
  dragToSelect: true,
  /** The month slides in when you move between months. */
  monthTransition: true,
  /** 0-100. How different the organic connections are from one another. */
  variation: 85,
  /** 0-100. How taut the liquid surface is. */
  tension: 65,
  /** 0-100. How strongly the liquid surface is damped. */
  viscosity: 42,
  /** Slows every animation down to inspect it. */
  slowMotion: false,
}

export type CalendarMode = (typeof CALENDAR_DEFAULTS)['mode']
export type CalendarBehaviour = 'organicConnections' | 'weekTransfer' | 'liquidIndicator' | 'dragToSelect' | 'monthTransition'

export const DAY_MS = 86400000
/** UTC midnight of a calendar day. Every date in the calendar is one of these. */
export const utcDay = (y: number, m: number, d: number) => Date.UTC(y, m, d)
export const todayUtc = () => { const n = new Date(); return utcDay(n.getFullYear(), n.getMonth(), n.getDate()) }

/** The selection a calendar starts with: the reference's "10 to 17" around its 16th, relative to today. */
export function defaultSelection(mode: CalendarMode, today = todayUtc()) {
  return mode === 'single' ? { start: today, end: today } : { start: today - 6 * DAY_MS, end: today + DAY_MS }
}
