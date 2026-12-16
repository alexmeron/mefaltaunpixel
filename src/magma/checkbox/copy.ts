import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A checkbox whose fill is liquid: it grows from where you press, and the check draws itself.',
    seoTitle: 'Magma Checkbox — liquid fill configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Checkbox: liquid fill, animated check, indeterminate morph and three presets.',
    items: ['Motion', 'Sound', 'Haptics'],
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas', custom: 'Custom', preset: 'Preset', accent: 'Magma accent',
    statesTitle: 'States',
    sections: { appearance: 'Appearance', liquid: 'Liquid Motion', advanced: 'Advanced' },
    fields: { size: 'Size', shape: 'Shape', disabled: 'Disabled' },
    liquidProps: { liquid: 'Liquid fill', animated: 'Animated check', press: 'Press feedback', duration: 'Duration', viscosity: 'Viscosity', elasticity: 'Elasticity', amplitude: 'Amplitude', pressure: 'Pressure' },
    presetNames: { flat: 'Flat', soft: 'Soft', magma: 'Magma' },
    shapes: { square: 'Square', rounded: 'Rounded', circle: 'Circle' },
    states: { unchecked: 'Unchecked', checked: 'Checked', mixed: 'Indeterminate' },
    list: {
      title: 'Magma v1.0', all: 'Select all', reset: 'Reset', progress: 'Task progress', done: (n: number) => `${n} / 6 completed`,
      tasks: [['Define the design tokens', 'Foundations'], ['Build the components', 'Components'], ['Refine the micro-interactions', 'Motion'], ['Review accessibility', 'Accessibility'], ['Document the variants', 'Documentation'], ['Publish the collection', 'Release']],
    },
  },
} as const

export const checkboxText = (language: Language) => copy[language]
