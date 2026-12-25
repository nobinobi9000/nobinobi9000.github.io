'use client'
import { usePathname } from 'next/navigation'

// /picks は独立ページなので、広告のスクリプトを読み込まない
export default function AdSense() {
  const pathname = usePathname()
  if (pathname === '/picks' || pathname.startsWith('/picks/')) return null
  return (
    <script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3281505059279597"
      crossOrigin="anonymous"
    />
  )
}
