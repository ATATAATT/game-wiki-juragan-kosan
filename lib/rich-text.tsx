import Link from 'next/link'
import { Fragment, type ReactNode } from 'react'
import { localizedRoute, type Locale } from './site'

const TOKEN_PATTERN = /(\[[^\]\n]+\]\((?:\/[^\s)]*|https?:\/\/[^\s)]+|mailto:[^\s)]+)\)|\*\*[^*\n]+\*\*|`[^`\n]+`)/g

export function renderRichText(text: string, locale: Locale): ReactNode {
  if (!text || (!text.includes('[') && !text.includes('**') && !text.includes('`'))) {
    return text
  }
  const nodes: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null
  TOKEN_PATTERN.lastIndex = 0

  while ((match = TOKEN_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }
    const token = match[0]
    const key = `${match.index}-${token.length}`

    if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token)
      if (linkMatch) {
        const [, label, rawHref] = linkMatch
        if (rawHref.startsWith('/')) {
          nodes.push(
            <Link href={localizedRoute(locale, rawHref)} className="inline-link" key={key}>
              {label}
            </Link>,
          )
        } else if (/^https?:\/\//i.test(rawHref)) {
          nodes.push(
            <a href={rawHref} target="_blank" rel="noopener noreferrer" className="inline-link" key={key}>
              {label}
            </a>,
          )
        } else if (/^mailto:/i.test(rawHref)) {
          nodes.push(
            <a href={rawHref} className="inline-link" key={key}>
              {label}
            </a>,
          )
        } else {
          nodes.push(token)
        }
      } else {
        nodes.push(token)
      }
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>)
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>)
    } else {
      nodes.push(token)
    }
    lastIndex = match.index + token.length
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }
  return nodes.map((node, index) => <Fragment key={index}>{node}</Fragment>)
}
