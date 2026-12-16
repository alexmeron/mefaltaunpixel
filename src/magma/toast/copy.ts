import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A stack of notifications that never unfolds: the newest sits in front, only it keeps time, and hovering or focusing pauses it.',
    seoTitle: 'Magma Toast — notification configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Toast: Success, Info, Warning and Error, tinted or neutral, with Undo and a circular timer.',
    show: 'Show toast', showMore: 'Show another', hint: 'Press it several times to see the stack: up to three, the newest in front.',
    undo: 'Undo', close: 'Dismiss notification', region: 'Notifications', undoneTitle: 'Changes undone', undoneDesc: 'Previous state restored.',
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    sections: { appearance: 'Appearance', behavior: 'Behavior' },
    fields: { variant: 'Variant', tinted: 'Tinted background', undo: 'Undo', loader: 'Loader', duration: 'Duration' },
    variantNames: { success: 'Success', info: 'Info', warning: 'Warning', error: 'Error' },
    messages: {
      success: ['Changes saved', 'Your changes have been saved.'],
      info: ['Update available', 'A new version is ready to install.'],
      warning: ['Storage almost full', 'You are approaching your limit.'],
      error: ['Upload failed', 'Something went wrong. Try again.'],
    },
  },
} as const

export const toastText = (language: Language) => copy[language]
