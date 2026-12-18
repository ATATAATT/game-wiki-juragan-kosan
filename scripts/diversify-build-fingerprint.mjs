import crypto from 'node:crypto'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'

const config = JSON.parse(await readFile('project.config.json', 'utf8'))
if (config.templateMode) {
  console.log('Template mode active; skipping production build fingerprint diversification.')
  process.exit(0)
}

const outDir = path.resolve('out')
const seedSource = String(config.siteUrl || config.gameName || config.siteName || 'default-site')
  .toLowerCase()
  .replace(/\/+$/, '')
const digest = crypto.createHash('sha256').update(`wiki-fp-v1:${seedSource}`).digest()

const RESERVED_PREFIXES = new Set([
  'ad', 'ads', 'js', 'css', 'wp', 'ng', 'is', 'v2', 'v3', 'ui', 'ga', 'gt', 'cf', 'id',
])

function derivePrefix(bytes) {
  const letters = 'abcdefghjkmnpqrstuvwxyz'
  for (let offset = 0; offset < bytes.length - 3; offset++) {
    const a = letters[bytes[offset] % letters.length]
    const b = letters[bytes[offset + 1] % letters.length]
    const c = letters[bytes[offset + 2] % letters.length]
    const candidate = `${a}${b}${c}`
    if (!RESERVED_PREFIXES.has(candidate) && !RESERVED_PREFIXES.has(`${a}${b}`)) {
      return candidate
    }
  }
  return 'qxz'
}

const prefix = derivePrefix(digest)
const adAnchorPrefix = `${prefix}b`
const adSlotPrefix = `${prefix}u`
const runtimeHash = digest.toString('hex').slice(0, 8)
const runtimeRelPath = `/assets/${prefix}-${runtimeHash}.js`
const themeStorageKey = `${prefix}-theme`

const DATA_ATTR_MAP = Object.freeze({
  'data-wiki-shell': `data-${prefix}-sh`,
  'data-theme-mode': `data-${prefix}-tm`,
  'data-theme-toggle': `data-${prefix}-tt`,
  'data-menu-toggle': `data-${prefix}-mt`,
  'data-site-navigation': `data-${prefix}-nv`,
  'data-nav-group': `data-${prefix}-ng`,
  'data-nav-toggle': `data-${prefix}-nt`,
  'data-nav-dropdown': `data-${prefix}-nd`,
  'data-copy-code': `data-${prefix}-cc`,
  'data-copied-label': `data-${prefix}-cl`,
  'data-filterable-table': `data-${prefix}-ft`,
  'data-table-filter': `data-${prefix}-tf`,
  'data-youtube-embed': `data-${prefix}-ye`,
  'data-youtube-trigger': `data-${prefix}-yt`,
  'data-youtube-id': `data-${prefix}-yi`,
  'data-youtube-title': `data-${prefix}-yl`,
  'data-ad-anchor': `data-${prefix}-aa`,
  'data-ad-loader': `data-${prefix}-al`,
  'data-ad-slot': `data-${prefix}-as`,
  'data-ad-overflow': `data-${prefix}-ao`,
  'data-ad-eligible': `data-${prefix}-ae`,
})

const dataAttrEntries = Object.entries(DATA_ATTR_MAP).sort((a, b) => b[0].length - a[0].length)

function replaceDataAttrs(text) {
  let out = text
  for (const [from, to] of dataAttrEntries) {
    out = out.replaceAll(from, to)
  }
  return out
}

function transformCss(css) {
  let out = replaceDataAttrs(css)
  out = out.replace(/\.v3-(?=[a-z0-9_-])/g, `.${prefix}-`)
  out = out.replace(/\.ad-anchor(?=[-_.\s:[,{>+~)]|$)/g, `.${adAnchorPrefix}`)
  out = out.replace(/\.ad-slot(?=[-_.\s:[,{>+~)]|$)/g, `.${adSlotPrefix}`)
  return out
}

function transformScript(code) {
  let out = replaceDataAttrs(code)
  out = out.replaceAll("'wiki-theme'", `'${themeStorageKey}'`)
  out = out.replaceAll('"wiki-theme"', `"${themeStorageKey}"`)
  out = out.replace(/\.ad-slot(?=[-_'"\s\])])/g, `.${adSlotPrefix}`)
  out = out.replace(/\.ad-anchor(?=[-_'"\s\])])/g, `.${adAnchorPrefix}`)
  out = out.replace(/(["'\s])ad-slot(?=--|__|\s|["'])/g, `$1${adSlotPrefix}`)
  out = out.replace(/(["'\s])ad-anchor(?=--|__|\s|["'])/g, `$1${adAnchorPrefix}`)
  return out
}

function transformClassValue(value) {
  return value
    .replace(/\bv3-(?=[a-z0-9_-])/g, `${prefix}-`)
    .replace(/\bad-anchor(?=[-_]|\b)/g, adAnchorPrefix)
    .replace(/\bad-slot(?=[-_]|\b)/g, adSlotPrefix)
}

function transformHtml(html, cssPathMap) {
  // 1. Rewrite inline <style> blocks
  let out = html.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (_, open, css, close) => {
    return `${open}${transformCss(css)}${close}`
  })

  // 2. Rewrite inline <script> blocks (excluding JSON-LD)
  out = out.replace(/(<script\b([^>]*)>)([\s\S]*?)(<\/script>)/gi, (full, open, attrs, body, close) => {
    if (/type\s*=\s*["']application\/ld\+json["']/i.test(attrs)) return full
    const updatedOpen = replaceDataAttrs(open)
    const updatedBody = body ? transformScript(body) : body
    return `${updatedOpen}${updatedBody}${close}`
  })

  // 3. Rewrite HTML tags: class attributes, custom data-* attributes, Beasties marker
  out = out.replace(/<[a-z][^>]*>/gi, (tag) => {
    if (/^<(?:style|script)\b/i.test(tag)) {
      let updated = replaceDataAttrs(tag)
      updated = updated.replaceAll('src="/site-runtime.js"', `src="${runtimeRelPath}"`)
      updated = updated.replaceAll("src='/site-runtime.js'", `src='${runtimeRelPath}'`)
      return updated
    }
    let updated = tag.replace(/\s+data-beasties-container(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?/gi, '')
    updated = replaceDataAttrs(updated)
    updated = updated.replace(/\bclass="([^"]*)"/gi, (_, cls) => `class="${transformClassValue(cls)}"`)
    updated = updated.replace(/\bclass='([^']*)'/gi, (_, cls) => `class='${transformClassValue(cls)}'`)
    for (const [oldHref, newHref] of cssPathMap.entries()) {
      if (updated.includes(oldHref)) {
        updated = updated.replaceAll(oldHref, newHref)
      }
    }
    return updated
  })

  return out
}

async function findFiles(directory, predicate) {
  const entries = await readdir(directory, { withFileTypes: true }).catch(() => [])
  const nested = await Promise.all(
    entries.map((entry) => {
      const target = path.join(directory, entry.name)
      if (entry.isDirectory()) return findFiles(target, predicate)
      return predicate(target) ? [target] : []
    }),
  )
  return nested.flat()
}

// Step 1: Transform & re-hash external CSS files
const cssDir = path.join(outDir, '_next', 'static', 'css')
const cssFiles = await findFiles(cssDir, (f) => f.endsWith('.css'))
const cssPathMap = new Map()

for (const cssFile of cssFiles) {
  const original = await readFile(cssFile, 'utf8')
  const transformed = transformCss(original)
  const newHash = crypto.createHash('sha256').update(transformed, 'utf8').digest('hex').slice(0, 16)
  const newFilename = `${newHash}.css`
  const newPath = path.join(path.dirname(cssFile), newFilename)
  const oldRel = '/' + path.relative(outDir, cssFile).replaceAll('\\', '/')
  const newRel = '/' + path.relative(outDir, newPath).replaceAll('\\', '/')
  await writeFile(newPath, transformed, 'utf8')
  if (newPath !== cssFile) {
    await rm(cssFile, { force: true })
  }
  cssPathMap.set(oldRel, newRel)
}

// Step 2: Transform & relocate /site-runtime.js
const oldRuntimePath = path.join(outDir, 'site-runtime.js')
const newRuntimePath = path.join(outDir, ...runtimeRelPath.split('/').filter(Boolean))
try {
  const runtimeCode = await readFile(oldRuntimePath, 'utf8')
  const transformedRuntime = transformScript(runtimeCode)
  await mkdir(path.dirname(newRuntimePath), { recursive: true })
  await writeFile(newRuntimePath, transformedRuntime, 'utf8')
  await rm(oldRuntimePath, { force: true })
} catch (error) {
  if (error?.code !== 'ENOENT') throw error
}

// Step 3: Transform all exported HTML files
const htmlFiles = await findFiles(outDir, (f) => f.endsWith('.html'))
for (const htmlFile of htmlFiles) {
  const original = await readFile(htmlFile, 'utf8')
  const transformed = transformHtml(original, cssPathMap)
  await writeFile(htmlFile, transformed, 'utf8')
}

// Step 4: Self-verify home HTML and runtime JS
const homeHtml = await readFile(path.join(outDir, 'index.html'), 'utf8')
if (/\bclass="[^"]*\bv3-/i.test(homeHtml)) {
  throw new Error('Fingerprint diversification check failed: leftover v3- class in out/index.html')
}
if (homeHtml.includes('/site-runtime.js')) {
  throw new Error('Fingerprint diversification check failed: leftover /site-runtime.js reference in out/index.html')
}
if (!homeHtml.includes(runtimeRelPath)) {
  throw new Error(`Fingerprint diversification check failed: missing ${runtimeRelPath} in out/index.html`)
}

console.log(
  `Diversified build fingerprint (prefix="${prefix}", runtime="${runtimeRelPath}", ${cssPathMap.size} CSS file(s) re-hashed, ${htmlFiles.length} HTML file(s) updated).`,
)
