import type { MetadataRoute } from 'next'
import { SITE_URL, TEMPLATE_MODE } from '@/lib/site'
export const dynamic='force-static'
export default function robots():MetadataRoute.Robots{return TEMPLATE_MODE?{rules:{userAgent:'*',disallow:'/'} }:{rules:{userAgent:'*',allow:'/'},sitemap:SITE_URL+'/sitemap.xml'}}
