import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A tooltip that behaves like a viscous liquid: it stretches between triggers, its arrow detaches and a floating capsule follows the pointer.',
    seoTitle: 'Magma Tooltip — liquid tooltip configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Tooltip: Elastic, Liquid arrow and Floating, with a shared tooltip that stretches between triggers.',
    toolbar: 'Tools', copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas', custom: 'Custom', preset: 'Preset',
    sections: { appearance: 'Appearance', liquid: 'Liquid Motion', advanced: 'Advanced' },
    fields: { variant: 'Variant', offset: 'Offset', delay: 'Delay', shared: 'Shared tooltip', accent: 'Magma accent' },
    liquidProps: { duration: 'Duration', stretch: 'Stretch', viscosity: 'Viscosity', elasticity: 'Elasticity', arrowStretch: 'Arrow stretch', magnetism: 'Magnetism' },
    presetNames: { flat: 'Flat', soft: 'Soft', magma: 'Magma' },
    variantNames: { elastic: 'Elastic', liquid: 'Liquid arrow', floating: 'Floating' },
    variantDesc: {
      elastic: 'Conventional arrow and an elastic opening.',
      liquid: 'The arrow itself stretches, detaches and follows the movement.',
      floating: 'A floating capsule with no arrow and magnetic tracking.',
    },
    compare: 'Compare', pause: 'Pause', sync: 'Synchronise', slow: 'Slow motion', hint: 'Move across any of the three bars to compare the animations.',
    tools: ['Move', 'Frame', 'Rectangle', 'Pen', 'Text', 'Hand tool', 'Add comment'],
  },
  es: {
    lede: 'Un tooltip que se comporta como un líquido viscoso: se estira entre botones, su flecha se desprende y una cápsula flotante sigue al cursor.',
    seoTitle: 'Magma Tooltip — configurador de tooltip líquido · Álex Salmerón',
    seoDesc: 'Configurador interactivo del Tooltip de Magma: Elastic, Liquid arrow y Floating, con un tooltip compartido que se estira entre botones.',
    toolbar: 'Herramientas', copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo', custom: 'Personalizado', preset: 'Preset',
    sections: { appearance: 'Apariencia', liquid: 'Movimiento líquido', advanced: 'Avanzado' },
    fields: { variant: 'Variante', offset: 'Separación', delay: 'Retardo', shared: 'Tooltip compartido', accent: 'Acento Magma' },
    liquidProps: { duration: 'Duración', stretch: 'Estiramiento', viscosity: 'Viscosidad', elasticity: 'Elasticidad', arrowStretch: 'Estiramiento de la flecha', magnetism: 'Magnetismo' },
    presetNames: { flat: 'Flat', soft: 'Soft', magma: 'Magma' },
    variantNames: { elastic: 'Elástico', liquid: 'Flecha líquida', floating: 'Flotante' },
    variantDesc: {
      elastic: 'Flecha convencional y apertura elástica.',
      liquid: 'La propia flecha se estira, se desprende y sigue el movimiento.',
      floating: 'Una cápsula flotante sin flecha y con seguimiento magnético.',
    },
    compare: 'Comparar', pause: 'Pausar', sync: 'Sincronizar', slow: 'Cámara lenta', hint: 'Muévete por cualquiera de las tres barras para comparar las animaciones.',
    tools: ['Mover', 'Frame', 'Rectángulo', 'Pluma', 'Texto', 'Mano', 'Añadir comentario'],
  },
} as const

export const tooltipText = (language: Language) => copy[language]
