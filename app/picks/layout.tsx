import Link from 'next/link'
import PicksTabs from './PicksTabs'
import styles from './picks.module.css'
import { getGenres } from '@/lib/affiliate-products'

// /picks は nobi-labo の共通デザインから独立したページ。
// 見出しとタブをここに置くことで、ジャンルを切り替えても残る。
export default function PicksLayout({ children }: { children: React.ReactNode }) {
  const tabs = getGenres().map(g => ({ slug: g.slug, label: g.label, count: g.products.length }))

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.brand}>NOBI PICKS</span>
        <h1>note で紹介した道具とマンガ</h1>
        <p className={styles.pr}>本ページは広告（PR）を含みます</p>
        <p>ジャンルを選ぶと、その場で一覧が切り替わります。</p>
      </header>

      <PicksTabs tabs={tabs} />

      <main className={styles.wrap}>{children}</main>

      <footer className={styles.footer}>
        <p>本ページはAmazonアソシエイト・プログラムの参加者として、適格販売により収入を得ています。</p>
        <p>
          <Link href="/privacy">プライバシーポリシー</Link>
          <a href="https://note.com/nobi9000nobi" target="_blank" rel="noopener noreferrer">note の記事を読む</a>
        </p>
      </footer>
    </div>
  )
}
