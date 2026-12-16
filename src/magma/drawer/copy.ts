import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A floating drawer whose edge bends like a liquid as it opens, closes and is dragged. Three variants, six optional effects.',
    seoTitle: 'Magma Drawer — liquid side panel · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Drawer: Magma, Soft and Flat, with a liquid edge, drag to dismiss, elastic resistance, backdrop motion, content stagger and push content.',
    open: 'Show drawer', title: 'Appearance', description: 'Customize your workspace to make it feel like yours.',
    theme: 'Interface theme', themes: { light: 'Light', dark: 'Dark', system: 'System' },
    accent: 'Accent color', accents: ['Silver', 'Orange', 'Green', 'Blue', 'Violet'],
    scale: 'Interface scale', compact: 'Compact layout', animations: 'Show animations',
    cancel: 'Cancel', save: 'Save changes', saved: 'Preferences saved', closeLabel: 'Close drawer',
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas', hint: 'Turn the effects on and off and try the Drawer.',
    sections: { appearance: 'Appearance', effects: 'Effects', physics: 'Liquid edge' },
    fields: { variant: 'Variant', liquid: 'Liquid edge', drag: 'Drag to dismiss', resist: 'Elastic resistance', backdrop: 'Backdrop motion', stagger: 'Content stagger', push: 'Push content', amplitude: 'Amplitude', viscosity: 'Viscosity', stiffness: 'Stiffness', damping: 'Damping' },
    variantNames: { magma: 'Magma', soft: 'Soft', flat: 'Flat' },
  },
} as const

export const drawerText = (language: Language) => copy[language]
