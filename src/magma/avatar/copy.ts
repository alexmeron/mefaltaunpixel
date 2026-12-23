import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A photo or initials, with a status dot. Hover the group and the face under the pointer rises while its neighbours step aside; the liquid tooltip follows. Switch to Standard for a plain hover with no pushing. Pick a face to change the profile, press the portrait to cycle the status.',
    seoTitle: 'Magma Avatar — avatar and avatar group configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Avatar and Avatar Group: photos with initials fallback, status dot, damped hover motion and a liquid tooltip.',
    name: 'Avatar', copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    hint: 'Hover the group · Pick a face · Press the portrait to change status',
    group: 'Choose a profile', showAll: 'Show all', showFewer: 'Show fewer',
    sections: { properties: 'Properties' },
    fields: { motion: 'Motion', content: 'Content', size: 'Size', status: 'Status' },
    motionNames: { magma: 'Liquid', standard: 'Standard' },
    contentNames: { mixed: 'Mixed', photo: 'Photo', initials: 'Initials' },
    statusNames: { online: 'Online', away: 'Away', busy: 'Busy', offline: 'Offline' },
  },
  es: {
    lede: 'Una foto o las iniciales, con un indicador de estado. Pasa el cursor por el grupo y la cara bajo el puntero se eleva mientras las vecinas le hacen sitio; el tooltip líquido la sigue. Con Estándar el hover es normal, sin empujar a nadie. Elige una cara para cambiar el perfil y pulsa el retrato para cambiar el estado.',
    seoTitle: 'Magma Avatar — configurador de avatar y grupo de avatares · Álex Salmerón',
    seoDesc: 'Configurador interactivo del Avatar y el Avatar Group de Magma: fotos con iniciales de respaldo, indicador de estado, movimiento amortiguado y tooltip líquido.',
    name: 'Avatar', copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo',
    hint: 'Cursor sobre el grupo · Elige una cara · Pulsa el retrato para cambiar el estado',
    group: 'Choose a profile', showAll: 'Show all', showFewer: 'Show fewer',
    sections: { properties: 'Propiedades' },
    fields: { motion: 'Movimiento', content: 'Contenido', size: 'Tamaño', status: 'Estado' },
    motionNames: { magma: 'Líquido', standard: 'Estándar' },
    contentNames: { mixed: 'Mixto', photo: 'Foto', initials: 'Iniciales' },
    statusNames: { online: 'Online', away: 'Away', busy: 'Busy', offline: 'Offline' },
  },
} as const

export const avatarText = (language: Language) => copy[language]
