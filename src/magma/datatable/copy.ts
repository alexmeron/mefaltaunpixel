import type { Language } from '../../context/LanguageContext'

const copy = {
  en: {
    lede: 'A data table with a liquid selection, drag to reorder and a bulk bar that springs in.',
    seoTitle: 'Magma Data Table — liquid selection configurator · Álex Salmerón',
    seoDesc: 'Interactive configurator for the Magma Data Table: liquid selection, liquid bulk actions and drag to reorder, with surface tension and viscosity.',
    tableLabel: 'Projects',
    status: { progress: 'In progress', completed: 'Completed', review: 'In review', backlog: 'Backlog' },
    columns: { project: 'Project', status: 'Status', progress: 'Progress', due: 'Due date', team: 'Team' },
    day: (d: number) => `Dec ${d}`,
    actions: { complete: 'Mark as completed', archive: 'Archive', delete: 'Delete' },
    notice: { archived: (n: number) => `${n} ${n === 1 ? 'project' : 'projects'} archived`, deleted: (n: number) => `${n} ${n === 1 ? 'project' : 'projects'} deleted` },
    labels: {
      selectRow: 'Select project', reorderRow: 'Reorder project', selected: '{n} selected', clearSelection: 'Clear selection',
      bulkActions: 'Bulk actions', reordered: 'Project reordered', empty: 'No projects found',
    },
    copyConfig: 'Copy configuration', copied: 'Copied', canvas: 'Interactive canvas',
    sections: { behaviours: 'Behaviours', surface: 'Liquid surface' },
    fields: { liquid: 'Liquid selection', bulk: 'Liquid bulk actions', reorder: 'Drag to reorder', tension: 'Surface tension', viscosity: 'Viscosity' },
  },
  es: {
    lede: 'Una tabla de datos con selección líquida, reordenación arrastrando y una barra de acciones que entra con muelle.',
    seoTitle: 'Magma Data Table — configurador de selección líquida · Álex Salmerón',
    seoDesc: 'Configurador interactivo de la Data Table de Magma: selección líquida, acciones en lote líquidas y reordenación arrastrando, con tensión superficial y viscosidad.',
    tableLabel: 'Proyectos',
    status: { progress: 'En progreso', completed: 'Completado', review: 'En revisión', backlog: 'Backlog' },
    columns: { project: 'Proyecto', status: 'Estado', progress: 'Progreso', due: 'Entrega', team: 'Equipo' },
    day: (d: number) => `${d} dic`,
    actions: { complete: 'Marcar como completado', archive: 'Archivar', delete: 'Eliminar' },
    notice: { archived: (n: number) => `${n} ${n === 1 ? 'proyecto archivado' : 'proyectos archivados'}`, deleted: (n: number) => `${n} ${n === 1 ? 'proyecto eliminado' : 'proyectos eliminados'}` },
    labels: {
      selectRow: 'Seleccionar proyecto', reorderRow: 'Reordenar proyecto', selected: '{n} seleccionados', clearSelection: 'Quitar selección',
      bulkActions: 'Acciones en lote', reordered: 'Proyecto reordenado', empty: 'No hay proyectos',
    },
    copyConfig: 'Copiar configuración', copied: 'Copiado', canvas: 'Lienzo interactivo',
    sections: { behaviours: 'Comportamientos', surface: 'Superficie líquida' },
    fields: { liquid: 'Selección líquida', bulk: 'Acciones en lote líquidas', reorder: 'Arrastrar para reordenar', tension: 'Tensión superficial', viscosity: 'Viscosidad' },
  },
} as const

export const tableText = (language: Language) => copy[language]
