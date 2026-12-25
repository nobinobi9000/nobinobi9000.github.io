import type { Metadata } from 'next'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import styles from './picks.module.css'
import { getAllProducts, getGenres } from '@/lib/affiliate-products'

export const metadata: Metadata = {
  title: { absolute: 'NOBI PICKS | note で紹介した道具とマンガ' },
  description: 'note の記事で紹介した道具とマンガを、ジャンル別にまとめました。',
  alternates: { canonical: '/picks' },
}

export default function PicksPage() {
  // メモか「優先」のある商品を最大7件（並び順は getAllProducts のとおり）
  const featured = getAllProducts().filter(p => p.featured || p.comment).slice(0, 7)
  const genres = getGenres().filter(g => g.category !== 'uncategorized')

  return (
    <>
      {featured.length > 0 && (
        <section>
          <h2>
            使ってみて、よかったもの<small>ひとことメモつき</small>
          </h2>
          <div className={`${styles.grid} ${styles.bento}`}>
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {genres.map(g => (
        <section key={g.slug}>
          <h2>
            {g.label}
            <Link className={styles.more} href={`/picks/${g.slug}`}>{g.products.length}件すべて →</Link>
          </h2>
          <div className={styles.grid}>
            {g.products.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ))}
    </>
  )
}
