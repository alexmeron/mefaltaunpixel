import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A button whose feedback is a liquid. Three interactions: Flood for progress, Hold to confirm and Feedback for instant actions.',
    seoTitle: 'Magma Button — liquid interactions configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Button: Liquid Flood, Liquid Hold and Liquid Feedback, three variants, four sizes and live liquid physics.',
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas', hint: 'Press the button. Every interaction has its own physics.',
    sections: { appearance: 'Appearance', behavior: 'Behavior', physics: 'Liquid physics' },
    fields: {
      variant: 'Variant', size: 'Size', outcome: 'Result', semantic: 'Semantic feedback', autoReset: 'Auto reset', percentage: 'Percentage', accent: 'Accent', slow: 'Slow motion', disabled: 'Disabled',
      duration: 'Flood duration', amplitude: 'Amplitude', viscosity: 'Viscosity', tension: 'Surface tension', spread: 'Spread', transition: 'Color wave', holdDuration: 'Hold duration', holdAmplitude: 'Hold amplitude', retract: 'Retraction',
    },
    transitionFeedback: 'Expansion',
    variants: { flood: 'Flood', hold: 'Hold', feedback: 'Feedback' },
    outcomes: { success: 'Success', error: 'Error' },
    labels: {
      flood: { idle: 'Download file', busy: 'Downloading {n}%', busyPlain: 'Downloading…', done: 'Downloaded', failed: 'Try again' },
      hold: { idle: 'Hold to delete', busy: 'Keep holding…', busyPlain: 'Keep holding…', done: 'Deleted', failed: 'Hold to delete' },
      feedback: { idle: 'Copy link', busy: 'Copied', busyPlain: 'Copied', done: 'Copied', failed: 'Copy link' },
    },
    variantsSection: { title: 'Variants', desc: 'Three behaviours, one liquid.' },
  },
  es: {
    lede: 'Un botón cuyo feedback es un líquido. Tres interacciones: Flood para el progreso, Hold para confirmar y Feedback para acciones instantáneas.',
    seoTitle: 'Magma Button — configurador de interacciones líquidas · Álex Salmerón',
    seoDesc: 'Configurador interactivo del Button de Magma: Liquid Flood, Liquid Hold y Liquid Feedback, tres variantes, cuatro tamaños y física líquida en directo.',
    copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo', hint: 'Pulsa el botón. Cada interacción tiene su propia física.',
    sections: { appearance: 'Apariencia', behavior: 'Comportamiento', physics: 'Física líquida' },
    fields: {
      variant: 'Variante', size: 'Tamaño', outcome: 'Resultado', semantic: 'Feedback semántico', autoReset: 'Reinicio automático', percentage: 'Porcentaje', accent: 'Acento', slow: 'Cámara lenta', disabled: 'Deshabilitado',
      duration: 'Duración del flood', amplitude: 'Amplitud', viscosity: 'Viscosidad', tension: 'Tensión superficial', spread: 'Expansión', transition: 'Ola de color', holdDuration: 'Duración del hold', holdAmplitude: 'Amplitud del hold', retract: 'Retracción',
    },
    transitionFeedback: 'Expansión',
    variants: { flood: 'Flood', hold: 'Hold', feedback: 'Feedback' },
    outcomes: { success: 'Éxito', error: 'Error' },
    labels: {
      flood: { idle: 'Descargar archivo', busy: 'Descargando {n}%', busyPlain: 'Descargando…', done: 'Descargado', failed: 'Reintentar' },
      hold: { idle: 'Mantén para borrar', busy: 'Sigue pulsando…', busyPlain: 'Sigue pulsando…', done: 'Borrado', failed: 'Mantén para borrar' },
      feedback: { idle: 'Copiar enlace', busy: 'Copiado', busyPlain: 'Copiado', done: 'Copiado', failed: 'Copiar enlace' },
    },
    variantsSection: { title: 'Variantes', desc: 'Tres comportamientos, un mismo líquido.' },
  },
} as const

export const buttonText = (language: Language) => copy[language]
