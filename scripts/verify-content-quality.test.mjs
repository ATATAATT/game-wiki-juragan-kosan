import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, unlink, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { auditContentOutput, auditPage, countWords, extractEditorialCopy } from './lib/content-quality.mjs'

const words = count => 'practice '.repeat(count).trim()
const guideBodyWithMentions = (totalWords = 800, phrase = 'beginner topic', mentions = 4) => {
  const sentences = []
  const chunk = Math.max(20, Math.floor(totalWords / Math.max(mentions, 1)) - phrase.split(/\s+/).length)
  for (let i = 0; i < mentions; i++) {
    sentences.push(`This ${phrase} section explains ${words(chunk)}.`)
  }
  return sentences.join(' ')
}
function article(
  body,
  {
    keyword = 'beginner topic',
    title = `${keyword}: Complete Guide`,
    description = `Complete ${keyword} reference covering setup, priorities, and practical steps.`,
    h1 = `${keyword}: Complete Guide`,
    role = 'guide',
    kind = 'guide',
    marker = '',
    headings = [`Overview of ${keyword}`, 'Step-by-Step Setup', 'Common Mistakes'],
    tables = 2,
  } = {},
) {
  const h2Markup = headings.map((h) => `<h2>${h}</h2>`).join('')
  const tableMarkup = role === 'guide'
    ? Array.from({ length: tables }, (_, i) => `<table><thead><tr><th>Item ${i + 1}</th></tr></thead><tbody><tr><td>Value</td></tr></tbody></table>`).join('')
    : ''
  return `<html lang="en"><head><title>${title}</title><meta name="description" content="${description}"></head><body><nav>${words(100)}</nav><article data-seo-root="article" data-core-keyword="${keyword}" data-editorial-role="${role}" data-page-kind="${kind}"><h1>${h1}</h1>${marker}${h2Markup}<p data-editorial-copy="">${body}</p>${tableMarkup}<nav>${words(100)}</nav></article></body></html>`
}
const options = { route: '/guides/demo-game-beginner-topic/', locale: 'en', indexable: true, templateMode: false }

test('799 substantive words fail even with abundant headings, navigation and schema', () => {
  const html = article(`This beginner topic starts here. ${words(790)} This beginner topic ends.`, { headings: ['beginner topic basics'] })
    .replace('</article>', `<h2>${words(100)}</h2><div class="source-note">${words(100)}</div><script type="application/ld+json">{"text":"<p data-editorial-copy=''>${words(100)}</p>"}</script></article>`)
  const report = auditPage(html, options)
  assert.equal(report.bodyWords, 799)
  assert.ok(report.failures.some(message => /minimum is 800/.test(message)))
})

test('deep guides require at least 2 natural primary-keyword mentions and accept grammatical reordering', () => {
  const missing = auditPage(article(words(800)), options)
  assert.equal(missing.bodyWords, 800)
  assert.equal(missing.effectiveOccurrences, 0)
  assert.ok(missing.failures.some(message => /natural body mention/.test(message)))

  const reorderedBody = [
    `Learning how to play Demo Game starts with tracking core turn order and resource limits. ${words(260)}.`,
    `Every player learning how to play Demo Game should save defensive tools for tough waves. ${words(260)}.`,
    `When playing Demo Game on higher tiers, combine shield items with steady regen upgrades. ${words(260)}.`,
  ].join(' ')
  const reordered = auditPage(
    article(reorderedBody, { keyword: 'demo game how to play', headings: ['How to Play Demo Game', 'Core Turn Loop', 'Winning Early Rounds'] }),
    { ...options, route: '/guides/demo-game-how-to-play/' },
  )
  assert.equal(reordered.occurrences, 0)
  assert.equal(reordered.naturalOccurrences, 3)
  assert.equal(reordered.effectiveOccurrences, 3)
  assert.deepEqual(reordered.failures, [])
  assert.deepEqual(reordered.warnings, [])
})

test('healthy natural keyword coverage passes cleanly with zero warnings', () => {
  const report = auditPage(article(guideBodyWithMentions(900, 'beginner topic', 5)), options)
  assert.ok(report.bodyWords >= 800)
  assert.equal(report.tableCount, 2)
  assert.equal(report.effectiveOccurrences, 5)
  assert.deepEqual(report.failures, [])
  assert.deepEqual(report.warnings, [])
})

test('deep guides require at least 2 HTML tables in production', () => {
  const zeroTables = auditPage(article(guideBodyWithMentions(900, 'beginner topic', 5), { tables: 0 }), options)
  assert.equal(zeroTables.tableCount, 0)
  assert.ok(zeroTables.failures.some(message => /minimum is 2/.test(message)))

  const oneTable = auditPage(article(guideBodyWithMentions(900, 'beginner topic', 5), { tables: 1 }), options)
  assert.equal(oneTable.tableCount, 1)
  assert.ok(oneTable.failures.some(message => /minimum is 2/.test(message)))
})

test('One-Page SEO alignment enforces primary keyword across Title, Description, H1, and opening 120 words', () => {
  const badTitle = auditPage(article(guideBodyWithMentions(900, 'beginner topic', 5), { title: 'Generic Handbook' }), options)
  assert.ok(badTitle.failures.some(message => /<title>.*One-Page SEO/.test(message)))

  const badDesc = auditPage(article(guideBodyWithMentions(900, 'beginner topic', 5), { description: 'Generic summary without target query.' }), options)
  assert.ok(badDesc.failures.some(message => /meta description.*One-Page SEO/.test(message)))

  const badH1 = auditPage(article(guideBodyWithMentions(900, 'beginner topic', 5), { h1: 'Welcome to the Game' }), options)
  assert.ok(badH1.failures.some(message => /<h1>.*One-Page SEO/.test(message)))

  const buriedOpening = auditPage(
    article(`${words(200)}. This beginner topic starts late. ${words(300)}. Another beginner topic tip. ${words(300)}.`),
    options,
  )
  assert.ok(buriedOpening.failures.some(message => /opening ~120 words/.test(message)))
})

test('high density requests editorial review without becoming a numeric release failure', () => {
  const report = auditPage(article('beginner topic '.repeat(400)), options)
  assert.equal(report.bodyWords, 800)
  assert.ok(report.warnings.some(message => />3\.5%/.test(message)))
  assert.deepEqual(report.failures, [])
})

test('short supporting and policy pages do not inherit the guide minimum', () => {
  for (const role of ['supporting', 'policy']) {
    const report = auditPage(article('A useful short explanation.', { role, kind: role === 'policy' ? 'policy' : 'evidence' }), options)
    assert.equal(report.minimumGuideWords, null)
    assert.deepEqual(report.failures, [])
  }
  for (const root of ['home', 'hub']) {
    assert.deepEqual(auditPage(`<section data-seo-root="${root}" data-core-keyword="site ${root}"><h1>Choose your next task</h1><p>Useful navigation.</p></section>`, options).failures, [])
  }
})

test('production requires role, intent and real body markers; guide kinds cannot evade the gate', () => {
  assert.ok(auditPage(article(guideBodyWithMentions(800), { role: '' }), options).failures.some(message => /editorial role/.test(message)))
  assert.ok(auditPage(article(guideBodyWithMentions(800), { keyword: '' }), options).failures.some(message => /primary keyword/.test(message)))
  assert.ok(auditPage(article(guideBodyWithMentions(800)).replace('data-editorial-copy=""', ''), options).failures.some(message => /substantive body/.test(message)))
  assert.ok(auditPage(article(guideBodyWithMentions(800), { role: 'supporting', kind: 'comparison' }), options).failures.some(message => /cannot relabel/.test(message)))
  assert.ok(auditPage(article(guideBodyWithMentions(400), { role: 'quick-guide', kind: 'guide' }), options).failures.some(message => /cannot relabel/.test(message)))
})

test('quick-guide requires at least 350 substantive words, 1 natural mention, and a structured actionable block', () => {
  const quickWithTable = article(`All active game codes are listed below. ${words(345)}`, { keyword: 'game codes', role: 'quick-guide', kind: 'quick-guide' })
    .replace('</article>', '<table><tbody data-editorial-copy=""><tr><td>BONUS</td><td>100 Coins</td></tr></tbody></table></article>')
  const passing = auditPage(quickWithTable, options)
  assert.equal(passing.minimumGuideWords, 350)
  assert.deepEqual(passing.failures, [])

  const noKeywordMention = article(words(350), { keyword: 'game codes', role: 'quick-guide', kind: 'quick-guide' })
    .replace('</article>', '<table><tbody data-editorial-copy=""><tr><td>BONUS</td><td>100 Coins</td></tr></tbody></table></article>')
  assert.ok(auditPage(noKeywordMention, options).failures.some(message => /0 natural body mentions/.test(message)))

  const tooShort = article(`Active game codes list. ${words(340)}`, { keyword: 'game codes', role: 'quick-guide', kind: 'quick-guide' })
    .replace('</article>', '<table><tbody data-editorial-copy=""><tr><td>A</td><td>B</td></tr></tbody></table></article>')
  assert.ok(auditPage(tooShort, options).failures.some(message => /minimum is 350/.test(message)))

  const proseOnly = article(`Active game codes list. ${words(400)}`, { keyword: 'game codes', role: 'quick-guide', kind: 'quick-guide' })
  assert.ok(auditPage(proseOnly, options).failures.some(message => /structured actionable block/.test(message)))
})

test('only marked explanatory values and visible FAQ count, excluding code and hidden padding', () => {
  const text = extractEditorialCopy('<h2>Excluded title</h2><table><thead><tr><th>Excluded column</th></tr></thead><tbody data-editorial-copy=""><tr><td>left right</td><td>high low</td></tr></tbody></table><details><summary data-editorial-copy="">What next?<span>+</span></summary><p data-editorial-copy="">Go back.</p></details><p data-editorial-copy="" hidden>hidden filler</p><p data-editorial-copy=""><code>excluded code</code></p>')
  assert.equal(countWords(text, 'en'), 8)
  assert.ok(!text.includes('hidden') && !text.includes('Excluded') && !text.includes('code'))
})

test('native-language word counts support Japanese, Russian and Korean', () => {
  assert.ok(countWords('移動と回避を練習する。', 'ja') > 1)
  assert.equal(countWords('練習。'.repeat(800), 'ja'), 800)
  assert.equal(countWords('Откройте меню и проверьте управление.', 'ru'), 5)
  assert.equal(countWords('이동 연습을 시작하세요', 'ko'), 3)
})

test('protected placeholders stay buildable but lose-marker checks remain active', () => {
  const protectedOptions = { ...options, templateMode: true }
  const report = auditPage(article('Short neutral copy.', { marker: 'TEMPLATE_CONTENT: protected guide' }), protectedOptions)
  assert.deepEqual(report.failures, [])
  assert.equal(report.minimumGuideWords, null)
  assert.ok(auditPage(article('Short neutral copy.'), protectedOptions).failures.some(message => /protected template marker/.test(message)))
})

test('site audit follows two-level silo routes and every enabled locale, catches duplicate intent and missing exports', async t => {
  const tempParent = path.resolve(os.tmpdir())
  const root = await mkdtemp(path.join(tempParent, 'game-wiki-content-'))
  t.after(async () => {
    const resolved = path.resolve(root)
    assert.equal(path.dirname(resolved), tempParent)
    assert.ok(path.basename(resolved).startsWith('game-wiki-content-'))
    await rm(resolved, { recursive: true, force: true })
  })
  await writeFile(path.join(root, 'project.config.json'), JSON.stringify({ templateMode: false, translatedLocales: ['ja'] }))
  await writeFile(path.join(root, 'site.routes.json'), JSON.stringify({ indexable: ['/guides/demo-game-guide-topic/', '/gameplay/demo-game-combat-topic/'], noindex: ['/privacy/'] }))
  const distinctBody = (seedWord, kw, count = 820) => {
    const out = []
    for (let i = 0; i < 4; i++) {
      const filler = Array.from({ length: Math.floor(count / 4) - 4 }, (_, j) => `${seedWord}${i}x${j}`).join(' ')
      out.push(`This ${kw} guide covers ${filler}.`)
    }
    return out.join(' ')
  }
  for (const locale of ['en', 'ja']) {
    for (const [route, slugKey] of [['/guides/demo-game-guide-topic/', 'guide'], ['/gameplay/demo-game-combat-topic/', 'combat'], ['/privacy/', 'privacy']]) {
      const parts = route.split('/').filter(Boolean)
      const dir = path.join(root, 'out', ...(locale === 'en' ? [] : [locale]), ...parts)
      await mkdir(dir, { recursive: true })
      const kw = locale === 'ja' ? (slugKey === 'guide' ? '攻略 練習' : slugKey === 'combat' ? '戦闘 練習' : 'privacy') : (slugKey + ' topic')
      const body = slugKey === 'privacy'
        ? 'Useful policy.'
        : locale === 'ja'
          ? (slugKey === 'guide' ? '攻略と練習を進める手順。' : '戦闘と練習を極める戦術。').repeat(180)
          : distinctBody(slugKey, kw, 820)
      await writeFile(path.join(dir, 'index.html'), article(body, { keyword: kw, role: slugKey === 'privacy' ? 'policy' : 'guide', kind: slugKey === 'privacy' ? 'policy' : 'guide' }))
    }
  }
  const passing = await auditContentOutput(root)
  assert.equal(passing.reports.length, 6)
  assert.deepEqual(passing.failures, [])
  // Sibling overlap check: copying >25% identical 5-grams across sibling guides must fail
  const dupCombatPath = path.join(root, 'out', 'gameplay', 'demo-game-combat-topic', 'index.html')
  const guideBodyDup = distinctBody('guide', 'combat topic', 820)
  await writeFile(dupCombatPath, article(guideBodyDup, { keyword: 'combat topic' }))
  assert.ok((await auditContentOutput(root)).failures.some(message => /share .* identical body phrases/.test(message)))
  await writeFile(dupCombatPath, article(distinctBody('combat', 'combat topic', 820), { keyword: 'combat topic' }))
  const japanese = path.join(root, 'out', 'ja', 'gameplay', 'demo-game-combat-topic', 'index.html')
  await writeFile(japanese, article('戦闘と練習。'.repeat(100), { keyword: '戦闘 練習' }))
  assert.ok((await auditContentOutput(root)).failures.some(message => message.includes('/ja/gameplay/demo-game-combat-topic/') && message.includes('minimum is 800')))
  await writeFile(japanese, article('戦闘と練習を極める戦術。'.repeat(180), { keyword: '戦闘 練習' }))
  const english = path.join(root, 'out', 'gameplay', 'demo-game-combat-topic', 'index.html')
  await writeFile(english, (await readFile(english, 'utf8')).replace('data-core-keyword="combat topic"', 'data-core-keyword=" GUIDE   TOPIC "'))
  assert.ok((await auditContentOutput(root)).failures.some(message => /duplicates the primary keyword/.test(message)))
  await unlink(path.join(root, 'out', 'ja', 'guides', 'demo-game-guide-topic', 'index.html'))
  assert.ok((await auditContentOutput(root)).failures.some(message => message.includes('/ja/guides/demo-game-guide-topic/') && /no exported HTML/.test(message)))
})
