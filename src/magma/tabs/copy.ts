import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'Tabs whose indicator is liquid: it stretches, lets go of its rear and lands with a little spring. Three variants, two presets, and everything tunable.',
    seoTitle: 'Magma Tabs — liquid indicator configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Tabs: pill, segmented and underline variants, with duration, adhesion, residue, release and more.',
    canvas: 'Interactive canvas',
    hint: 'Press a tab or drag the indicator',
    copyConfig: 'Copy configuration',
    copied: 'Copied',
    play: 'Play',
    pause: 'Pause',
    custom: 'Custom',
    preset: 'Preset',
    presetNames: { silk: 'Silk', magma: 'Magma' },
    variantNames: { pill: 'Pill', segmented: 'Segmented', underline: 'Underline' },
    sections: { appearance: 'Appearance', liquid: 'Liquid Motion', advanced: 'Advanced' },
    fields: { variant: 'Variant', accent: 'Accent', slow: 'Slow motion · 3.5×' },
    motion: { duration: 'Duration', adhesion: 'Adhesion', residue: 'Residue', release: 'Release', neck: 'Neck', elasticity: 'Elasticity', amplitude: 'Amplitude', frequency: 'Frequency', decay: 'Decay' },
    demoTabs: ['Overview', 'Activity', 'Settings', 'More'],
    soundTitle: 'Magma Sound',
    soundDesc: 'Tabs in a real product context.',
    sound: { tabs: ['Now playing', 'Lyrics', 'Queue'], tablist: 'Player views', position: 'Position', volume: 'Volume', previous: 'Previous', next: 'Next', play: 'Play', pause: 'Pause' },
  },
} as const

export const getCopy = (language: Language) => copy[language]
