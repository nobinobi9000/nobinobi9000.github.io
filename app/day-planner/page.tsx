import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Day Planner',
  description: 'ToDoから今日の分を時間割に自動で並べ、ドラッグで直す個人用の計画ツールの紹介です。アプリは配布していません。',
  alternates: { canonical: '/day-planner' },
}

const ACCENT = '#f97316'

export default function DayPlannerPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="max-w-[1200px] mx-auto px-6 pt-14 pb-[72px]">
        <div className="flex items-center gap-2 text-[13px] text-[#999999] mb-10">
          <Link href="/" className="hover:text-[#f97316] transition-colors">nobi-labo</Link>
          <span>›</span>
          <Link href="/apps" className="hover:text-[#f97316] transition-colors">Apps</Link>
          <span>›</span>
          <span className="text-[#111111] font-medium">Day Planner</span>
        </div>

        <div className="grid gap-16 items-center" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          <div>
            <span className="inline-block px-3 py-[5px] text-[12px] font-bold rounded-full text-[#6D28D9] bg-[#F5F1FC]">🛠 Work</span>
            <h1 className="mt-[22px] font-extrabold leading-[1.15] tracking-[-0.03em]" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
              今日の順番を、<br />毎朝考えなくていい。
            </h1>
            <p className="mt-[22px] text-[17px] leading-[1.85] text-[#444444] max-w-[480px]">
              溜まったToDoから今日の分を時間割に自動で並べ、気になるところはドラッグで直す。自分のために作った、1日の計画ツールです。
            </p>
            <div className="mt-6 flex gap-2 flex-wrap">
              {['個人用', '非公開', '外部通信なし', 'ブラウザ内保存'].map(tag => (
                <span key={tag} className="px-3 py-[5px] text-[12.5px] font-medium rounded-lg text-[#444444] bg-[#F7F7F7] border border-[#EBEBEB]">{tag}</span>
              ))}
            </div>

            <p className="mt-8 text-[14px] leading-[1.9] text-[#555555]">個人用のツールのため、配布・公開はしていません。</p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#EBEBEB]">
            <img src="/screenshots/day-planner/today.png" alt="Day Planner 今日の時間割画面" className="w-full h-auto block" />
          </div>
        </div>
      </section>

      <section className="bg-[#F7F7F7] py-[72px] px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-[13px] font-bold tracking-[0.08em] text-[#999999]">STORY — 開発の背景</div>
          <div className="mt-9 max-w-[720px]">
            <blockquote className="border-l-[3px] pl-7" style={{ borderColor: ACCENT }}>
              <p className="text-[20px] font-semibold leading-[1.8] text-[#111111]">「重要×緊急の4分類だけでは、急ぎばかりになってしまった。」</p>
            </blockquote>
            <p className="mt-7 text-[16px] leading-[1.9] text-[#444444]">以前作った Task Manager は、重要×緊急で4つに分けるところまででした。使ううちに急ぎの仕事ばかりになり、毎朝順番を考えるのが負担に。そこで、順番を時間割にするところまでを任せるツールを、2026年12月に Claude Code で作りました。実務で使い始めたばかりです。</p>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 py-[72px]">
        <div className="text-[13px] font-bold tracking-[0.08em] text-[#999999]">FEATURES — 機能</div>
        <div className="mt-8 grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {[
            { num: '01', title: 'ToDoを時間割に自動で並べる', desc: '今日の分を空いた時間に配置します。ドラッグで直せて、時間指定や重なりの禁止もできます。' },
            { num: '02', title: '優先度を自動で判定', desc: '重要・緊急などの当てはまるものを選ぶと決まります。手動で上書きもできます。' },
            { num: '03', title: 'カレンダーを取り込んで計画', desc: 'ICSファイルを取り込めます。広い画面では翌日も表示し、ダッシュボードで件数や完了率を確認できます。' },
            { num: '04', title: 'HTML1ファイル、外部通信なし', desc: 'データはブラウザ内にだけ保存し、JSONでバックアップできます。' },
          ].map(f => (
            <div key={f.num} className="border border-[#EBEBEB] rounded-2xl p-7 hover:border-[#f97316] transition-colors">
              <div className="text-[13px] font-extrabold tracking-[0.04em]" style={{ color: ACCENT }}>{f.num}</div>
              <h3 className="mt-[14px] text-[18px] font-extrabold tracking-[-0.02em]">{f.title}</h3>
              <p className="mt-[10px] text-[14px] leading-[1.75] text-[#444444]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 pb-[72px]">
        <div className="text-[13px] font-bold tracking-[0.08em] text-[#999999]">SCREENS — 画面</div>
        <div className="mt-8 flex flex-col gap-10">
          {[
            { src: '/screenshots/day-planner/prio.png', caption: '当てはまるものを選ぶと優先度を判定' },
            { src: '/screenshots/day-planner/list.png', caption: 'タスク一覧で絞り込み・並べ替え' },
            { src: '/screenshots/day-planner/dashboard.png', caption: 'ダッシュボードで件数と完了率を確認' },
          ].map(s => (
            <figure key={s.src}>
              <div className="rounded-2xl overflow-hidden border border-[#EBEBEB]">
                <img src={s.src} alt={s.caption} width={1440} height={900} className="w-full h-auto block" />
              </div>
              <figcaption className="mt-3 text-[14px] leading-[1.75] text-[#444444]">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 py-24">
        <div className="rounded-[20px] p-16 text-center" style={{ background: '#FFF8F5' }}>
          <h2 className="font-extrabold tracking-[-0.03em] leading-[1.2]" style={{ fontSize: 'clamp(26px, 3.8vw, 42px)' }}>
            順番決めは、道具に任せる。
          </h2>
          <p className="mt-6 text-[15px] leading-[1.9] text-[#555555]">個人用のため配布していません。</p>
        </div>
      </section>
    </div>
  )
}
