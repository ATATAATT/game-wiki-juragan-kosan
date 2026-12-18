import { access,readdir,readFile } from 'node:fs/promises'
import path from 'node:path'

const config=JSON.parse(await readFile('project.config.json','utf8'))
const routes=JSON.parse(await readFile('site.routes.json','utf8'))
const root=path.resolve('out')
const entries=await readdir(root,{recursive:true,withFileTypes:true})
const files=entries.filter(entry=>entry.isFile()&&entry.name==='index.html').map(entry=>path.join(entry.parentPath,entry.name)).filter(file=>!/[\\/](404|_not-found)[\\/]/.test(file))
const failures=[];let links=0,images=0,schemas=0
const localized=config.templateMode?['ja','ru','ko']:(config.translatedLocales||[])

function baseRoute(route){
  const locale=localized.find(code=>route===('/'+code+'/')||route.startsWith('/'+code+'/'))
  if(!locale)return route
  const stripped=route.slice(locale.length+1)
  return !stripped||stripped==='/'?'/':stripped
}

const GENERIC_ALT_RE=/^(?:image|img|photo|picture|pic|screenshot|screen|banner|hero|thumbnail|thumb|cover|artwork|placeholder|untitled|graphic|icon|logo)(?:\s*[-_#]?\d+)?$/i
const FILENAME_ALT_RE=/\.(?:webp|avif|png|jpe?g|gif|bmp|tiff?|svg)$/i
const CJK_RE=/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/

function decodeHtmlAttr(value){
  return value
    .replaceAll('&quot;','"')
    .replaceAll('&#39;',"'")
    .replaceAll('&#x27;',"'")
    .replaceAll('&lt;','<')
    .replaceAll('&gt;','>')
    .replaceAll('&amp;','&')
}

function readAltAttr(attrs){
  const doubleQuoted=attrs.match(/\balt="([^"]*)"/i)
  if(doubleQuoted)return decodeHtmlAttr(doubleQuoted[1]).replace(/\s+/g,' ').trim()
  const singleQuoted=attrs.match(/\balt='([^']*)'/i)
  if(singleQuoted)return decodeHtmlAttr(singleQuoted[1]).replace(/\s+/g,' ').trim()
  return ''
}

for(const file of files){
  const html=await readFile(file,'utf8');const rel=path.relative(root,path.dirname(file)).replaceAll('\\','/');const route=rel?'/'+rel+'/':'/';const routeBase=baseRoute(route)
  for(const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)){const href=match[1];if(!href.startsWith('/')||href.startsWith('//'))continue;links++;const pathname=href.split('#')[0].split('?')[0];if(!pathname)continue;const parts=pathname.split('/').filter(Boolean);const target=pathname==='/'?path.join(root,'index.html'):path.extname(pathname)?path.join(root,...parts):path.join(root,...parts,'index.html');try{await access(target)}catch{failures.push(route+' links to missing '+pathname)}}
  for(const match of html.matchAll(/<img\b([^>]*)>/gi)){images++;const attrs=match[1];if(!/\balt(?:\s|=|$)/i.test(attrs))failures.push(route+' image lacks alt');if(!/\bwidth="\d+"/i.test(attrs)||!/\bheight="\d+"/i.test(attrs))failures.push(route+' image lacks dimensions')}
  const mainHtml=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||''
  for(const match of mainHtml.matchAll(/<img\b([^>]*)>/gi)){
    const attrs=match[1]
    if(/\baria-hidden="true"/i.test(attrs)||/\brole="(?:presentation|none)"/i.test(attrs))continue
    const src=attrs.match(/\bsrc="([^"]+)"/i)?.[1]||'(unknown)'
    const altText=readAltAttr(attrs)
    if(!altText){failures.push(route+' content image '+src+' has empty alt');continue}
    if(!config.templateMode){
      if(/\bTEMPLATE_CONTENT\b/i.test(altText))failures.push(route+' content image '+src+' alt still contains TEMPLATE_CONTENT')
      if(FILENAME_ALT_RE.test(altText)||/^(?:\/|https?:)/i.test(altText))failures.push(route+' content image '+src+' alt looks like a filename or path: '+altText)
      if(GENERIC_ALT_RE.test(altText))failures.push(route+' content image '+src+' alt is too generic: '+altText)
      const minLen=CJK_RE.test(altText)?4:8
      if(altText.length<minLen)failures.push(route+' content image '+src+' alt is too short: '+altText)
      if(altText.length>220)failures.push(route+' content image '+src+' alt is too long ('+altText.length+' chars)')
    }
  }
  for(const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)){schemas++;try{JSON.parse(match[1].replaceAll('&quot;','"').replaceAll('&amp;','&'))}catch{failures.push(route+' has invalid JSON-LD')}}
  if(/<meta[^>]+name="keywords"/i.test(html))failures.push(route+' has meta keywords')
  if(/<(?:img|source)[^>]+(?:src|srcset)="https?:/i.test(html))failures.push(route+' uses a remote image')
  if(/<iframe\b/i.test(html))failures.push(route+' contains an eager iframe')
  if(!config.templateMode){
    for(const match of html.matchAll(/<(?:img|source)[^>]+(?:src|srcset)="([^"]+)"/gi)){
      const asset=match[1].split(' ')[0].split('?')[0]
      if(/\.(?:png|jpe?g|gif|bmp|tiff?)$/i.test(asset))failures.push(route+' references an unapproved production raster '+asset)
    }
  }
  const shouldNoindex=config.templateMode||routes.noindex.includes(routeBase)
  const hasNoindex=/<meta[^>]+name="robots"[^>]+noindex/i.test(html)
  if(shouldNoindex&&!hasNoindex)failures.push(route+' must be noindex')
  if(!shouldNoindex&&hasNoindex)failures.push(route+' must be indexable')
  if(config.templateMode&&/data-ad-slot=|bauval\.org|googletagmanager/i.test(html))failures.push(route+' loads a disabled third-party feature')
  if(!config.templateMode&&!config.gaMeasurementId&&/googletagmanager|google-analytics|gtag\(/i.test(html))failures.push(route+' loads analytics without a configured measurement ID')
}

console.log('Static '+(config.templateMode?'template':'production')+' audit: '+files.length+' pages, '+links+' internal links, '+images+' images, '+schemas+' JSON-LD blocks.')
if(failures.length)throw new Error(failures.join('\n'))
