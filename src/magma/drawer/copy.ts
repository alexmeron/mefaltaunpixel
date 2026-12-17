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
  es: {
    lede: 'Un drawer flotante cuyo borde se curva como un líquido al abrirse, cerrarse y arrastrarlo. Tres variantes, seis efectos opcionales.',
    seoTitle: 'Magma Drawer — panel lateral líquido · Álex Salmerón',
    seoDesc: 'Configurador interactivo del Drawer de Magma: Magma, Soft y Flat, con borde líquido, arrastrar para cerrar, resistencia elástica, fondo animado, contenido escalonado y empuje del contenido.',
    open: 'Mostrar drawer', title: 'Apariencia', description: 'Personaliza tu espacio de trabajo para hacerlo tuyo.',
    theme: 'Tema de la interfaz', themes: { light: 'Claro', dark: 'Oscuro', system: 'Sistema' },
    accent: 'Color de acento', accents: ['Plata', 'Naranja', 'Verde', 'Azul', 'Violeta'],
    scale: 'Escala de la interfaz', compact: 'Diseño compacto', animations: 'Mostrar animaciones',
    cancel: 'Cancelar', save: 'Guardar cambios', saved: 'Preferencias guardadas', closeLabel: 'Cerrar drawer',
    copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo', hint: 'Activa y desactiva los efectos y prueba el Drawer.',
    sections: { appearance: 'Apariencia', effects: 'Efectos', physics: 'Borde líquido' },
    fields: { variant: 'Variante', liquid: 'Borde líquido', drag: 'Arrastrar para cerrar', resist: 'Resistencia elástica', backdrop: 'Fondo animado', stagger: 'Contenido escalonado', push: 'Empujar contenido', amplitude: 'Amplitud', viscosity: 'Viscosidad', stiffness: 'Rigidez', damping: 'Amortiguación' },
    variantNames: { magma: 'Magma', soft: 'Soft', flat: 'Flat' },
  },
} as const

export const drawerText = (language: Language) => copy[language]
