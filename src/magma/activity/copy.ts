import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    tagline: 'One swarm. Multiple states. Continuous motion.',
    lede: 'An organic activity indicator that transforms into a contextual surface. Its particles continuously reorganize to communicate different stages of a process without interrupting motion.',
    seoTitle: 'Magma Activity — organic activity indicator configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Activity: a particle swarm that reorganizes into Hollow and Core formations and expands into a contextual surface, without ever interrupting its motion.',
    name: 'Activity', copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    sections: { properties: 'Properties', motion: 'Motion', content: 'Content' },
    fields: { variant: 'Variant', appearance: 'Appearance', state: 'State', speed: 'Motion speed', transition: 'Transition speed', label: 'Label', description: 'Description', disabled: 'Disabled' },
    variantNames: { swarm: 'Swarm', hollow: 'Hollow', core: 'Core' },
    appearanceNames: { monochrome: 'Monochrome', volcanic: 'Volcanic' },
    stateNames: { collapsed: 'Collapsed', expanded: 'Expanded' },
  },
  es: {
    tagline: 'Un enjambre. Varios estados. Movimiento continuo.',
    lede: 'Un indicador de actividad orgánico que se transforma en una superficie contextual. Sus partículas se reorganizan sin parar para comunicar las distintas fases de un proceso sin interrumpir el movimiento.',
    seoTitle: 'Magma Activity — configurador del indicador de actividad orgánico · Álex Salmerón',
    seoDesc: 'Configurador interactivo de la Activity de Magma: un enjambre de partículas que se reorganiza en las formaciones Hollow y Core y se expande en una superficie contextual, sin interrumpir nunca su movimiento.',
    name: 'Activity', copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo',
    sections: { properties: 'Propiedades', motion: 'Movimiento', content: 'Contenido' },
    fields: { variant: 'Variante', appearance: 'Apariencia', state: 'Estado', speed: 'Velocidad del movimiento', transition: 'Velocidad de transición', label: 'Etiqueta', description: 'Descripción', disabled: 'Desactivado' },
    variantNames: { swarm: 'Swarm', hollow: 'Hollow', core: 'Core' },
    appearanceNames: { monochrome: 'Monocromo', volcanic: 'Volcánico' },
    stateNames: { collapsed: 'Contraído', expanded: 'Expandido' },
  },
} as const

export const activityText = (language: Language) => copy[language]
