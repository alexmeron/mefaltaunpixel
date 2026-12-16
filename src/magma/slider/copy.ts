import type { Language } from '../../context/LanguageContext'

// Page chrome follows the portfolio's language. Property names stay as in the component API.
const copy = {
  en: {
    back: 'Magma',
    lede: 'A physical slider whose fill behaves like a viscous liquid. Tune the simulation and copy the result.',
    seoTitle: 'Magma Slider — liquid motion configurator · Álex Salmerón',
    seoDesc: 'Interactive physics configurator for the Magma Slider: tune amplitude, viscosity, stiffness, damping and mass, and copy the result.',
    play: 'Play',
    pause: 'Pause',
    velocity: 'Velocity',
    curvature: 'Curvature',
    copyConfig: 'Copy configuration',
    copied: 'Copied',
    copyCode: 'Copy code',
    preset: 'Preset',
    appearance: 'Appearance',
    accent: 'Magma accent',
    code: 'React',
    canvas: 'Interactive canvas',
    custom: 'Custom',
    liquidProps: { liquid: 'Liquid', amplitude: 'Amplitude', viscosity: 'Viscosity', stiffness: 'Stiffness', damping: 'Damping', mass: 'Mass', velocityRef: 'Velocity reference' },
    presetNames: { original: 'Original', magma: 'Magma', exaggerated: 'Exaggerated' },
    demo: { default: 'Opacity', range: 'Price', bipolar: 'Exposure' },
    edges: { min: 'minimum', max: 'maximum' },
    sections: { presets: 'Mode', variant: 'Variant', appearance: 'Appearance', interaction: 'Interaction', liquid: 'Liquid Motion', advanced: 'Advanced', values: 'Values', physics: 'Physics' },
    variantNames: { default: 'Default', range: 'Range', bipolar: 'Bipolar' },
    fields: { label: 'Label', min: 'Value Min', max: 'Value Max', step: 'Step', value: 'Value', valueMin: 'Value (min)', valueMax: 'Value (max)', unit: 'Unit', noUnit: 'None', disabled: 'Disabled' },
    interactions: { animatedNumbers: 'Animated numbers', editable: 'Editable value', precisionMode: 'Precision mode', doubleClickReset: 'Double click reset', rubberBanding: 'Rubber banding', dynamicContrast: 'Dynamic contrast', hoverFeedback: 'Hover feedback', guides: 'Guides', lockable: 'Lockable', lock: 'Lock', unlock: 'Unlock' },
  },
} as const

export const getCopy = (language: Language) => copy[language]
