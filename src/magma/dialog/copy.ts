import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A modal that opens with an elastic bounce and leaves the same way. Three variants, four optional effects.',
    seoTitle: 'Magma Dialog — modal configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Dialog: Magma, Soft and Flat, with staggered content, elastic dismiss, backdrop motion and morph from trigger.',
    open: 'Show dialog', title: 'Edit project', description: 'Update your project details. Changes will be visible to everyone on your team.',
    nameLabel: 'Project name', nameValue: 'Magma Design System', cancel: 'Cancel', save: 'Save changes', saved: 'Changes saved', savedDescription: 'Your changes have been saved.', closeLabel: 'Close dialog',
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas', hint: 'Turn the effects on and off and try the Dialog.',
    sections: { appearance: 'Appearance', effects: 'Effects' },
    fields: { variant: 'Variant', stagger: 'Content stagger', elastic: 'Elastic dismiss', backdrop: 'Backdrop motion', morph: 'Morph from trigger' },
    variantNames: { magma: 'Magma', soft: 'Soft', flat: 'Flat' },
  },
} as const

export const dialogText = (language: Language) => copy[language]
