import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProductCard from '@/components/ProductCard'
import Shuffled from '../Shuffled'
import styles from '../picks.module.css'
import { getGenres } from '@/lib/affiliate-products'

type Props = { params: Promise<{ category: string }> }

// 商品のないジャンルや存在しないURLは404にする
export const dynamicParams = false

export function generateStaticParams() {
  return getGenres().map(g => ({ category: g.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const genre = getGenres().find(g => g.slug === category)
  if (!genre) return {}
  return {
    title: { absolute: `${genre.label}のおすすめ | NOBI PICKS` },
    description: `note の記事で紹介した${genre.label}の一覧（${genre.products.length}件）。`,
    alternates: { canonical: `/picks/${genre.slug}` },
  }
}

export default async function PicksCategoryPage({ params }: Props) {
  const { category } = await params
  const genre = getGenres().find(g => g.slug === category)
  if (!genre) notFound()

  return (
    <section>
      <h2>
        {genre.label}<small>{genre.products.length}件</small>
      </h2>
      <Shuffled key={genre.slug} className={styles.grid}>
        {genre.products.map(p => <ProductCard key={p.id} product={p} />)}
      </Shuffled>
    </section>
  )
}
