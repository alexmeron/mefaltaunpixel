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
  es: {
    lede: 'Un select cuyo resaltado y apertura se comportan como un líquido viscoso. Cuatro variantes, tres presets y todo ajustable.',
    seoTitle: 'Magma Select — configurador de desplegable líquido · Álex Salmerón',
    seoDesc: 'Configurador interactivo del Select de Magma: Default, Searchable, Multiple y Grouped, con resaltado y apertura líquidos.',
    colorLabel: 'Color', placeholder: 'Elige un color', search: 'Buscar colores…', empty: 'Sin resultados', clear: 'Quitar selección',
    copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo', custom: 'Personalizado', preset: 'Preset', accent: 'Acento Magma',
    sections: { appearance: 'Apariencia', liquid: 'Movimiento líquido', advanced: 'Avanzado' },
    fields: { variant: 'Variante', size: 'Tamaño', label: 'Label', placeholder: 'Placeholder', disabled: 'Deshabilitado', clearable: 'Se puede borrar' },
    liquidProps: { highlight: 'Resaltado líquido', opening: 'Apertura líquida', stretch: 'Estiramiento', viscosity: 'Viscosidad', elasticity: 'Elasticidad', duration: 'Duración' },
    presetNames: { flat: 'Flat', soft: 'Soft', magma: 'Magma' },
    variantNames: { default: 'Por defecto', searchable: 'Con búsqueda', multiple: 'Múltiple', grouped: 'Agrupado' },
    groups: { Neutral: 'Neutros', Warm: 'Cálidos', Cool: 'Fríos' },
  },
} as const

export const selectText = (language: Language) => copy[language]
