import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A stack of notifications that never unfolds: the newest sits in front, only it keeps time, and hovering or focusing pauses it.',
    seoTitle: 'Magma Toast — notification configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Toast: Success, Info, Warning and Error, tinted or neutral, with Undo and a circular timer.',
    show: 'Show toast', showMore: 'Show another', hint: 'Press it several times to see the stack: up to three, the newest in front.',
    undo: 'Undo', close: 'Dismiss notification', region: 'Notifications', undoneTitle: 'Changes undone', undoneDesc: 'Previous state restored.',
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    motionNames: { magma: 'Liquid', standard: 'Standard' },
    sections: { appearance: 'Appearance', behavior: 'Behavior' },
    fields: { motion: 'Motion', variant: 'Variant', tinted: 'Tinted background', undo: 'Undo', loader: 'Loader', duration: 'Duration' },
    variantNames: { success: 'Success', info: 'Info', warning: 'Warning', error: 'Error' },
    messages: {
      success: ['Changes saved', 'Your changes have been saved.'],
      info: ['Update available', 'A new version is ready to install.'],
      warning: ['Storage almost full', 'You are approaching your limit.'],
      error: ['Upload failed', 'Something went wrong. Try again.'],
    },
  },
  es: {
    lede: 'Una pila de notificaciones que nunca se despliega: la más nueva queda delante, solo ella cuenta el tiempo, y se pausa con hover o foco.',
    seoTitle: 'Magma Toast — configurador de notificaciones · Álex Salmerón',
    seoDesc: 'Configurador interactivo del Toast de Magma: Success, Info, Warning y Error, tintado o neutro, con Deshacer y temporizador circular.',
    show: 'Mostrar toast', showMore: 'Mostrar otro', hint: 'Púlsalo varias veces para ver la pila: hasta tres, la más nueva delante.',
    undo: 'Deshacer', close: 'Cerrar notificación', region: 'Notificaciones', undoneTitle: 'Cambios deshechos', undoneDesc: 'Estado anterior restaurado.',
    copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo',
    motionNames: { magma: 'Líquido', standard: 'Estándar' },
    sections: { appearance: 'Apariencia', behavior: 'Comportamiento' },
    fields: { motion: 'Movimiento', variant: 'Variante', tinted: 'Fondo tintado', undo: 'Deshacer', loader: 'Loader', duration: 'Duración' },
    variantNames: { success: 'Éxito', info: 'Info', warning: 'Aviso', error: 'Error' },
    messages: {
      success: ['Cambios guardados', 'Tus cambios se han guardado.'],
      info: ['Actualización disponible', 'Hay una nueva versión lista para instalar.'],
      warning: ['Almacenamiento casi lleno', 'Te estás acercando al límite.'],
      error: ['Error al subir', 'Algo ha fallado. Inténtalo de nuevo.'],
    },
  },
} as const

export const toastText = (language: Language) => copy[language]
