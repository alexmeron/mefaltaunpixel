const en = {
  lede: 'Eighteen line icons with liquid physics: they fill, swing, unlock and morph when pressed.',
  seoTitle: 'Magma Animated Icons — liquid SVG icons for React · Álex Salmerón',
  seoDesc: 'Eighteen interactive animated SVG icons from Magma, with adjustable elasticity, viscosity and amplitude.',
  canvas: 'Interactive canvas',
  group: 'Liquid motion',
  fields: { elasticity: 'Elasticity', viscosity: 'Viscosity', amplitude: 'Amplitude' },
  showcase: { pause: 'Pause animated icon showcase', resume: 'Resume animated icon showcase', next: 'Show next icon without animation' },
  icons: {
    heart: 'Heart', bookmark: 'Bookmark', calendar: 'Calendar', bell: 'Notification', download: 'Download', trash: 'Delete',
    lock: 'Lock', eye: 'Visibility', send: 'Send', copy: 'Copy', refresh: 'Refresh', theme: 'Theme',
    search: 'Search', sound: 'Sound', star: 'Favorite', wifi: 'Wi-Fi', menu: 'Menu', link: 'Link',
  },
}

const es: typeof en = {
  lede: 'Dieciocho iconos de línea con física líquida: se rellenan, se balancean, se desbloquean y se transforman al pulsarlos.',
  seoTitle: 'Magma Animated Icons — iconos SVG líquidos para React · Álex Salmerón',
  seoDesc: 'Dieciocho iconos SVG animados e interactivos de Magma, con elasticidad, viscosidad y amplitud ajustables.',
  canvas: 'Lienzo interactivo',
  group: 'Movimiento líquido',
  fields: { elasticity: 'Elasticidad', viscosity: 'Viscosidad', amplitude: 'Amplitud' },
  showcase: { pause: 'Pausar la secuencia de iconos', resume: 'Reanudar la secuencia de iconos', next: 'Mostrar el siguiente icono sin animación' },
  icons: {
    heart: 'Corazón', bookmark: 'Marcador', calendar: 'Calendario', bell: 'Notificación', download: 'Descargar', trash: 'Eliminar',
    lock: 'Candado', eye: 'Visibilidad', send: 'Enviar', copy: 'Copiar', refresh: 'Actualizar', theme: 'Tema',
    search: 'Buscar', sound: 'Sonido', star: 'Favorito', wifi: 'Wi-Fi', menu: 'Menú', link: 'Enlace',
  },
}

/** Spanish when the page is in Spanish, English otherwise. */
export const animatedIconsText = (language: string) => (language === 'es' ? es : en)
