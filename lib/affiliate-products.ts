import productsData from './affiliate-products.json'

// データは管理ツール(assoc-tool)から scripts/sync-picks.mjs で反映する。
// カテゴリを増やすときは、そのスクリプトの対応表も更新すること。
export type ProductCategory =
  | 'gadget' | 'manga' | 'home' | 'diy' | 'nas' | 'pc' | 'game' | 'food' | 'license' | 'uncategorized'

// assoc-tool側のプラットフォーム区分（Amazon/ANBERNIC/楽天）と対応。
// 省略時は既存データ互換のため'amazon'扱いにする。
export type ProductPlatform = 'amazon' | 'anbernic' | 'rakuten'

export type Product = {
  id: string
  category: ProductCategory
  tags: string[]
  name: string
  comment: string
  articleUrl?: string
  platform?: ProductPlatform
  amazonUrl?: string    // platform='amazon'（省略時含む）のとき使用
  purchaseUrl?: string  // platform!=='amazon'のとき使用する汎用リンク
  imageUrl?: string
  addedAt: string
  featured?: boolean    // 管理ツールの「優先」
}

export function getPurchaseUrl(product: Product): string {
  if (product.platform && product.platform !== 'amazon') {
    return product.purchaseUrl || ''
  }
  return product.amazonUrl || ''
}

const PURCHASE_LABELS: Record<ProductPlatform, string> = {
  amazon: 'Amazonで価格を見る',
  anbernic: 'ANBERNICで見る',
  rakuten: '楽天で見る',
}

export function getPurchaseLabel(product: Product): string {
  return PURCHASE_LABELS[product.platform ?? 'amazon']
}

export const CATEGORY_ORDER: ProductCategory[] = [
  'gadget', 'manga', 'home', 'diy', 'nas', 'pc', 'game', 'food', 'license', 'uncategorized',
]

// slug は /picks/<slug> のURLになる
export const CATEGORY_META: Record<ProductCategory, { label: string; slug: string }> = {
  gadget:        { label: 'ガジェット',     slug: 'gadget' },
  manga:         { label: 'マンガ',         slug: 'manga' },
  home:          { label: 'ホーム',         slug: 'home' },
  diy:           { label: 'DIY',            slug: 'diy' },
  nas:           { label: 'NAS',            slug: 'nas' },
  pc:            { label: 'PC・タブレット', slug: 'pc' },
  game:          { label: 'ゲーム',         slug: 'game' },
  food:          { label: '食品・飲料',     slug: 'food' },
  license:       { label: 'ソフト',         slug: 'license' },
  uncategorized: { label: 'その他',         slug: 'other' },
}

// 並び順: 優先 → メモあり → 新しい順
export function getAllProducts(): Product[] {
  return [...(productsData as Product[])].sort(
    (a, b) =>
      Number(!!b.featured) - Number(!!a.featured) ||
      Number(!!b.comment) - Number(!!a.comment) ||
      b.addedAt.localeCompare(a.addedAt)
  )
}

export type Genre = { category: ProductCategory; label: string; slug: string; products: Product[] }

// 商品が1件以上あるジャンルだけを返す
export function getGenres(): Genre[] {
  const all = getAllProducts()
  return CATEGORY_ORDER.map(category => ({
    category,
    ...CATEGORY_META[category],
    products: all.filter(p => p.category === category),
  })).filter(g => g.products.length > 0)
}
