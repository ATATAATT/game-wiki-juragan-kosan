import type { LocalizedLocale } from '@/lib/site'
import { WikiHome } from './WikiHome'

// Localized routes remain disabled until natural localized content is supplied.
export function LocalizedHome({locale}:{locale:LocalizedLocale}){
  return <WikiHome locale={locale}/>
}
