import { spawnSync } from 'node:child_process'
import { access } from 'node:fs/promises'
import path from 'node:path'

const softMode = process.argv.includes('--soft')
const hasOut = await access(path.resolve('out')).then(() => true).catch(() => false)

const checks = [
  { name: 'hero-media', args: ['scripts/verify-hero-media.mjs', '--rendered'], needsOut: true },
  { name: 'performance', args: ['scripts/verify-performance-output.mjs'], needsOut: true },
  { name: 'content-density', args: ['scripts/verify-content-density.mjs'], needsOut: true },
  { name: 'seo-output', args: ['scripts/verify-seo-output.mjs'], needsOut: true },
  { name: 'static-seo', args: ['scripts/audit-static-seo.mjs'], needsOut: true },
  { name: 'ads', args: ['scripts/verify-ad-output.mjs'], needsOut: true },
  { name: 'launch-readiness', args: ['scripts/check-launch-readiness.mjs'], needsOut: false },
]

const results = []
for (const check of checks) {
  if (check.needsOut && !hasOut) {
    results.push({
      name: check.name,
      ok: false,
      detail: 'Skipped because out/ is missing. Run "npx next build" (or "npm run build") first.',
    })
    continue
  }
  const run = spawnSync(process.execPath, check.args, { encoding: 'utf8', windowsHide: true })
  const stdout = String(run.stdout || '').trim()
  const stderr = String(run.stderr || '').trim()
  const ok = run.status === 0
  results.push({
    name: check.name,
    ok,
    detail: ok ? stdout : [stderr, stdout].filter(Boolean).join('\n'),
  })
}

const failed = results.filter((entry) => !entry.ok)
console.log(`=== Gate Diagnostic Report (${results.length - failed.length}/${results.length} passed) ===`)
for (const entry of results) {
  console.log(`[${entry.ok ? 'PASS' : 'FAIL'}] ${entry.name}`)
  if (!entry.ok && entry.detail) {
    for (const line of entry.detail.split(/\r?\n/)) {
      console.log(`  ${line}`)
    }
  } else if (entry.ok && entry.detail) {
    const warningLines = entry.detail.split(/\r?\n/).filter((line) => /warning|review notes|^\s*-\s+/i.test(line))
    for (const line of warningLines) {
      console.log(`  [WARN] ${line}`)
    }
  }
}

if (failed.length) {
  console.log(`\nAction required: optimize the ${failed.length} failed gate(s) above, then re-run "npm run verify" and "npm run launch:check".`)
  if (!softMode) process.exitCode = 1
} else {
  console.log('\nAll quality, SEO, media, and launch gates passed.')
}
