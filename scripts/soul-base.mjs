// Moves Soul's knowledge between the repo copy (src/data/soul-base.json) and D1. D1 is the source of truth;
// the repo copy seeds an empty database and is what the Worker uses if D1 is unavailable.
//   node scripts/soul-base.mjs seed   [--remote]   add the entries D1 does not have yet (never overwrites)
//   node scripts/soul-base.mjs export [--remote]   refresh the repo copy from D1
//   node scripts/soul-base.mjs update [--remote] [--apply]   list the entries whose text differs from the repo copy;
//                                                  with --apply, overwrite them in D1 (knowledge_history keeps the old text)
// Local by default: --remote touches the real database.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const DB = 'soul'
const COLUMNS = ['id', 'project', 'category', 'title_es', 'title_en', 'content_es', 'content_en', 'source', 'as_of', 'status']
const file = join(dirname(fileURLToPath(import.meta.url)), '..', 'src/data/soul-base.json')
const [action, ...flags] = process.argv.slice(2)
const where = flags.includes('--remote') ? '--remote' : '--local'
const d1 = (...args) => execFileSync('wrangler', ['d1', 'execute', DB, where, '--yes', ...args], { encoding: 'utf8', maxBuffer: 1 << 26 })
const quote = (v) => (v == null ? 'NULL' : `'${String(v).replaceAll("'", "''")}'`)

const runSql = (sql) => {
  const dir = mkdtempSync(join(tmpdir(), 'soul-'))
  try {
    writeFileSync(join(dir, 'run.sql'), sql)
    d1('--file', join(dir, 'run.sql'))
  } finally { rmSync(dir, { recursive: true }) }
}

if (action === 'seed') {
  const rows = JSON.parse(readFileSync(file, 'utf8'))
  runSql(rows.map((r) => `INSERT OR IGNORE INTO knowledge (${COLUMNS}) VALUES (${COLUMNS.map((c) => quote(r[c]))});`).join('\n'))
  console.log(`seed (${where.slice(2)}): ${rows.length} entries checked`)
} else if (action === 'export') {
  const [{ results }] = JSON.parse(d1('--json', '--command', `SELECT ${COLUMNS} FROM knowledge WHERE status = 'verified' ORDER BY rowid`))
  if (!results.length) throw new Error('D1 returned no entries: the repo copy was left untouched')
  writeFileSync(file, `${JSON.stringify(results, null, 2)}\n`)
  console.log(`export (${where.slice(2)}): ${results.length} entries`)
} else if (action === 'update') {
  const [{ results }] = JSON.parse(d1('--json', '--command', `SELECT ${COLUMNS} FROM knowledge`))
  const current = new Map(results.map((r) => [r.id, r]))
  const changes = JSON.parse(readFileSync(file, 'utf8')).flatMap((r) => {
    const old = current.get(r.id)
    const columns = old ? COLUMNS.filter((c) => (old[c] ?? null) !== (r[c] ?? null)) : []
    return columns.length ? [{ row: r, columns }] : []
  })
  for (const { row, columns } of changes) console.log(`${row.id}: ${columns.join(', ')}`)
  const apply = flags.includes('--apply')
  if (apply && changes.length) {
    runSql(changes.map(({ row, columns }) =>
      `UPDATE knowledge SET ${columns.map((c) => `${c} = ${quote(row[c])}`).join(', ')}, updated_at = datetime('now') WHERE id = ${quote(row.id)};`).join('\n'))
  }
  console.log(`update (${where.slice(2)}): ${changes.length} entries ${apply ? 'updated' : 'differ; add --apply to write them'}`)
} else {
  console.error('usage: node scripts/soul-base.mjs seed|export|update [--remote] [--apply]')
  process.exit(1)
}
