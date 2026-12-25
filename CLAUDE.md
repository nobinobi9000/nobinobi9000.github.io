# nobinobi9000.github.io（nobi-labo.com）

## セッション開始時の必須確認

このプロジェクトでの作業を始める前に、Notionの「ブログ」データベース（database_id: `32d14e1c154580319050d297ace3ae7b`）を`API-post-search`等で検索し、タイトルが `[作業ログ]` から始まるページ（カテゴリー: その他）を確認すること。直近の作業内容・現在の状態・引き継ぎ事項がまとまっている。特にAdSense審査状況やnoteアーカイブの最新取り込み日など、コード上には残らない進行中タスクの状況はここにしかない。

セッションが長くなり引き継ぐ場合は、同じ形式で新しい`[作業ログ]`ページを作成し、このファイルの本セクションを更新すること。

## プロジェクト概要

nobi-labo の本番サイト。個人開発アプリのポータル + Notion ブログ + note 記事統合サイト。

- 公開URL: https://nobi-labo.com
- デプロイ先: Vercel

## 技術スタック

| 項目 | 内容 |
|------|------|
| フレームワーク | Next.js 16 / React 19 / TypeScript |
| CSS | Tailwind CSS v3（tailwind.config.ts） |
| コンテンツ | Notion API（@notionhq/client） |
| メール送信 | Nodemailer + Gmail SMTP |
| アナリティクス | @vercel/analytics |
| デプロイ | Vercel |

## 主要コマンド

```bash
npm run dev      # 開発サーバー起動
npm run build    # ビルド・型チェック
vercel deploy --prod --yes  # 本番デプロイ（Desktop\Claude\ 直下で実行）
```

---

## デザインシステム（カラー）

Tailwind v3 のカスタムカラー（`tailwind.config.ts`）。クラス名で使用する。

| 用途 | クラス名 | HEX |
|------|---------|-----|
| プライマリ（緑） | `text-primary` / `bg-primary` | `#2D6A4F` |
| プライマリ濃い | `bg-primary-dark` | `#21503b` |
| プライマリ薄い | `bg-primary-light` | `#F0F7F4` |
| 本文（黒） | `text-ink` | `#111111` |
| 本文（グレー） | `text-ink2` | `#444444` |
| ミュート | `text-muted` | `#999999` |
| ボーダー | `border-border` | `#EBEBEB` |

### カテゴリカラー（インライン指定）

Tailwindに登録していないためインラインで指定する。

| カテゴリ | テキスト | 背景 |
|---------|---------|------|
| Life | `#2563EB` | `#F0F5FF` |
| Money | `#92400E` | `#FBF4EC` |
| Work | `#6D28D9` | `#F5F1FC` |
| Blog badge | `#2D6A4F` | `#F0F7F4` |
| nobi¹ badge | `#00B899` | `#E6F8F3` |
| nobi² badge | `#E8384F` | `#FDEEF0` |

---

## ページ構成

| URL | ファイル | 内容 |
|-----|---------|------|
| `/` | `app/page.tsx` | ホーム（Hero / カテゴリ / Pickup / コラム / About） |
| `/apps` | `app/apps/page.tsx` | アプリ一覧（カテゴリフィルター付き） |
| `/column` | `app/column/page.tsx` | コラム（Blog + note 統合） |
| `/about` | `app/about/page.tsx` | Aboutページ |
| `/contact` | `app/contact/page.tsx` | お問い合わせ |
| `/privacy` | `app/privacy/page.tsx` | プライバシーポリシー |
| `/blog/[id]` | `app/blog/[id]/page.tsx` | Notion ブログ記事詳細 |
| `/comic-checker` | `app/comic-checker/page.tsx` | アプリ詳細 |
| `/questlog` | — | 終了（2026-12-25）。`next.config.ts` で `/apps` へ308 |
| `/game-timeline` | `app/game-timeline/page.tsx` | アプリ詳細（実アプリは game-timeline.nobi-labo.com。掲載画像はパッケージ仮表示で撮影） |
| `/mebae` | `app/mebae/page.tsx` | アプリ詳細 |
| `/sorosoro` | `app/sorosoro/page.tsx` | アプリ詳細 |
| `/nekoojiisan-timer` | `app/nekoojiisan-timer/page.tsx` | アプリ詳細 |
| `/subshari` | `app/subshari/page.tsx` | アプリ詳細 |
| `/kabu-note` | `app/kabu-note/page.tsx` | アプリ詳細 |
| `/tax-simulator` | `app/tax-simulator/page.tsx` | アプリ詳細（実アプリは `/tax-simulator/`） |
| `/stock-screener` | `app/stock-screener/page.tsx` | アプリ詳細（`/japan-stock-screener`・`/japan-stock-screener.html` は308でここへ。実アプリは screener.nobi-labo.com） |
| `/kabu-signal` | `app/kabu-signal/page.tsx` | **非公開中**（307で `/kabu-note` へ転送。一覧・sitemapからも除外。再公開時は全面書き換え。`_hub/TODO.md` #27） |
| `/day-planner` | `app/day-planner/page.tsx` | アプリ詳細（個人用・非公開。紹介のみで配布・試用リンクは置かない） |
| `/legalgen` | — | 終了（2026-12-13）。`next.config.ts` で `/apps` へ308 |

### 既存URLの維持（変更禁止）

```
https://nobi-labo.com/todo-manager-app/
https://nobi-labo.com/meeting-timer
https://nobi-labo.com/tax-simulator/
https://nobi-labo.com/japan-stock-screener/
```

---

## 共通コンポーネント

| ファイル | 内容 |
|---------|------|
| `components/Nav.tsx` | ナビゲーション（sticky、アクティブ状態自動判定） |
| `components/Footer.tsx` | フッター |
| `components/AppCarousel.tsx` | アプリ詳細ページのスクリーンショットカルーセル（3秒自動切替） |
| `app/layout.tsx` | 全ページ共通レイアウト（Nav + Footer + Analytics） |

---

## アプリデータ（lib/apps.ts）

全アプリの情報は `lib/apps.ts` で一元管理。

### App 型

```ts
type App = {
  name: string
  desc: string
  story?: string
  tags: string[]
  ctaUrl: string | null   // null = 準備中（ボタン非表示）
  noCta?: boolean         // 配布予定なし（ボタンも「準備中」も出さない）
  detailUrl: string
  category: 'Life' | 'Money' | 'Work'
  screenshot?: string     // public/ からの相対パス
  tint: string            // カテゴリ背景色（例: '#F0F5FF'）
  catColor: string        // カテゴリ文字色（例: '#2563EB'）
}
```

### 新アプリを追加するとき

1. `lib/apps.ts` の `APPS` 配列に追記
2. `/public/screenshots/` にスクリーンショットを追加
3. `app/[アプリ名]/page.tsx` に詳細ページを作成（以下のテンプレートを参照）
4. ホームページの `CATEGORIES`・`PICKUP_NAMES` を必要に応じて更新

### アプリ詳細ページのテンプレート構造

```
breadcrumb（nobi-labo > Apps > アプリ名）
↓
Hero（カテゴリバッジ・タイトル・説明・タグ・今すぐ使うCTA + AppCarousel）
↓
STORY セクション（bg: #F7F7F7、blockquote + 説明文）
↓
FEATURES セクション（01〜04 のカード グリッド）
↓
Bottom CTA（bg: #F0F7F4、見出し + 今すぐ使うボタン）
```

### AppCarousel の使い方

```tsx
import AppCarousel from '@/components/AppCarousel'

const SLIDES = [
  { src: '/screenshots/xxx.png', caption: 'キャプション' },
]

// 詳細ページ内の Hero の右カラムに配置
<AppCarousel slides={SLIDES} accentColor="#2563EB" bgColor="#F0F5FF" />
```

- `accentColor`: カテゴリのテキストカラー
- `bgColor`: カテゴリの背景カラー
- スライドが1枚のとき自動切替なし、複数枚で3秒自動切替

---

## コラム（note記事アーカイブ）

2026-08時点、note APIのライブ連携ではなく**静的JSONアーカイブ**方式（コミット `658a7b3`で移行済み）。

- データ: `lib/note-archive-nobi1.json` / `lib/note-archive-nobi2.json`（アカウントごと、記事オブジェクトの配列。`html`フィールドに本文HTMLをまるごと保持）
- 読み込み: `lib/note-archive.ts`（`getAllArchiveArticles()` / `getArchiveArticle(slug)`）
- 一覧: `app/column/page.tsx`、詳細: `app/column/[slug]/page.tsx`（`dangerouslySetInnerHTML`で描画）
- 記事の追加・更新: `scripts/import-note-archive.mjs`がnoteのWXR(WordPress形式)エクスポートを読み込み、該当アカウントのJSONを**全体上書き**生成する（増分追記ではない）
- `slug`はnote記事URL(`note.com/{user}/n/{key}`)の`{key}`部分と一致

### note アカウント

| 変数名 | アカウント | バッジ | 色 |
|-------|----------|--------|-----|
| nobi1 | suzukidaichisan | nobi¹ | `#00B899` |
| nobi2 | nobi9000nobi | nobi² | `#E8384F` |

### 音声プレイヤー（note-podcastツール連携）

- `note-podcast`ツール（`../note-podcast/`, `../note-podcast-2/`）がnote記事を音声化してCloudflare R2に配信している
- `lib/note-audio-map.json`（slug→音声URL のマッピング。上記の記事アーカイブJSONとは別ファイル）にnote-podcastツールがR2アップロード成功時に自動で書き込む
  - アーカイブJSONと分離しているのは、`import-note-archive.mjs`の全体上書きで音声URLが消えないようにするため
- `lib/note-archive.ts`の`getAudioUrl(slug)`で参照し、`app/column/[slug]/page.tsx`が`audioUrl`があれば`<audio>`プレイヤーを表示する
- **例外ルール（2026-08-14、ユーザー承認済み）**: `lib/note-audio-map.json`の変更をcommit/push、および`vercel deploy --prod --yes`でのデプロイは、このnote-podcast連携の範囲に限り、実行のたびの確認を省略してよい（初回実行2026-08-14に確認済み・成功）。他のファイルを含む変更や、この連携以外のデプロイには適用されない（下記「本番デプロイ前に必ずユーザーに確認を取ること」が原則のまま）

---

## お問い合わせフォーム（/api/contact）

- Nodemailer + Gmail SMTP で送信
- 送信先: `info@nobi-labo.com`（Cloudflare Email Routing → Gmail に転送）
- 環境変数: `GMAIL_USER` / `GMAIL_APP_PASSWORD`

---

## 注意事項

- `app/subshari/` には紹介ページ（`page.tsx`）のみ置く。アプリ本体のミラー（`app/subshari/app/`）は 2026-10-03 に削除済み。subshari 本体の変更は `../subshari/` フォルダで行う
- 本番デプロイ前に必ずユーザーに確認を取ること
- Tailwind v4 は Next.js 16 Turbopack と互換性問題あり → **v3 を使うこと**
- `/japan-stock-screener/`（スラッシュあり）は screener.nobi-labo.com へのリダイレクト（307）。`/japan-stock-screener`（スラッシュなし）と `/japan-stock-screener.html` は `/stock-screener`（詳細ページ）へ308
- `app/tax-simulator/page.tsx` = 詳細ページ。`/public/tax-simulator/index.html` = 実際のアプリ（別物）

---

## 外部記憶システム

このセッション開始時に以下のファイルを必ず読み込むこと：

1. `C:\Users\tkouno\Documents\obsidian-vault\claude-memory\mistakes-global.md` — 過去のミス記録
2. `C:\Users\tkouno\Documents\obsidian-vault\claude-memory\preferences.md` — 開発スタイル・好み
3. `C:\Users\tkouno\Documents\obsidian-vault\claude-memory\projects\nobinobi9000-github-io.md` — このプロジェクトのメモ
