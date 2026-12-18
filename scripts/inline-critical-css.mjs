import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import Beasties from 'beasties'

const config = JSON.parse(await readFile('project.config.json', 'utf8'))
const outputDir = path.resolve('out')
const heroDesktop = config.assets?.heroDesktop ? config.mediaPath + config.assets.heroDesktop : ''
const heroMobile = config.assets?.heroMobile ? config.mediaPath + config.assets.heroMobile : ''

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

function injectHeroPreload(html) {
  if (!html.includes('data-seo-root="home"') || !heroDesktop || !heroMobile) return html
  if (html.includes(`href="${heroDesktop}"`) && html.includes('rel="preload"')) return html
  const preloads =
    `<link rel="preload" as="image" media="(max-width: 640px)" href="${heroMobile}" fetchpriority="high">` +
    `<link rel="preload" as="image" media="(min-width: 641px)" href="${heroDesktop}" fetchpriority="high">`
  return html.replace('</head>', preloads + '</head>')
}

const files = await findHtmlFiles(outputDir)

for (const file of files) {
  const beasties = new Beasties({
    path: outputDir,
    publicPath: '/',
    preload: 'media',
    noscriptFallback: true,
    pruneSource: false,
    reduceInlineStyles: false,
    allowRules: [/data-theme-mode/],
    fonts: false,
    logLevel: 'warn',
  })
  const html = await readFile(file, 'utf8')
  const processed = injectHeroPreload(await beasties.process(html))
  await writeFile(file, processed)
}

console.log(`Inlined critical CSS in ${files.length} exported HTML files.`)
