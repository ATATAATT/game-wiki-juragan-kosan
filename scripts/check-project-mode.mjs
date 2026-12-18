import { readFile } from 'node:fs/promises'
const config=JSON.parse(await readFile('project.config.json','utf8'))
await import(config.templateMode?'./check-template.mjs':'./check-launch-readiness.mjs')
