import type { Language } from '../../context/LanguageContext'

// Chrome shared by every component detail page.
const copy = {
  en: { back: 'Magma', of: 'of', previous: 'Previous component', next: 'Next component', previousArrow: 'Previous component', nextArrow: 'Next component',
    playground: 'Playground', code: 'Code', language: 'React', copyCode: 'Copy code', copied: 'Copied', expand: 'Expand', collapse: 'Collapse', reset: 'Reset',
    variants: 'Variants', inAction: 'In action', inspector: 'Properties' },
} as const

export const getDetailCopy = (language: Language) => copy[language]
