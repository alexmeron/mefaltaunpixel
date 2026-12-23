import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A counter whose digits roll one by one. Elastic buttons, hold to count, drag the number with inertia and a quick nudge at the limits.',
    seoTitle: 'Magma Stepper — rolling counter configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Stepper: rolling digits, elastic press, hold to count, drag to count with inertia and limit feedback.',
    name: 'Guests', remove: 'Remove guest', add: 'Add guest',
    hintDrag: 'Hold to count · Drag the number', hintHold: 'Hold to keep counting',
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    motionNames: { magma: 'Liquid', standard: 'Standard' },
    sections: { appearance: 'Appearance', hold: 'Hold to count', drag: 'Drag to count', limit: 'Limits' },
    fields: { motion: 'Motion', size: 'Size', delay: 'Hold delay', interval: 'Repeat interval', drag: 'Drag to count', sensitivity: 'Sensitivity', inertia: 'Inertia', feedback: 'Limit feedback' },
  },
  es: {
    lede: 'Un contador cuyos dígitos ruedan uno a uno. Botones elásticos, mantener para contar, arrastrar el número con inercia y un toque al llegar a los límites.',
    seoTitle: 'Magma Stepper — configurador de contador · Álex Salmerón',
    seoDesc: 'Configurador interactivo del Stepper de Magma: dígitos que ruedan, pulsación elástica, mantener para contar, arrastrar con inercia y feedback en los límites.',
    name: 'Huéspedes', remove: 'Quitar huésped', add: 'Añadir huésped',
    hintDrag: 'Mantén para contar · Arrastra el número', hintHold: 'Mantén para seguir contando',
    copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo',
    motionNames: { magma: 'Líquido', standard: 'Estándar' },
    sections: { appearance: 'Apariencia', hold: 'Mantener para contar', drag: 'Arrastrar para contar', limit: 'Límites' },
    fields: { motion: 'Movimiento', size: 'Tamaño', delay: 'Retardo inicial', interval: 'Intervalo de repetición', drag: 'Arrastrar para contar', sensitivity: 'Sensibilidad', inertia: 'Inercia', feedback: 'Feedback en los límites' },
  },
} as const

export const stepperText = (language: Language) => copy[language]
