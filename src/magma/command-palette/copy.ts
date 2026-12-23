import type { Language } from '../../context/LanguageContext'
import type { MagmaCommand } from '../ui'

const copy = {
  en: {
    lede: 'A fluid command menu with liquid selection and animated icons. Standard swaps the liquid shape for a plain highlight bar.',
    seoTitle: 'Magma Command Palette — liquid selection configurator · Álex Salmerón',
    seoDesc: 'Interactive Magma Command Palette: search and run commands, with a liquid selection shared between items and animated icons.',
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    labels: { placeholder: 'Type a command or search…', empty: 'No commands found', navigate: 'Navigate', select: 'Select', close: 'Close', open: 'Open command palette' },
    groups: { general: 'General', actions: 'Actions' },
    commands: {
      search: 'Search workspace', theme: 'Switch theme', star: 'Add to favorites', bookmark: 'Save for later',
      eye: 'Adjust opacity', copy: 'Copy link', send: 'Send invitation', download: 'Download file', trash: 'Delete item',
    },
    status: 'Use the keyboard or hover over commands.', applied: 'Applied', demo: 'Demo action',
    sections: { motion: 'Motion', liquid: 'Liquid Motion' },
    motionNames: { magma: 'Liquid', standard: 'Standard' },
    fields: { motion: 'Motion', duration: 'Duration', stretch: 'Stretch', viscosity: 'Viscosity', elasticity: 'Elasticity' },
  },
  es: {
    lede: 'Un menú de comandos fluido con selección líquida e iconos animados. En Estándar el resaltado es una barra normal, sin curvas.',
    seoTitle: 'Magma Command Palette — configurador de selección líquida · Álex Salmerón',
    seoDesc: 'Command Palette interactiva de Magma: busca y ejecuta comandos, con una selección líquida compartida entre ítems e iconos animados.',
    copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo',
    labels: { placeholder: 'Escribe un comando o busca…', empty: 'No se encontraron comandos', navigate: 'Navegar', select: 'Seleccionar', close: 'Cerrar', open: 'Abrir la paleta de comandos' },
    groups: { general: 'General', actions: 'Acciones' },
    commands: {
      search: 'Buscar en el espacio', theme: 'Cambiar tema', star: 'Añadir a favoritos', bookmark: 'Guardar para después',
      eye: 'Ajustar opacidad', copy: 'Copiar enlace', send: 'Enviar invitación', download: 'Descargar archivo', trash: 'Eliminar elemento',
    },
    status: 'Usa el teclado o pasa el cursor por los comandos.', applied: 'Aplicado', demo: 'Acción de demostración',
    sections: { motion: 'Movimiento', liquid: 'Movimiento líquido' },
    motionNames: { magma: 'Líquido', standard: 'Estándar' },
    fields: { motion: 'Movimiento', duration: 'Duración', stretch: 'Estiramiento', viscosity: 'Viscosidad', elasticity: 'Elasticidad' },
  },
} as const

export const commandPaletteText = (language: Language) => copy[language]

/** The nine commands of the reference, in two groups. */
export function paletteCommands(language: Language): MagmaCommand[] {
  const t = copy[language]
  const row = (icon: MagmaCommand['icon'], group: string): MagmaCommand => ({ id: icon, icon, label: t.commands[icon as keyof typeof t.commands], group })
  return [
    row('search', t.groups.general), row('theme', t.groups.general),
    row('star', t.groups.actions), row('bookmark', t.groups.actions), row('eye', t.groups.actions), row('copy', t.groups.actions),
    row('send', t.groups.actions), row('download', t.groups.actions), row('trash', t.groups.actions),
  ]
}

/** Switches the site theme through the header's own toggle, so the header stays in step. */
export function toggleSiteTheme() {
  const header = document.querySelector<HTMLButtonElement>('button[aria-label="Toggle theme"]')
  if (header) return header.click()
  const root = document.documentElement
  root.setAttribute('data-theme', root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark')
}
