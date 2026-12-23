const en = {
  lede: 'A liquid spinner: a ribbon runs along an infinity or a circle while its tail stretches and recovers.',
  seoTitle: 'Magma Spinner — liquid loading indicator configurator · Álex Salmerón',
  seoDesc: 'Interactive configurator for the Magma Spinner: Liquid Infinity and Liquid Circular, four sizes and adjustable speed.',
  canvas: 'Interactive canvas', copyConfig: 'Copy configuration', copied: 'Copied',
  loading: 'Loading',
  motionNames: { magma: 'Liquid', standard: 'Standard' },
  sections: { appearance: 'Appearance', motion: 'Motion' },
  fields: { motion: 'Motion', variant: 'Variant', size: 'Size', speed: 'Speed', paused: 'Pause' },
  variants: { infinity: 'Liquid Infinity', circular: 'Liquid Circular' },
  statesTitle: 'States',
  states: { variants: 'Variants', sizes: 'Sizes', paused: 'Paused' },
  example: {
    button: 'Save changes', buttonBusy: 'Saving…', card: 'Latest report', cardAction: 'Load report', cardBusy: 'Loading report…', cardTitle: 'Q4 summary',
    cardBody: 'Revenue grew 12% over the quarter, led by the new onboarding flow.',
  },
}

const es: typeof en = {
  lede: 'Un spinner líquido: una cinta recorre un infinito o un círculo mientras su cola se estira y se recupera.',
  seoTitle: 'Magma Spinner — configurador de indicador de carga líquido · Álex Salmerón',
  seoDesc: 'Configurador interactivo del Spinner de Magma: Liquid Infinity y Liquid Circular, cuatro tamaños y velocidad ajustable.',
  canvas: 'Lienzo interactivo', copyConfig: 'Copiar configuración', copied: 'Copiado',
  loading: 'Cargando',
  motionNames: { magma: 'Líquido', standard: 'Estándar' },
  sections: { appearance: 'Apariencia', motion: 'Movimiento' },
  fields: { motion: 'Movimiento', variant: 'Variante', size: 'Tamaño', speed: 'Velocidad', paused: 'Pausa' },
  variants: { infinity: 'Liquid Infinity', circular: 'Liquid Circular' },
  statesTitle: 'Estados',
  states: { variants: 'Variantes', sizes: 'Tamaños', paused: 'En pausa' },
  example: {
    button: 'Guardar cambios', buttonBusy: 'Guardando…', card: 'Último informe', cardAction: 'Cargar informe', cardBusy: 'Cargando informe…', cardTitle: 'Resumen del T4',
    cardBody: 'Los ingresos crecieron un 12% en el trimestre, impulsados por el nuevo flujo de onboarding.',
  },
}

/** Spanish when the page is in Spanish, English otherwise. */
export const spinnerText = (language: string) => (language === 'es' ? es : en)
