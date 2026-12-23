import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A checkbox whose fill is liquid: it grows from where you press, and the check draws itself.',
    seoTitle: 'Magma Checkbox — liquid fill configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Checkbox: liquid fill, animated check, indeterminate morph and three presets.',
    items: ['Motion', 'Sound', 'Haptics'],
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas', custom: 'Custom', preset: 'Preset', accent: 'Magma accent',
    statesTitle: 'States',
    motionNames: { magma: 'Liquid', standard: 'Standard' },
    sections: { appearance: 'Appearance', liquid: 'Liquid Motion', advanced: 'Advanced' },
    fields: { motion: 'Motion', size: 'Size', shape: 'Shape', disabled: 'Disabled' },
    liquidProps: { liquid: 'Liquid fill', animated: 'Animated check', press: 'Press feedback', duration: 'Duration', viscosity: 'Viscosity', elasticity: 'Elasticity', amplitude: 'Amplitude', pressure: 'Pressure' },
    presetNames: { flat: 'Flat', soft: 'Soft', magma: 'Magma' },
    shapes: { square: 'Square', rounded: 'Rounded', circle: 'Circle' },
    states: { unchecked: 'Unchecked', checked: 'Checked', mixed: 'Indeterminate' },
    list: {
      title: 'Magma v1.0', all: 'Select all', reset: 'Reset', progress: 'Task progress', done: (n: number) => `${n} / 6 completed`,
      tasks: [['Define the design tokens', 'Foundations'], ['Build the components', 'Components'], ['Refine the micro-interactions', 'Motion'], ['Review accessibility', 'Accessibility'], ['Document the variants', 'Documentation'], ['Publish the collection', 'Release']],
    },
  },
  es: {
    lede: 'Un checkbox con relleno líquido: crece desde donde pulsas y el check se dibuja solo.',
    seoTitle: 'Magma Checkbox — configurador de relleno líquido · Álex Salmerón',
    seoDesc: 'Configurador interactivo del Checkbox de Magma: relleno líquido, check animado, morph indeterminado y tres presets.',
    items: ['Motion', 'Sonido', 'Háptica'],
    copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo', custom: 'Personalizado', preset: 'Preset', accent: 'Acento Magma',
    statesTitle: 'Estados',
    motionNames: { magma: 'Líquido', standard: 'Estándar' },
    sections: { appearance: 'Apariencia', liquid: 'Movimiento líquido', advanced: 'Avanzado' },
    fields: { motion: 'Movimiento', size: 'Tamaño', shape: 'Forma', disabled: 'Deshabilitado' },
    liquidProps: { liquid: 'Relleno líquido', animated: 'Check animado', press: 'Feedback al pulsar', duration: 'Duración', viscosity: 'Viscosidad', elasticity: 'Elasticidad', amplitude: 'Amplitud', pressure: 'Presión' },
    presetNames: { flat: 'Flat', soft: 'Soft', magma: 'Magma' },
    shapes: { square: 'Cuadrado', rounded: 'Redondeado', circle: 'Círculo' },
    states: { unchecked: 'Sin marcar', checked: 'Marcado', mixed: 'Indeterminado' },
    list: {
      title: 'Magma v1.0', all: 'Seleccionar todo', reset: 'Restablecer', progress: 'Progreso de tareas', done: (n: number) => `${n} / 6 completadas`,
      tasks: [['Definir los design tokens', 'Fundamentos'], ['Construir los componentes', 'Componentes'], ['Pulir las microinteracciones', 'Motion'], ['Revisar la accesibilidad', 'Accesibilidad'], ['Documentar las variantes', 'Documentación'], ['Publicar la colección', 'Lanzamiento']],
    },
  },
} as const

export const checkboxText = (language: Language) => copy[language]
