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
} as const

export const tableText = (language: Language) => copy[language]
