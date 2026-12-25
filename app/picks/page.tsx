import type { Metadata } from 'next'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import Shuffled from './Shuffled'
import styles from './picks.module.css'
import { getAllProducts, getGenres } from '@/lib/affiliate-products'

export const metadata: Metadata = {
  title: { absolute: 'NOBI PICKS | note で紹介した道具とマンガ' },
  description: 'note の記事で紹介した道具とマンガを、ジャンル別にまとめました。',
  alternates: { canonical: '/picks' },
}

export default function PicksPage() {
  // 上の枠はメモか「優先」のある商品から7件。開くたびに選び直す
  const featured = getAllProducts().filter(p => p.featured || p.comment)
  const genres = getGenres().filter(g => g.category !== 'uncategorized')

  return (
    <>
      {featured.length > 0 && (
        <section>
          <h2>
            使ってみて、よかったもの<small>ひとことメモつき</small>
          </h2>
          <Shuffled className={`${styles.grid} ${styles.bento}`} limit={7} pinned={featured.filter(p => p.featured).length}>
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </Shuffled>
        </section>
      )}

      {genres.map(g => (
        <section key={g.slug}>
          <h2>
            {g.label}
            <Link className={styles.more} href={`/picks/${g.slug}`}>{g.products.length}件すべて →</Link>
          </h2>
          <Shuffled className={styles.grid} limit={4}>
            {g.products.map(p => <ProductCard key={p.id} product={p} />)}
          </Shuffled>
        </section>
      ))}
    </>
  )
}
