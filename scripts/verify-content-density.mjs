import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { auditContentOutput, MIN_GUIDE_WORDS, MIN_QUICK_GUIDE_WORDS } from './lib/content-quality.mjs'

const report = await auditContentOutput()
await mkdir('.next', { recursive: true })
await writeFile(path.join('.next', 'content-quality-report.json'), JSON.stringify(report, null, 2) + '\n')
const deepGuides = report.reports.filter((row) => row.indexable && row.role === 'guide')
const quickGuides = report.reports.filter((row) => row.indexable && row.role === 'quick-guide')
console.log(
  `${report.templateMode ? 'Protected' : 'Production'} content quality verified for ${report.reports.length} routes; ` +
  `${deepGuides.length} deep guides (min ${MIN_GUIDE_WORDS} EN / locale-adjusted CJK) and ${quickGuides.length} quick guides (min ${MIN_QUICK_GUIDE_WORDS} EN / locale-adjusted CJK).`,
)
for (const row of [...deepGuides, ...quickGuides]) {
  console.log(
    `${row.route} [${row.role}]: ${row.bodyWords} substantive words, ${row.tableCount} table(s); ` +
    `${row.occurrences} exact (${row.phraseOccupancyPct}%) / ${row.effectiveOccurrences} natural (${row.effectiveOccupancyPct}%) coverage for "${row.primaryKeyword}"`,
  )
}
if (report.warnings.length) console.warn('Editorial review notes:\n- ' + report.warnings.join('\n- '))
if (report.failures.length) throw new Error('Content quality failures:\n- ' + report.failures.join('\n- '))
