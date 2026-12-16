import { DAY_MS, type CalendarLabels } from '../ui'

const en = {
  lede: 'A calendar on a liquid surface: days melt into organic ranges, weeks hand over to the next, and a single date moves as a drop.',
  seoTitle: 'Magma Calendar — liquid date range configurator · Álex Salmerón',
  seoDesc: 'Interactive configurator for the Magma Calendar: single date and date range with organic connections, week transfer, drag to select and month transition.',
  locale: 'en-GB',
  canvas: 'Interactive canvas', copyConfig: 'Copy configuration', copied: 'Copied',
  sections: { selection: 'Selection', behaviours: 'Behaviours', surface: 'Liquid surface', advanced: 'Advanced' },
  fields: {
    mode: 'Mode', organic: 'Organic connections', weeks: 'Week transfer', indicator: 'Liquid indicator', drag: 'Drag to select', month: 'Month transition',
    variation: 'Organic variation', tension: 'Surface tension', viscosity: 'Viscosity', slow: 'Slow motion',
  },
  modes: { single: 'Single Date', range: 'Date Range' },
  statesTitle: 'States',
  states: { single: 'Single Date', range: 'Date Range', empty: 'No selection' },
  example: { title: 'Plan your trip', nights: (n: number) => `${n} ${n === 1 ? 'night' : 'nights'}`, empty: 'Choose your dates', book: 'Reserve', range: (a: string, b: string) => `${a} – ${b}` },
  labels: {
    previousMonth: 'Previous month', nextMonth: 'Next month', calendar: 'Calendar', clear: 'Clear', noDate: 'No date selected', chooseDate: 'Choose a date',
    chooseEnd: 'Choose an end date', dateSelected: 'Date selected', daysSelected: '{n} days selected', releaseToConfirm: '{n} days · Release to confirm',
  } satisfies CalendarLabels,
}

const es: typeof en = {
  lede: 'Un calendario sobre una superficie líquida: los días se funden en rangos orgánicos, las semanas se ceden el testigo y una fecha única se mueve como una gota.',
  seoTitle: 'Magma Calendar — configurador de rango de fechas líquido · Álex Salmerón',
  seoDesc: 'Configurador interactivo del Calendar de Magma: fecha única y rango con conexiones orgánicas, transferencia de semana, arrastrar para seleccionar y transición de mes.',
  locale: 'es-ES',
  canvas: 'Lienzo interactivo', copyConfig: 'Copiar configuración', copied: 'Copiado',
  sections: { selection: 'Selección', behaviours: 'Comportamientos', surface: 'Superficie líquida', advanced: 'Avanzado' },
  fields: {
    mode: 'Modo', organic: 'Conexiones orgánicas', weeks: 'Transferencia de semana', indicator: 'Indicador líquido', drag: 'Arrastrar para seleccionar', month: 'Transición de mes',
    variation: 'Variación orgánica', tension: 'Tensión superficial', viscosity: 'Viscosidad', slow: 'Cámara lenta',
  },
  modes: { single: 'Fecha única', range: 'Rango de fechas' },
  statesTitle: 'Estados',
  states: { single: 'Fecha única', range: 'Rango de fechas', empty: 'Sin selección' },
  example: { title: 'Planifica tu viaje', nights: (n: number) => `${n} ${n === 1 ? 'noche' : 'noches'}`, empty: 'Elige tus fechas', book: 'Reservar', range: (a: string, b: string) => `${a} – ${b}` },
  labels: {
    previousMonth: 'Mes anterior', nextMonth: 'Mes siguiente', calendar: 'Calendario', clear: 'Borrar', noDate: 'Ninguna fecha seleccionada', chooseDate: 'Elige una fecha',
    chooseEnd: 'Elige la fecha final', dateSelected: 'Fecha seleccionada', daysSelected: '{n} días seleccionados', releaseToConfirm: '{n} días · Suelta para confirmar',
  },
}

/** Spanish when the page is in Spanish, English otherwise. */
export const calendarText = (language: string) => (language === 'es' ? es : en)
export const nightsBetween = (start: number, end: number) => Math.round((end - start) / DAY_MS)
