export type AppCategory = 'Life' | 'Money' | 'Work'

export type App = {
  name: string
  desc: string
  story?: string
  tags: string[]
  ctaUrl: string | null   // null = 準備中
  ctaLabel?: string       // デフォルト: 今すぐ使う →
  noCta?: boolean         // 配布予定なし（ボタンも「準備中」も出さない）
  detailUrl: string
  category: AppCategory
  screenshot?: string
  tint: string
  catColor: string
}

export const CAT_COLORS: Record<AppCategory, { color: string; bg: string; label: string; labelJp: string }> = {
  Life:  { color: '#2563EB', bg: '#F0F5FF', label: 'Life',  labelJp: '暮らし' },
  Money: { color: '#92400E', bg: '#FBF4EC', label: 'Money', labelJp: 'お金' },
  Work:  { color: '#6D28D9', bg: '#F5F1FC', label: 'Work',  labelJp: 'しごと' },
}

export const APPS: App[] = [
  {
    name: 'comic-checker',
    desc: 'マンガの新刊を自動チェック。発売14日前・7日前・当日にPush通知。楽天連携でワンタップ購入。',
    story: '好きなマンガの新刊を何度も買い逃したのがきっかけ。「そろそろ出る頃かな」と思って本屋に行ったら既に出ていた、ということが続いて、自分専用の新刊通知が必要だと感じた。',
    tags: ['無料', 'Push通知', '楽天連携', 'ホーム追加OK'],
    ctaUrl: 'https://comic.nobi-labo.com',
    detailUrl: '/comic-checker',
    category: 'Life',
    screenshot: '/screenshots/comic-mylist-grid.png',
    tint: '#F0F5FF',
    catColor: '#2563EB',
  },
  {
    name: 'QUESTLOG',
    desc: '積みゲーを冒険の地図として管理。Backlog→Playing→Cleared でプレイ状況を記録。',
    story: '積みゲーが増えすぎて、罪悪感ばかりが積み上がっていた。罪悪感ではなく「まだ見ぬ冒険」として楽しく管理できるアプリが欲しかった。',
    tags: ['無料', 'Push通知', 'ゲーム管理'],
    ctaUrl: 'https://gamelog.nobi-labo.com',
    detailUrl: '/questlog',
    category: 'Life',
    screenshot: '/screenshots/questlog/Top.png',
    tint: '#F0F5FF',
    catColor: '#2563EB',
  },
  {
    name: '私のゲーム年表',
    desc: '1歳につき1本、その年の思い出のベスト1を登録してゲーム年表を完成。年代ごとの画像を保存・シェア。',
    tags: ['無料', '登録不要', '画像シェア'],
    ctaUrl: 'https://game-timeline.nobi-labo.com',
    detailUrl: '/game-timeline',
    category: 'Life',
    screenshot: '/screenshots/game-timeline/thumb.jpg',
    tint: '#F0F5FF',
    catColor: '#2563EB',
  },
  {
    name: 'めばえ',
    desc: 'アンカー習慣の直後に新習慣を積み上げるミニマルな習慣トラッカー。継続を見える化。',
    story: '毎年4月に「今年こそ習慣を作ろう」と思うが、続いたためしがない。意志力に頼らない「習慣スタック」という手法に出会い、それを実践するシンプルなアプリを作った。',
    tags: ['無料', 'Push通知', '習慣形成'],
    ctaUrl: 'https://mebae.nobi-labo.com',
    detailUrl: '/mebae',
    category: 'Life',
    screenshot: '/screenshots/mebae/top.png',
    tint: '#F0F5FF',
    catColor: '#2563EB',
  },
  {
    name: 'SoroSoro',
    desc: '日用品の消費ペースを記録して、切れる前に通知。バーコードスキャンで商品登録。',
    story: 'Amazon定期便を使っていたが、届くタイミングがまったく合わない。消費ペースを自分で記録して、切れる前に通知が来ればいいと気づいた。',
    tags: ['無料', 'Push通知', '楽天連携'],
    ctaUrl: 'https://sorosoro.nobi-labo.com',
    detailUrl: '/sorosoro',
    category: 'Life',
    screenshot: '/screenshots/sorosoro/top.png',
    tint: '#F0F5FF',
    catColor: '#2563EB',
  },
  {
    name: 'Cat Timer',
    desc: 'カウントダウン中にねこ画像がランダム表示されるデスクトップタイマー。MAX 24時間・アラーム5種類・Windows用無料EXE。',
    story: 'WEB版ねこおじさんタイマーをデスクトップアプリとして作り直した。画面にずっとねこが映り続けるタイマーが欲しかった。',
    tags: ['無料', 'Windows 10/11', 'デスクトップアプリ', 'EXE'],
    ctaUrl: 'https://github.com/nobinobi9000/cat-timer/releases/download/v1.1.0/CatTimer.exe',
    ctaLabel: 'ダウンロード →',
    detailUrl: '/cat-timer',
    category: 'Life',
    screenshot: '/screenshots/cat-timer.png',
    tint: '#F0F5FF',
    catColor: '#2563EB',
  },
  {
    name: 'ねこおじさんタイマー',
    desc: 'カウントダウン終了後、ねこおじさんがAI生成おやじギャグで締める会議タイマー。',
    story: '「AIがおやじギャグで会議を終わらせる」という発想が面白いかなと思って作った。',
    tags: ['無料', '会議タイマー', 'AI生成'],
    ctaUrl: 'https://meeting.nobi-labo.com',
    detailUrl: '/nekoojiisan-timer',
    category: 'Life',
    screenshot: '/screenshots/nekoojiisan-timer.png',
    tint: '#F0F5FF',
    catColor: '#2563EB',
  },
  {
    name: 'タブレット情報モニター',
    desc: '古いAndroidタブレットを、時計・天気・ニュース・株価・カレンダーの常時表示モニターに。HTMLを開くだけで動き、サーバー・月額不要。',
    story: '朝起きてスマホで天気を見て、次にニュース、金融、カレンダー…という毎朝の動作が地味に面倒だった。専用モニターは1万円以上して手が出ず、ふと引き出しの奥で眠っていた古いAndroidタブレットに目がいったのがきっかけ。',
    tags: ['有料', 'Androidタブレット', 'サーバー不要', '月額不要'],
    ctaUrl: 'https://note.com/suzukidaichisan/n/na797cc26de12',
    ctaLabel: 'noteで購入 →',
    detailUrl: '/tablet-dashboard',
    category: 'Life',
    screenshot: '/screenshots/tablet-dashboard/weather.png',
    tint: '#ECFDF5',
    catColor: '#10b981',
  },
  {
    name: 'サブスクの断捨離',
    desc: 'サブスク支出を可視化して断捨離。S&P500換算で将来額を表示。断捨離スコアで提案。',
    story: '自分のサブスクを全部書き出してみたら、月額が想像以上だった。「この金額を投資に回したらどうなるんだろう」という純粋な興味から作り始めた。',
    tags: ['無料', '登録不要', '投資換算'],
    ctaUrl: 'https://subshari.nobi-labo.com',
    detailUrl: '/subshari',
    category: 'Money',
    screenshot: '/screenshots/subshari-list.png',
    tint: '#FBF4EC',
    catColor: '#92400E',
  },
  {
    name: 'Kabu Note',
    desc: '複数証券口座の保有株を一元管理。損益・評価額を自動計算。株価は営業日の夕方以降に更新。',
    story: '証券口座が3つになって管理が面倒だった。総資産ベースで今どうなっているのかを一目で把握したかった。',
    tags: ['無料', '日本株', '複数口座対応'],
    ctaUrl: 'https://kabu.nobi-labo.com',
    detailUrl: '/kabu-note',
    category: 'Money',
    screenshot: '/screenshots/kabu-note/Stocks.png',
    tint: '#FBF4EC',
    catColor: '#92400E',
  },
  {
    name: '確定申告・還付判定シミュレーター',
    desc: '収入を入力するだけで手取り額・還付額をすぐ確認。令和7年版対応。',
    tags: ['無料', '登録不要', '令和7年版'],
    ctaUrl: '/tax-simulator/index.html',
    detailUrl: '/tax-simulator-detail',
    category: 'Money',
    screenshot: '/screenshots/tax-simulator.png',
    tint: '#FBF4EC',
    catColor: '#92400E',
  },
  {
    name: '日本株スクリーナー',
    desc: '東証上場の約4,400銘柄を営業日ごとにスキャンし、テクニカル条件の成立状況をスコアで表示。厳選3銘柄は無料で公開。',
    tags: ['無料枠あり', 'Discord連携', '営業日更新'],
    ctaUrl: 'https://screener.nobi-labo.com',
    detailUrl: '/stock-screener',
    category: 'Money',
    tint: '#FBF4EC',
    catColor: '#92400E',
  },
  {
    name: 'Note Deck',
    desc: 'note.comのマルチアカウントをデスクトップで切り替え。Googleログインも完全対応。インストール不要のWindows用無料ツール。',
    tags: ['無料', 'Windows対応', 'デスクトップアプリ', '登録不要'],
    ctaUrl: 'https://github.com/nobinobi9000/note-multi-account/releases/latest',
    ctaLabel: 'ダウンロード →',
    detailUrl: '/note-deck',
    category: 'Work',
    screenshot: '/screenshots/note-deck.png',
    tint: '#F5F1FC',
    catColor: '#6D28D9',
  },
  {
    name: 'Task Manager',
    desc: '重要度×緊急度の2軸でタスクを自動分類。アイゼンハワーマトリクスで即振り分け。登録不要・無料。',
    story: '締め切りが近いタスクばかり対応して、本当に重要なことを後回しにし続けていた。アイゼンハワーマトリクスで優先順位を可視化するツールを自分のために作った。',
    tags: ['無料', '登録不要', '優先度管理'],
    ctaUrl: '/todo-manager-app/',
    detailUrl: '/task-manager',
    category: 'Work',
    screenshot: '/screenshots/taskmanager_top.png',
    tint: '#F5F1FC',
    catColor: '#6D28D9',
  },
  {
    name: 'Day Planner',
    desc: '溜まったToDoから今日の分を時間割に自動で並べる、個人用の1日の計画ツール。配布はしていません。',
    story: '重要×緊急の4分類だけでは急ぎの仕事ばかりになり、毎朝順番を考えるのが負担だった。',
    tags: ['個人用', '非公開', '外部通信なし', 'ブラウザ内保存'],
    ctaUrl: null,
    noCta: true,
    detailUrl: '/day-planner',
    category: 'Work',
    screenshot: '/screenshots/day-planner/today.png',
    tint: '#F5F1FC',
    catColor: '#6D28D9',
  },
  {
    name: 'AccoDeck',
    desc: '複数のアフィリエイト・ECサイトのアカウントを、ログイン状態を保持したまま切り替えられるデスクトップアプリ。',
    story: 'A8.net・SUZURI・Amazonアソシエイトなど、アフィリエイト用のアカウントを複数運用していると、ブラウザで切り替えるたびにログインし直しになるのが地味に手間だった。アカウントごとに完全に独立したセッションを持たせて、切り替えても一切ログアウトさせない仕組みを作った。',
    tags: ['有料', 'Windows対応', 'デスクトップアプリ', 'マルチアカウント'],
    ctaUrl: null,
    detailUrl: '/accodeck',
    category: 'Work',
    screenshot: '/screenshots/accodeck.png',
    tint: '#ECFDF5',
    catColor: '#10b981',
  },
]

export const CATEGORIES = ['Life', 'Money', 'Work'] as const

// 終了したサービス（/apps の下部に名前と説明だけを表示。件数には含めない）
export type EndedService = { name: string; desc: string }

export const ENDED_SERVICES: EndedService[] = [
  {
    name: '積文庫（TSUMIBUNKO）',
    desc: '持っているゲームを登録して、未クリアの本数と積みゲーの総額を確認できるWebアプリ。お気に入りの3本を選んで共有する機能もあります。',
  },
  {
    name: '法律書類ジェネレーター',
    desc: '契約書や内容証明などの法律文書のひな形を、入力した内容からAIが作成するWebサービス。',
  },
  {
    name: 'bizproof',
    desc: '日本語のビジネス文書を、敬語・文法・トーンの面からAIが校正するWebサービス。APIとブログ埋め込み用のウィジェットも備えています。',
  },
]
