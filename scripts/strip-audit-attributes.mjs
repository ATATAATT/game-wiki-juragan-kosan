import crypto from 'node:crypto'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const config = JSON.parse(await readFile('project.config.json', 'utf8'))
if (config.templateMode) {
  console.log('Template mode active; skipping production audit-attribute stripping.')
  process.exit(0)
}

const root = path.resolve('out')
const sha256 = (text) => crypto.createHash('sha256').update(text, 'utf8').digest('hex')

const INTERNAL_AUDIT_ATTRS = [
  'data-core-keyword',
  'data-editorial-copy',
  'data-editorial-role',
  'data-page-kind',
  'data-seo-root',
  'data-category',
  'data-primary-nav-item',
  'data-primary-nav-route',
  'data-nav-kind',
  'data-nav-source',
  'data-primary-task-link',
  'data-ad-surface',
]

const attrPattern = new RegExp(
  `\\s+(?:${INTERNAL_AUDIT_ATTRS.join('|')})(?:\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s>]+))?`,
  'gi',
)

function stripAuditAttributes(html) {
  return html.replace(/<[a-z][^>]*>/gi, (tag) => tag.replace(attrPattern, ''))
}

async function findHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((entry) => {
      const target = path.join(directory, entry.name)
      return entry.isDirectory() ? findHtmlFiles(target) : target.endsWith('.html') ? [target] : []
    }),
  )
  return files.flat()
}

const files = await findHtmlFiles(root)
const routeHashes = {}
for (const file of files) {
  const original = await readFile(file, 'utf8')
  const cleaned = stripAuditAttributes(original)
  await writeFile(file, cleaned, 'utf8')
  if (path.basename(file) === 'index.html' && !/[\\/](404|_not-found)[\\/]/.test(file)) {
    const relative = path.relative(root, path.dirname(file)).replaceAll('\\', '/')
    const route = relative === '' ? '/' : '/' + relative + '/'
    routeHashes[route] = sha256(cleaned)
  }
}

await mkdir('.next', { recursive: true })
await writeFile(
  path.join('.next', 'audit-integrity.json'),
  JSON.stringify({ version: 1, strippedAt: new Date().toISOString(), files: routeHashes }, null, 2) + '\n',
  'utf8',
)
console.log(`Stripped internal audit attributes from ${files.length} production HTML files.`)
