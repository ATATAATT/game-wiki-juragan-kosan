import { readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const outputDir = path.resolve('out')

async function findHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = await Promise.all(entries.map((entry) => {
    const target = path.join(directory, entry.name)
    return entry.isDirectory() ? findHtmlFiles(target) : target.endsWith('.html') ? [target] : []
  }))
  return files.flat()
}

function removeNextRuntime(html) {
  return html
    .replace(/<link\b[^>]*>/gi, (tag) => {
      const loadsNextScript = /\b(?:href|imagesrcset)=["'][^"']*\/_next\/static\/chunks\//i.test(tag)
      return loadsNextScript ? '' : tag
    })
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (tag) => {
      const loadsNextScript = /\bsrc=["'][^"']*\/_next\/static\/chunks\//i.test(tag)
      const containsFlightPayload = /self\.__next_f/.test(tag)
      return loadsNextScript || containsFlightPayload ? '' : tag
    })
}

const files = await findHtmlFiles(outputDir)

for (const file of files) {
  const html = await readFile(file, 'utf8')
  await writeFile(file, removeNextRuntime(html))
}

console.log(`Removed the Next.js client runtime from ${files.length} static HTML files.`)
