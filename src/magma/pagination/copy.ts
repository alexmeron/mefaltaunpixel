import type { Language } from '../../context/LanguageContext'
import type { MagmaPaginationLabels } from '../ui'

const copy = {
  en: {
    lede: 'Page navigation, complete or compact, with liquid motion or a calmer standard one.',
    seoTitle: 'Magma Pagination — liquid selection configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Pagination: Complete, with one shared selection that travels between pages, and Compact, with independent digit transitions. Each with liquid or standard motion.',
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    labels: { group: 'Pagination', previous: 'Previous page', next: 'Next page', page: (n: number) => `Page ${n}` },
    summary: (page: number, total: number) => `Page ${page} of ${total}`,
    sections: { pagination: 'Pagination', liquid: 'Liquid Motion' },
    fields: { variant: 'Type', motion: 'Motion', total: 'Total pages', page: 'Current page', duration: 'Duration', stretch: 'Stretch', viscosity: 'Viscosity', elasticity: 'Elasticity' },
    variantNames: { complete: 'Complete', compact: 'Compact' },
    motionNames: { magma: 'Liquid', standard: 'Standard' },
  },
  es: {
    lede: 'Navegación de páginas, completa o compacta, con movimiento líquido o uno estándar más calmado.',
    seoTitle: 'Magma Pagination — configurador de selección líquida · Álex Salmerón',
    seoDesc: 'Configurador interactivo de la Pagination de Magma: Completa, con una selección compartida que viaja entre páginas, y Compacta, con transiciones independientes de cada cifra. Cada una con movimiento líquido o estándar.',
    copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo',
    labels: { group: 'Paginación', previous: 'Página anterior', next: 'Página siguiente', page: (n: number) => `Página ${n}` },
    summary: (page: number, total: number) => `Página ${page} de ${total}`,
    sections: { pagination: 'Paginación', liquid: 'Movimiento líquido' },
    fields: { variant: 'Tipo', motion: 'Movimiento', total: 'Total de páginas', page: 'Página actual', duration: 'Duración', stretch: 'Estiramiento', viscosity: 'Viscosidad', elasticity: 'Elasticidad' },
    variantNames: { complete: 'Completa', compact: 'Compacta' },
    motionNames: { magma: 'Líquido', standard: 'Estándar' },
  },
} as const

export const paginationText = (language: Language) => copy[language]
export const paginationLabels = (language: Language): MagmaPaginationLabels => copy[language].labels
