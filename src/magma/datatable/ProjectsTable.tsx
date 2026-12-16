import { useState } from 'react'
import { BarChart3, Layers, LayoutDashboard, Smartphone, Workflow, type LucideIcon } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { MagmaDataTable, scope } from '../ui'
import type { DataTableAction, DataTableColumn, MagmaDataTableProps } from '../ui'
import { tableText } from './copy'
import styles from './ProjectsTable.module.css'

type Status = 'progress' | 'completed' | 'review' | 'backlog'
interface Project { id: number; name: string; status: Status; progress: number; date: number; icon: LucideIcon; team: string[] }

const SEED: Project[] = [
  { id: 1, name: 'Design system', status: 'progress', progress: 75, date: 20, icon: Layers, team: ['AL', 'MK'] },
  { id: 2, name: 'Website redesign', status: 'completed', progress: 100, date: 22, icon: LayoutDashboard, team: ['JD', 'SK'] },
  { id: 3, name: 'Mobile app', status: 'progress', progress: 45, date: 24, icon: Smartphone, team: ['AL', 'RN'] },
  { id: 4, name: 'Analytics dashboard', status: 'review', progress: 85, date: 26, icon: BarChart3, team: ['MK', 'JD'] },
  { id: 5, name: 'User onboarding', status: 'backlog', progress: 15, date: 28, icon: Workflow, team: ['SK'] },
]
const MEMBERS: Record<string, { name: string; color: string; dark?: boolean }> = {
  AL: { name: 'Alex Lewis', color: '#d4d4d8' }, MK: { name: 'Maya Kim', color: '#a1a1aa' }, JD: { name: 'James Davis', color: '#e4e4e7' },
  SK: { name: 'Sarah King', color: '#71717a', dark: true }, RN: { name: 'Ryan Nelson', color: '#b8b8bf' },
}

type Effects = Pick<MagmaDataTableProps<Project>, 'liquidSelection' | 'bulkMotion' | 'dragReorder' | 'tension' | 'viscosity'>

/** Six-line example of the table: five projects, five columns, selection, bulk actions and drag to reorder. */
export function ProjectsTable({ compact, ...effects }: Effects & { compact?: boolean }) {
  const t = tableText(useLanguage().language)
  const [data, setData] = useState<Project[]>(SEED)
  const [notice, setNotice] = useState('')

  const remove = (ids: number[], verb: 'archived' | 'deleted') => { setData((d) => d.filter((p) => !ids.includes(p.id))); setNotice(t.notice[verb](ids.length)) }
  const complete = (ids: number[]) => setData((d) => d.map((p) => (ids.includes(p.id) ? { ...p, status: 'completed', progress: 100 } : p)))

  const columns: DataTableColumn<Project>[] = [
    {
      id: 'name', header: t.columns.project, track: 'minmax(150px, 2.4fr)',
      render: (p) => (
        <div className={styles.project}>
          <span className={styles.icon}><p.icon aria-hidden /></span>
          <div style={{ minWidth: 0 }}><div className={styles.name}>{p.name}</div><div className={styles.pid}>PRJ-{String(p.id).padStart(3, '0')}</div></div>
        </div>
      ),
    },
    { id: 'status', header: t.columns.status, track: 'minmax(86px, 1.15fr)', render: (p) => <span className={styles.status}>● {t.status[p.status]}</span> },
    { id: 'progress', header: t.columns.progress, track: 'minmax(78px, 1.2fr)', render: (p) => <div className={styles.progress}><div className={styles.track}><div className={styles.fill} style={{ width: `${p.progress}%` }} /></div>{p.progress}%</div> },
    { id: 'date', header: t.columns.due, track: 'minmax(54px, 0.7fr)', align: 'center', render: (p) => <span className={styles.date}>{t.day(p.date)}</span> },
    {
      id: 'team', header: t.columns.team, track: 'minmax(48px, 0.6fr)', align: 'end',
      render: (p, tip) => (
        <div className={styles.avatars}>
          {p.team.map((m) => (
            <span key={m} className={styles.avatar} data-tone={MEMBERS[m].dark ? 'dark' : undefined} tabIndex={0} aria-label={MEMBERS[m].name} style={{ background: MEMBERS[m].color }} {...tip(`${p.id}-${m}`, MEMBERS[m].name)}>{m}</span>
          ))}
        </div>
      ),
    },
  ]
  const bulkActions: DataTableAction<Project>[] = [
    { label: t.actions.complete, icon: 'check', onSelect: (r) => complete(r.map((p) => p.id)) },
    { label: t.actions.archive, icon: 'archive', onSelect: (r) => remove(r.map((p) => p.id), 'archived') },
    { label: t.actions.delete, icon: 'trash', onSelect: (r) => remove(r.map((p) => p.id), 'deleted') },
  ]

  return (
    <div className={scope.scope} style={{ width: '100%' }}>
      <MagmaDataTable
        {...effects} label={t.tableLabel} rows={data} columns={columns} bulkActions={bulkActions} labels={t.labels} defaultSelected={[2, 3]}
        onReorder={(ids) => { setData((d) => ids.map((id) => d.find((p) => p.id === id)).filter((p): p is Project => !!p)); setNotice(t.labels.reordered) }}
        bulkPlacement={compact ? 'overlay' : 'below'}
      />
      {!compact && <p className={styles.notice} role="status">{notice}</p>}
    </div>
  )
}
