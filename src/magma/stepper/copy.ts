import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A counter whose digits roll one by one. Elastic buttons, hold to count, drag the number with inertia and a quick nudge at the limits.',
    seoTitle: 'Magma Stepper — rolling counter configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Stepper: rolling digits, elastic press, hold to count, drag to count with inertia and limit feedback.',
    name: 'Guests', remove: 'Remove guest', add: 'Add guest',
    hintDrag: 'Hold to count · Drag the number', hintHold: 'Hold to keep counting',
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    sections: { appearance: 'Appearance', hold: 'Hold to count', drag: 'Drag to count', limit: 'Limits' },
    fields: { size: 'Size', delay: 'Hold delay', interval: 'Repeat interval', drag: 'Drag to count', sensitivity: 'Sensitivity', inertia: 'Inertia', feedback: 'Limit feedback' },
  },
} as const

export const stepperText = (language: Language) => copy[language]
