'use client'
import { Children, useEffect, useLayoutEffect, useState } from 'react'
import styles from './picks.module.css'

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function shuffle(list: number[]) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

type Props = {
  children: React.ReactNode
  className: string
  limit?: number
  pinned?: number // 先頭から何件が「優先」か。優先の商品は先に出す
}

// 開くたびに並びを変える。並べ替えが終わるまで一覧を隠して、入れ替わりが見えないようにする
export default function Shuffled({ children, className, limit, pinned = 0 }: Props) {
  const items = Children.toArray(children)
  const [order, setOrder] = useState<number[] | null>(null)

  useBrowserLayoutEffect(() => {
    const all = items.map((_, i) => i)
    setOrder([...shuffle(all.slice(0, pinned)), ...shuffle(all.slice(pinned))])
  }, [items.length, pinned])

  const list = order?.length === items.length ? order.map(i => items[i]) : items

  return (
    <div className={`${className} ${order ? '' : styles.waiting}`}>
      {list.slice(0, limit)}
    </div>
  )
}
