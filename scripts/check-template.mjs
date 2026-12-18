import { readFile,readdir } from 'node:fs/promises'
import path from 'node:path'
import { readAdTags } from '../lib/ad-tags.mjs'

const config=JSON.parse(await readFile('project.config.json','utf8'))
const failures=[]
if(config.templateMode!==true)failures.push('templateMode must be true in the starter')
if(!/^https:\/\/[^/]+$/.test(config.siteUrl))failures.push('siteUrl must be an HTTPS origin without a path')
if(config.gaMeasurementId)failures.push('analytics must be empty in the starter')
if(config.translatedLocales.length)failures.push('localized routes must be opt-in')
if(config.mediaPath!=='/template-media/')failures.push('starter must use neutral media')
const roots=['app','components','lib','docs','ops','public']
const legacy=[
  ['HAPPY','PROPAGANDA'].join(' '),
  ['happy','propaganda'].join(''),
  ['Not','a','Dog'].join(' '),
  ['495','0600'].join(''),
  ['STATE','CHANNEL','ONE'].join(' '),
]
for(const root of roots){
  const entries=await readdir(root,{recursive:true,withFileTypes:true})
  for(const entry of entries){if(!entry.isFile())continue;const file=path.join(entry.parentPath,entry.name);if(/\.(png|jpe?g|webp|ico|woff2?)$/i.test(file))continue;const text=await readFile(file,'utf8');for(const token of legacy)if(text.toLowerCase().includes(token.toLowerCase()))failures.push(file+' contains previous identity '+token)}
}
if(Object.values(readAdTags()).some(Boolean))failures.push('advertising snippet files must be empty in the starter')
console.log('Protected template-mode check completed.')
if(failures.length)throw new Error('Template failures:\n- '+[...new Set(failures)].join('\n- '))
