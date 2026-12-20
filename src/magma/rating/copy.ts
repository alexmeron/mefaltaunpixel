import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'Five stars with spring physics. Hover to preview, click or drag to rate, half stars included. Liquid, Flow and Elastic, and a burst of particles when you confirm.',
    seoTitle: 'Magma Rating — star rating configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Rating: Liquid, Flow and Elastic variants, half stars, adjustable physics and a confirmation burst.',
    name: 'Rating', copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    outOf: 'out of', hint: 'Hover to preview · Click or drag to rate · Arrows to adjust · Delete to clear',
    sections: { properties: 'Properties', physics: 'Physics' },
    fields: { variant: 'Variant', size: 'Size', value: 'Value', precision: 'Precision', color: 'Color', showValue: 'Show value', readOnly: 'Read only', disabled: 'Disabled', stiffness: 'Stiffness', damping: 'Damping', elasticity: 'Elasticity' },
    variantNames: { liquid: 'Liquid', flow: 'Flow', elastic: 'Elastic' },
    colorNames: { foreground: 'Foreground', magma: 'Magma', gold: 'Gold' },
  },
  es: {
    lede: 'Cinco estrellas con físicas de muelle. Pasa el cursor para previsualizar, pulsa o arrastra para puntuar, con medias estrellas. Liquid, Flow y Elastic, y una ráfaga de partículas al confirmar.',
    seoTitle: 'Magma Rating — configurador de valoración con estrellas · Álex Salmerón',
    seoDesc: 'Configurador interactivo del Rating de Magma: variantes Liquid, Flow y Elastic, medias estrellas, físicas ajustables y ráfaga de confirmación.',
    name: 'Valoración', copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo',
    outOf: 'de', hint: 'Cursor para previsualizar · Pulsa o arrastra para puntuar · Flechas para ajustar · Supr para borrar',
    sections: { properties: 'Propiedades', physics: 'Físicas' },
    fields: { variant: 'Variante', size: 'Tamaño', value: 'Valor', precision: 'Precisión', color: 'Color', showValue: 'Mostrar valor', readOnly: 'Solo lectura', disabled: 'Deshabilitado', stiffness: 'Rigidez', damping: 'Amortiguación', elasticity: 'Elasticidad' },
    variantNames: { liquid: 'Liquid', flow: 'Flow', elastic: 'Elastic' },
    colorNames: { foreground: 'Texto', magma: 'Magma', gold: 'Dorado' },
  },
} as const

export const ratingText = (language: Language) => copy[language]
