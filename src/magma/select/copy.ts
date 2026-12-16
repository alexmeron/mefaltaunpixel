import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A select whose highlight and opening behave like a viscous liquid. Four variants, three presets, fully tunable.',
    seoTitle: 'Magma Select — liquid dropdown configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Select: Default, Searchable, Multiple and Grouped, with liquid highlight and opening.',
    colorLabel: 'Color', placeholder: 'Select a color', search: 'Search colors…', empty: 'No results found', clear: 'Clear selection',
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas', custom: 'Custom', preset: 'Preset', accent: 'Magma accent',
    sections: { appearance: 'Appearance', liquid: 'Liquid Motion', advanced: 'Advanced' },
    fields: { variant: 'Variant', size: 'Size', label: 'Label', placeholder: 'Placeholder', disabled: 'Disabled', clearable: 'Clearable' },
    liquidProps: { highlight: 'Liquid highlight', opening: 'Liquid opening', stretch: 'Stretch', viscosity: 'Viscosity', elasticity: 'Elasticity', duration: 'Duration' },
    presetNames: { flat: 'Flat', soft: 'Soft', magma: 'Magma' },
    variantNames: { default: 'Default', searchable: 'Searchable', multiple: 'Multiple', grouped: 'Grouped' },
    groups: { Neutral: 'Neutral', Warm: 'Warm', Cool: 'Cool' },
  },
} as const

export const selectText = (language: Language) => copy[language]
