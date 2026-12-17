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
  es: {
    lede: 'Un modal que se abre con un rebote elástico y se va de la misma forma. Tres variantes, cuatro efectos opcionales.',
    seoTitle: 'Magma Dialog — configurador de modal · Álex Salmerón',
    seoDesc: 'Configurador interactivo del Dialog de Magma: Magma, Soft y Flat, con contenido escalonado, cierre elástico, fondo animado y morph desde el botón.',
    open: 'Mostrar diálogo', title: 'Editar proyecto', description: 'Actualiza los datos de tu proyecto. Los cambios serán visibles para todo tu equipo.',
    nameLabel: 'Nombre del proyecto', nameValue: 'Magma Design System', cancel: 'Cancelar', save: 'Guardar cambios', saved: 'Cambios guardados', savedDescription: 'Tus cambios se han guardado.', closeLabel: 'Cerrar diálogo',
    copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo', hint: 'Activa y desactiva los efectos y prueba el Dialog.',
    sections: { appearance: 'Apariencia', effects: 'Efectos' },
    fields: { variant: 'Variante', stagger: 'Contenido escalonado', elastic: 'Cierre elástico', backdrop: 'Fondo animado', morph: 'Morph desde el botón' },
    variantNames: { magma: 'Magma', soft: 'Soft', flat: 'Flat' },
  },
} as const

export const dialogText = (language: Language) => copy[language]
