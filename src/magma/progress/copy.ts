const en = {
  lede: 'A progress bar whose edge is a liquid: it stretches while the value advances, bulges with inertia and, at 100%, a green wave washes over it.',
  seoTitle: 'Magma Progress — liquid progress bar configurator · Álex Salmerón',
  seoDesc: 'Interactive configurator for the Magma Progress: a liquid edge with adjustable fluidity, body motion, amplitude, viscosity and surface tension.',
  canvas: 'Interactive canvas', copyConfig: 'Copy configuration', copied: 'Copied',
  downloading: 'Downloading file', complete: 'Download complete', label: 'Download progress',
  run: 'Run', pause: 'Pause', reset: 'Reset',
  motionNames: { magma: 'Liquid', standard: 'Standard' },
  sections: { appearance: 'Appearance', motion: 'Motion', advanced: 'Advanced' },
  fields: { motion: 'Motion', value: 'Value', fluidity: 'Fluidity', body: 'Body motion', amplitude: 'Amplitude', viscosity: 'Viscosity', tension: 'Surface tension', slow: 'Slow motion' },
  statesTitle: 'States',
  states: { empty: 'Empty', progress: 'In progress', complete: 'Complete' },
  example: {
    download: 'Download', downloadFile: 'design-system-v2.zip', start: 'Download', again: 'Download again', opened: 'Open file',
    setup: 'Profile setup', next: 'Complete next step', restart: 'Start over', steps: ['Account', 'Details', 'Preferences', 'Review'],
    done: 'Your profile is ready', pending: (n: number, total: number) => `${n} of ${total} steps`,
  },
}

const es: typeof en = {
  lede: 'Una barra de progreso cuyo extremo es un líquido: se estira mientras avanza el valor, se abomba con inercia y, al llegar al 100%, una ola verde la cubre.',
  seoTitle: 'Magma Progress — configurador de barra de progreso líquida · Álex Salmerón',
  seoDesc: 'Configurador interactivo del Progress de Magma: un extremo líquido con fluidez, movimiento del cuerpo, amplitud, viscosidad y tensión superficial ajustables.',
  canvas: 'Lienzo interactivo', copyConfig: 'Copiar configuración', copied: 'Copiado',
  downloading: 'Descargando archivo', complete: 'Descarga completa', label: 'Progreso de la descarga',
  run: 'Iniciar', pause: 'Pausar', reset: 'Reiniciar',
  motionNames: { magma: 'Líquido', standard: 'Estándar' },
  sections: { appearance: 'Apariencia', motion: 'Movimiento', advanced: 'Avanzado' },
  fields: { motion: 'Movimiento', value: 'Valor', fluidity: 'Fluidez', body: 'Movimiento del cuerpo', amplitude: 'Amplitud', viscosity: 'Viscosidad', tension: 'Tensión superficial', slow: 'Cámara lenta' },
  statesTitle: 'Estados',
  states: { empty: 'Vacía', progress: 'En progreso', complete: 'Completa' },
  example: {
    download: 'Descarga', downloadFile: 'design-system-v2.zip', start: 'Descargar', again: 'Descargar de nuevo', opened: 'Abrir archivo',
    setup: 'Configurar perfil', next: 'Completar siguiente paso', restart: 'Empezar de nuevo', steps: ['Cuenta', 'Datos', 'Preferencias', 'Revisión'],
    done: 'Tu perfil está listo', pending: (n: number, total: number) => `${n} de ${total} pasos`,
  },
}

/** Spanish when the page is in Spanish, English otherwise. */
export const progressText = (language: string) => (language === 'es' ? es : en)
