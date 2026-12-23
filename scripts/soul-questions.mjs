// What visitors asked Soul in the last 7 days: first what it could not answer, then the rest and the totals. Read only.
//   node scripts/soul-questions.mjs [--remote]
import { execFileSync } from 'node:child_process'

const where = process.argv.includes('--remote') ? '--remote' : '--local'
const sql = `SELECT topic, outcome, question, COUNT(*) AS times, MAX(day) AS day FROM questions
  GROUP BY topic, outcome, lower(question) ORDER BY topic, times DESC;
  SELECT week, topic, outcome, total FROM question_totals ORDER BY week DESC, total DESC LIMIT 60;`
const [{ results: asked }, { results: totals }] = JSON.parse(
  execFileSync('wrangler', ['d1', 'execute', 'soul', where, '--yes', '--json', '--command', sql], { encoding: 'utf8', maxBuffer: 1 << 26 }),
)
const print = (title, rows) => {
  console.log(`\n${title} (${rows.length})`)
  for (const r of rows) console.log(`  [${r.topic}] ${r.question}${r.times > 1 ? `  x${r.times}` : ''}  ${r.day}`)
}
print('No supo contestar', asked.filter((r) => r.outcome === 'missing'))
print('No las entendió', asked.filter((r) => r.outcome === 'unclear'))
print('Contestadas', asked.filter((r) => r.outcome === 'answered'))
console.log('\nTotales por semana')
for (const r of totals) console.log(`  ${r.week}  ${r.topic} / ${r.outcome}: ${r.total}`)
