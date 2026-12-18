import { access, readFile } from 'node:fs/promises'
import path from 'node:path'

const config=JSON.parse(await readFile('project.config.json','utf8'))
const required=Object.values(config.assets||{}).filter((file)=>typeof file==='string' && file)
const mediaDirectory=path.join('public',...config.mediaPath.split('/').filter(Boolean))
await Promise.all(required.map(file=>access(path.join(mediaDirectory,file))))
console.log(config.templateMode?'Using committed neutral template assets. Replace them with rights-appropriate local production assets before launch.':'Verified configured production asset files.')
