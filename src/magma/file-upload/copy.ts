import type { FileUploadLabels } from '../ui'

const en = {
  lede: 'A drop zone that behaves like a membrane and rows that fill like liquid: they flood red when an upload fails, drain on retry and dissolve when removed.',
  seoTitle: 'Magma File Upload — liquid drop zone and upload rows · Álex Salmerón',
  seoDesc: 'Interactive File Upload from Magma: an adaptive drop zone, liquid progress with the Slider physics, rolling numbers, failure, retry and removal animations.',
  canvas: 'Interactive canvas', copyConfig: 'Copy configuration', copied: 'Copied',
  sections: { liquid: 'Liquid fill', simulate: 'Simulation' },
  fields: { amplitude: 'Amplitude', viscosity: 'Viscosity', speed: 'Upload speed' },
  sim: { add: 'Add file', three: 'Add 3 files', fail: 'Simulate failure', reset: 'Reset' },
  hint: 'Drop files here or use the simulation controls. Nothing leaves your browser.',
  statesTitle: 'States',
  states: { empty: 'Empty', uploading: 'Uploading', complete: 'Complete', failed: 'Failed' },
  dialog: { open: 'Upload files', title: 'Upload files', description: 'Drop your files or browse. They are only simulated here: nothing leaves your device.', done: 'Done', close: 'Close dialog' },
  example: { title: 'Upload dialog', hint: 'The real Magma Dialog, with an empty uploader.' },
  labels: {
    choose: 'Choose files to upload', dropTitle: 'Drop your files here', browse: 'or browse files', addMore: 'Add more files',
    failed: 'Upload failed', retrying: 'Retrying…', uploaded: 'File uploaded!', removed: 'Removed', cancelled: 'Cancelled',
    pause: 'Pause upload', resume: 'Resume upload', retry: 'Retry upload', retryBusy: 'Retrying upload', complete: 'Upload complete', remove: 'Remove',
    percent: (n: number) => `${n} percent`,
  } satisfies FileUploadLabels,
}

const es: typeof en = {
  lede: 'Una zona de carga que se comporta como una membrana y filas que se llenan como un líquido: se inundan de rojo si falla, se vacían al reintentar y se disuelven al quitarlas.',
  seoTitle: 'Magma File Upload — zona de carga y filas líquidas · Álex Salmerón',
  seoDesc: 'File Upload interactivo de Magma: zona de carga adaptativa, progreso líquido con la física del Slider, números rodantes, fallo, reintento y eliminación animados.',
  canvas: 'Lienzo interactivo', copyConfig: 'Copiar configuración', copied: 'Copiado',
  sections: { liquid: 'Relleno líquido', simulate: 'Simulación' },
  fields: { amplitude: 'Amplitud', viscosity: 'Viscosidad', speed: 'Velocidad de subida' },
  sim: { add: 'Añadir archivo', three: 'Añadir 3 archivos', fail: 'Simular fallo', reset: 'Reiniciar' },
  hint: 'Suelta archivos aquí o usa los controles de simulación. Nada sale de tu navegador.',
  statesTitle: 'Estados',
  states: { empty: 'Vacío', uploading: 'Subiendo', complete: 'Completado', failed: 'Fallido' },
  dialog: { open: 'Subir archivos', title: 'Subir archivos', description: 'Suelta tus archivos o búscalos. Aquí solo se simulan: nada sale de tu dispositivo.', done: 'Listo', close: 'Cerrar diálogo' },
  example: { title: 'Diálogo de subida', hint: 'El Dialog real de Magma, con un uploader vacío.' },
  labels: {
    choose: 'Elegir archivos para subir', dropTitle: 'Suelta tus archivos aquí', browse: 'o busca en tus archivos', addMore: 'Añadir más archivos',
    failed: 'Error al subir', retrying: 'Reintentando…', uploaded: '¡Archivo subido!', removed: 'Eliminado', cancelled: 'Cancelado',
    pause: 'Pausar subida', resume: 'Reanudar subida', retry: 'Reintentar subida', retryBusy: 'Reintentando subida', complete: 'Subida completada', remove: 'Quitar',
    percent: (n: number) => `${n} por ciento`,
  },
}

/** Spanish when the page is in Spanish, English otherwise. */
export const fileUploadText = (language: string) => (language === 'es' ? es : en)

export const SAMPLE_FILES = [
  { name: 'Design system.fig', size: 8400000 },
  { name: 'Motion exploration.mp4', size: 48200000 },
  { name: 'Magma guidelines.pdf', size: 2800000 },
  { name: 'Components.png', size: 1600000 },
  { name: 'Brand assets.zip', size: 21700000 },
]
