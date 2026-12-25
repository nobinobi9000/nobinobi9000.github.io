// 商品を紹介した note の記事のうち、一番古いものを選ぶ。
// 旧トラッキングIDのリンクが公開中の本文に残っている記事は、直るまで飛ばす。
import fs from 'node:fs'
import path from 'node:path'

const ACCOUNTS = ['nobi1', 'nobi2']
const OLD_TAGS = new Set(['nobinobi9000-22', 'suzukidaischisan-22'])
const LINK_RE = /https?:\/\/(?:amzn\.to|link\.amazon|(?:www\.)?amazon\.co\.jp)\/[^"'<>\s]+/g

const asinOf = url => (url.match(/\/(?:dp|gp\/product|ASIN)\/([A-Z0-9]{10})/) || [])[1] || null
const linksIn = html => [...new Set((html || '').match(LINK_RE) || [])].map(u => u.replace(/&amp;/g, '&'))

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length)
  let next = 0
  await Promise.all(Array.from({ length: limit }, async () => {
    while (next < items.length) {
      const i = next++
      results[i] = await fn(items[i])
    }
  }))
  return results
}

// 短縮リンクの飛び先から商品番号とタグを調べる。Amazon のページは取得しない。
const resolved = new Map()
function resolve(url) {
  if (!resolved.has(url)) {
    resolved.set(url, (async () => {
      let current = url
      try {
        for (let i = 0; i < 5 && !/(^|\.)amazon\.co\.jp$/.test(new URL(current).hostname); i++) {
          const res = await fetch(current, { redirect: 'manual', signal: AbortSignal.timeout(15000) })
          const location = res.headers.get('location')
          if (!location) return { ok: false, asin: null, tag: null }
          current = new URL(location, current).href
        }
        return { ok: true, asin: asinOf(current), tag: new URL(current).searchParams.get('tag') }
      } catch {
        return { ok: false, asin: null, tag: null }
      }
    })())
  }
  return resolved.get(url)
}

async function noteApi(pathname) {
  const res = await fetch(`https://note.com/api/${pathname}`, { signal: AbortSignal.timeout(20000) })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`note に接続できません (HTTP ${res.status})`)
  return (await res.json()).data
}

// 公開中の本文。非公開・削除された記事は null
const live = new Map()
function liveArticle(article) {
  if (!live.has(article.slug)) {
    live.set(article.slug, (async () => {
      const data = await noteApi(`v3/notes/${article.slug}`)
      if (!data) return null
      const urls = linksIn(data.body)
      const links = await mapLimit(urls, 4, resolve)
      return {
        urls,
        asins: new Set(links.map(l => l.asin).filter(Boolean)),
        // 確認できないリンクがある記事は、安全側で「直っていない」とみなす
        clean: links.every(l => l.ok && !OLD_TAGS.has(l.tag)),
      }
    })())
  }
  return live.get(article.slug)
}

// 取り込み済みのアーカイブに、それより新しい公開記事を足す
async function loadArticles(root) {
  const articles = []
  for (const name of ACCOUNTS) {
    const archive = JSON.parse(fs.readFileSync(path.join(root, 'lib', `note-archive-${name}.json`), 'utf-8'))
    articles.push(...archive)
    if (!archive.length) continue
    const user = archive[0].accountUrlname
    const latest = Math.max(...archive.map(a => Date.parse(a.publishedAt)))
    const known = new Set(archive.map(a => a.slug))
    for (let page = 1; page <= 30; page++) {
      const data = await noteApi(`v2/creators/${user}/contents?kind=note&page=${page}`)
      const contents = data?.contents || []
      const newer = contents.filter(c => !known.has(c.key) && Date.parse(c.publishAt) > latest)
      for (const c of newer) {
        const body = await noteApi(`v3/notes/${c.key}`)
        articles.push({
          slug: c.key,
          originalUrl: `https://note.com/${user}/n/${c.key}`,
          publishedAt: c.publishAt,
          html: body?.body || '',
        })
      }
      // 固定表示の記事が先頭に来ることがあるので、ページ全体が古いときに止める
      if (data?.isLastPage || !contents.some(c => Date.parse(c.publishAt) > latest)) break
    }
  }
  return articles.sort((a, b) => Date.parse(a.publishedAt) - Date.parse(b.publishedAt))
}

// 戻り値: { byId: Map<商品ID, 記事URL>, waiting: 直るまで飛ばした記事のURL }
export async function findArticles(products, root) {
  const articles = await loadArticles(root)
  const archived = await mapLimit(articles, 4, async article => {
    const urls = linksIn(article.html)
    const links = await mapLimit(urls, 3, resolve)
    return { article, urls, asins: new Set(links.map(l => l.asin).filter(Boolean)) }
  })

  const byId = new Map()
  const waiting = new Set()
  for (const product of products) {
    const url = product.amazonUrl
    if (!url) continue
    const { asin } = await resolve(url)
    const matches = entry => entry.urls.includes(url) || (asin !== null && entry.asins.has(asin))
    for (const entry of archived.filter(matches)) {
      const current = await liveArticle(entry.article)
      if (!current || !matches(current)) continue
      if (!current.clean) {
        waiting.add(entry.article.originalUrl)
        continue
      }
      byId.set(product.id, entry.article.originalUrl)
      break
    }
  }
  return { byId, waiting: [...waiting] }
}
