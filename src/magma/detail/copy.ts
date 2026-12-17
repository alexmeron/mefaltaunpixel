import type { Language } from '../../context/LanguageContext'

// Chrome shared by every component detail page.
const copy = {
  en: { back: 'Magma', of: 'of', previous: 'Previous component', next: 'Next component', previousArrow: 'Previous component', nextArrow: 'Next component',
    playground: 'Playground', code: 'Code', language: 'React', copyCode: 'Copy code', copied: 'Copied', expand: 'Expand', collapse: 'Collapse', reset: 'Reset',
    variants: 'Variants', inAction: 'In action', inspector: 'Properties'
  },
  es: {
    back: 'Magma', of: 'de', previous: 'Componente anterior', next: 'Componente siguiente', previousArrow: 'Componente anterior', nextArrow: 'Componente siguiente',
    playground: 'Playground', code: 'Código', language: 'React', copyCode: 'Copiar código', copied: 'Copiado', expand: 'Expandir', collapse: 'Contraer', reset: 'Restablecer',
    variants: 'Variantes', inAction: 'En acción', inspector: 'Propiedades',
  },
} as const

export const getDetailCopy = (language: Language) => copy[language]
