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
} as const

export const buttonText = (language: Language) => copy[language]
