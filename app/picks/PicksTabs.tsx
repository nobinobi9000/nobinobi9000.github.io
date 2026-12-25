'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import styles from './picks.module.css'

type Tab = { slug: string; label: string; count: number }

export default function PicksTabs({ tabs }: { tabs: Tab[] }) {
  const pathname = usePathname()
  const topRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const firstRender = useRef(true)

  useEffect(() => {
    // 選択中のタブを、横スクロールの中央に寄せる
    const nav = navRef.current
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]')
    if (nav && active) nav.scrollLeft = active.offsetLeft - nav.clientWidth / 2 + active.clientWidth / 2

    // 下まで読んでから切り替えたときは、一覧の先頭に戻す
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const top = topRef.current
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView()
  }, [pathname])

  const items = [
    { href: '/picks', label: 'トップ', count: null as number | null },
    ...tabs.map(t => ({ href: `/picks/${t.slug}`, label: t.label, count: t.count })),
  ]

  return (
    <>
      <div ref={topRef} />
      <nav ref={navRef} className={styles.tabs} aria-label="ジャンル">
        {items.map(item => (
          <Link key={item.href} href={item.href} scroll={false} aria-current={pathname === item.href ? 'page' : undefined}>
            {item.label}
            {item.count !== null && <span>{item.count}</span>}
          </Link>
        ))}
      </nav>
    </>
  )
}
