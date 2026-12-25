// 管理ツール(assoc-tool)の商品を lib/affiliate-products.json に反映する。
//
//   node scripts/sync-picks.mjs            差分を表示するだけ(ファイルは変えない)
//   node scripts/sync-picks.mjs --apply    差分を表示して書き込む
//   --from <file>   管理ツールの代わりに保存済みの JSON を読む
//   --no-articles   記事リンクを調べ直さず、今の内容を引き継ぐ
//   --print         変換結果の JSON を標準出力に出す
//
// 管理ツールは読み取るだけで、書き換えない。
// 記事リンクは、管理ツールの「記事URL」があればそれを使い、なければ note から選ぶ。
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { findArticles } from './note-articles.mjs'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUTPUT_PATH = path.join(ROOT, 'lib', 'affiliate-products.json')
const TOOL_URL = 'http://192.168.50.116/assoc-tool/data.php?action=load'
const AMAZON_TAG_ID = 'nobinobi90009-22'

// 管理ツールのカテゴリ名 → lib/affiliate-products.ts のカテゴリキー
const CATEGORY_BY_NAME = {
  'ガジェット': 'gadget',
  'マンガ': 'manga',
  'ホーム': 'home',
  'DIY': 'diy',
  'NAS': 'nas',
  'PC・タブレット': 'pc',
  'ゲーム': 'game',
  '食品': 'food',
  'ライセンス': 'license',
}

const args = process.argv.slice(2)
const apply = args.includes('--apply')
const print = args.includes('--print')
const fromIndex = args.indexOf('--from')
const from = fromIndex >= 0 ? args[fromIndex + 1] : null

function fail(message) {
  console.error(message)
  process.exit(1)
}

async function load() {
  if (fromIndex >= 0) {
    if (!from) fail('--from にはファイル名が必要です')
    return JSON.parse(fs.readFileSync(from, 'utf-8'))
  }
  const res = await fetch(TOOL_URL, { signal: AbortSignal.timeout(15000) })
  if (!res.ok) fail(`管理ツールに接続できません (HTTP ${res.status})`)
  return res.json()
}

function isHttpUrl(value) {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol)
  } catch {
    return false
  }
}

function convert(data) {
  if (!Array.isArray(data?.links) || !Array.isArray(data?.pages) || !Array.isArray(data?.tags)) {
    fail('管理ツールのデータの形が想定と違います')
  }
  const pageName = Object.fromEntries(data.pages.map(p => [p.id, p.name]))
  const tagName = Object.fromEntries(data.tags.map(t => [t.id, t.name]))
  const products = []
  const skipped = []
  const seen = new Set()
  const unknownCategories = new Set()

  for (const link of data.links) {
    const platform = link.platform || 'amazon'
    if (platform === 'amazon' && link.amazonTagId !== AMAZON_TAG_ID) continue
    const url = (link.url || '').trim()
    if (!isHttpUrl(url)) {
      skipped.push(`${link.name} (URL が不正)`)
      continue
    }
    if (seen.has(url)) {
      skipped.push(`${link.name} (URL が重複)`)
      continue
    }
    seen.add(url)

    const name = pageName[link.categoryId]
    if (name && !CATEGORY_BY_NAME[name]) unknownCategories.add(name)

    products.push({
      id: link.id,
      category: CATEGORY_BY_NAME[name] || 'uncategorized',
      tags: (link.tags || []).map(id => tagName[id]).filter(Boolean),
      name: link.name || '',
      comment: (link.memo || '').trim(),
      articleUrl: link.articleUrl || '',
      imageUrl: link.image || '',
      addedAt: (link.createdAt || '').slice(0, 10),
      ...(link.priority ? { featured: true } : {}),
      ...(platform === 'amazon' ? { amazonUrl: url } : { platform, purchaseUrl: url }),
    })
  }
  return { products, skipped, unknownCategories }
}

function showDiff(before, after) {
  const prev = new Map(before.map(p => [p.id, p]))
  const next = new Map(after.map(p => [p.id, p]))
  // キーの順番が違うだけのものは「変更」に数えない
  const stable = p => JSON.stringify(Object.keys(p).sort().map(k => [k, p[k]]))
  const added = after.filter(p => !prev.has(p.id))
  const removed = before.filter(p => !next.has(p.id))
  const changed = after.filter(p => prev.has(p.id) && stable(prev.get(p.id)) !== stable(p))
  for (const [label, list] of [['追加', added], ['削除', removed], ['変更', changed]]) {
    console.error(`${label}: ${list.length}件`)
    for (const p of list) console.error(`  ${p.name}`)
  }
  return added.length + removed.length + changed.length
}

const { products, skipped, unknownCategories } = convert(await load())
if (products.length === 0) fail('商品が0件になるため中止します')

const current = fs.existsSync(OUTPUT_PATH) ? JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf-8')) : []

// note に接続できないときに、既存の記事リンクが消えないようにする
function keepArticles() {
  const previous = new Map(current.map(p => [p.id, p.articleUrl]))
  for (const p of products) p.articleUrl ||= previous.get(p.id) || ''
}

if (args.includes('--no-articles')) {
  keepArticles()
} else {
  console.error('note の記事を確認しています(数分かかることがあります)...')
  try {
    const { byId, waiting } = await findArticles(products.filter(p => !p.articleUrl), ROOT)
    for (const p of products) p.articleUrl ||= byId.get(p.id) || ''
    if (waiting.length) console.error(`旧タグが残るため飛ばした記事: ${waiting.length}件\n  ${waiting.join('\n  ')}`)
  } catch (error) {
    console.error(`記事を確認できませんでした(今の記事リンクを引き継ぎます): ${error.message}`)
    keepArticles()
  }
}
console.error(`記事リンクあり: ${products.filter(p => p.articleUrl).length}件`)
const count = showDiff(current, products)
if (skipped.length) console.error(`除外: ${skipped.length}件\n  ${skipped.join('\n  ')}`)
if (unknownCategories.size) console.error(`対応表にないカテゴリ(「その他」になります): ${[...unknownCategories].join(', ')}`)
console.error(`反映後の件数: ${products.length}件`)
if (print) console.log(JSON.stringify(products, null, 2))

if (!apply) {
  console.error('ファイルは変更していません。書き込むには --apply を付けてください。')
} else if (count === 0) {
  console.error('差分がないため書き込みません。')
} else {
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(products, null, 2) + '\n', 'utf-8')
  console.error('書き込みました。')
}
