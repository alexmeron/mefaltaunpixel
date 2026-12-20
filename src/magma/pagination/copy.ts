import type { Language } from '../../context/LanguageContext'
import type { MagmaPaginationLabels } from '../ui'

const copy = {
  en: {
    lede: 'Fluid page navigation with liquid selection and independent digit transitions.',
    seoTitle: 'Magma Pagination — liquid selection configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Pagination: Liquid, with one shared deformable selection, and Compact, with independent digit transitions.',
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    labels: { group: 'Pagination', previous: 'Previous page', next: 'Next page', page: (n: number) => `Page ${n}` },
    summary: (page: number, total: number) => `Page ${page} of ${total}`,
    sections: { pagination: 'Pagination', liquid: 'Liquid Motion' },
    fields: { variant: 'Variant', total: 'Total pages', page: 'Current page', duration: 'Duration', stretch: 'Stretch', viscosity: 'Viscosity', elasticity: 'Elasticity' },
    variantNames: { liquid: 'Liquid', compact: 'Compact' },
  },
  es: {
    lede: 'Navegación de páginas fluida, con selección líquida y transiciones independientes de cada cifra.',
    seoTitle: 'Magma Pagination — configurador de selección líquida · Álex Salmerón',
    seoDesc: 'Configurador interactivo de la Pagination de Magma: Liquid, con una selección deformable compartida, y Compact, con transiciones independientes de cada cifra.',
    copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo',
    labels: { group: 'Paginación', previous: 'Página anterior', next: 'Página siguiente', page: (n: number) => `Página ${n}` },
    summary: (page: number, total: number) => `Página ${page} de ${total}`,
    sections: { pagination: 'Paginación', liquid: 'Movimiento líquido' },
    fields: { variant: 'Variante', total: 'Total de páginas', page: 'Página actual', duration: 'Duración', stretch: 'Estiramiento', viscosity: 'Viscosidad', elasticity: 'Elasticidad' },
    variantNames: { liquid: 'Liquid', compact: 'Compact' },
  },
} as const

export const paginationText = (language: Language) => copy[language]
export const paginationLabels = (language: Language): MagmaPaginationLabels => copy[language].labels
