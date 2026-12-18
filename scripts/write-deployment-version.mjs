import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const buildId = (await readFile(resolve('.next', 'BUILD_ID'), 'utf8')).trim()

await writeFile(
  resolve('out', 'deployment-version.json'),
  `${JSON.stringify({ buildId })}\n`,
  'utf8',
)
