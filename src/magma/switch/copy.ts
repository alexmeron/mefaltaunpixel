import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A switch whose thumb is a drop of liquid: it bulges as it moves, follows your finger when dragged and settles into the nearest state. Tune the physics and copy the result.',
    seoTitle: 'Magma Switch — liquid drop configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Switch: tune amplitude, viscosity, stiffness, damping, mass and more, and copy the result.',
    canvas: 'Interactive canvas',
    copyConfig: 'Copy configuration',
    copied: 'Copied',
    state: 'State',
    velocity: 'Speed',
    curvature: 'Curvature',
    play: 'Play',
    pause: 'Pause',
    on: 'On',
    off: 'Off',
    custom: 'Custom',
    preset: 'Preset',
    presetNames: { silk: 'Silk', magma: 'Magma', mercury: 'Mercury' },
    sections: { appearance: 'Appearance', liquid: 'Liquid Physics', advanced: 'Advanced' },
    fields: { size: 'Size', label: 'Label', checked: 'Checked', disabled: 'Disabled', accent: 'Magma accent', slow: 'Slow motion · 0.3×', preview: 'Surface preview' },
    motion: { amplitude: 'Amplitude', viscosity: 'Viscosity', stiffness: 'Stiffness', damping: 'Damping', mass: 'Mass', velocityRef: 'Velocity ref', adhesion: 'Adhesion', impact: 'Impact', tension: 'Tension', asymmetry: 'Asymmetry' },
    sizes: { sm: 'Small', md: 'Medium', lg: 'Large', xl: 'Extra large' },
    demoLabel: 'Notifications',
  },
} as const

export const getCopy = (language: Language) => copy[language]
