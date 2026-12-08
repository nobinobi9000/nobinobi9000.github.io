import type { Metadata } from 'next'
import Link from 'next/link'

// 通知メールの「詳しくは」から開く説明ページ。検索には載せず、メニュー・アプリ一覧・sitemap にも入れない。
// 見出しの id はメールの URL の末尾と対応しているので、変えない。

export const metadata: Metadata = {
  title: 'チャートの条件の説明',
  description: '個人用の通知メールに出てくる、価格やチャートの条件の意味と用語の説明です。予測や投資の助言ではありません。',
  alternates: { canonical: '/guide/chart-conditions' },
  robots: { index: false, follow: false },
}

type Item = {
  id: string
  title: string
  meaning: string
  lead?: string
  criteria: string[]
  extra?: string[]
}

type Group = { title: string; intro?: string; items: Item[] }

const GROUPS: Group[] = [
  {
    title: '設定した価格や基準に関する条件',
    intro: 'あらかじめ設定した価格や、あらかじめ決めた基準に、終値が達したことを知らせる条件です。設定した価格と基準の値は、このページには載せていません。',
    items: [
      {
        id: 't1',
        title: '設定価格（目標1）への到達',
        meaning: '終値が、あらかじめ設定した価格（目標1）以上になったことを知らせます。',
        criteria: ['終値が目標1以上'],
        extra: [
          '目標1を設定していない銘柄は対象外です。',
          '「予約済み」と記録した銘柄は知らせず、件数だけを書きます。',
          '過去の件数は数えません。',
        ],
      },
      {
        id: 't2',
        title: '設定価格（目標2）への到達',
        meaning: '終値が、あらかじめ設定した価格（目標2）以上になったことを知らせます。目標1と目標2に同じ日に到達したときは、1つの文にまとめます。',
        criteria: ['終値が目標2以上'],
        extra: [
          '目標2を設定していない銘柄は対象外です。',
          '「予約済み」と記録した銘柄は知らせず、件数だけを書きます。',
          '過去の件数は数えません。',
        ],
      },
      {
        id: 'gain30',
        title: '取得後の一定期間内に、上昇の基準へ到達',
        meaning: '記録した取得価格をもとに、取得日からあらかじめ決めた期間内に、終値があらかじめ決めた基準に達したことを知らせます。',
        criteria: ['取得日から、あらかじめ決めた期間内', '終値が、取得価格をもとに決めた上昇の基準以上'],
        extra: ['過去の件数は数えません。'],
      },
      {
        id: 'drop8',
        title: '下落の基準（1つ目）へ到達',
        meaning: '記録した取得価格をもとに、終値があらかじめ決めた下落の基準に達したことを知らせます。事実の表示で、自動で何かを実行するものではありません。',
        criteria: ['終値が、取得価格をもとに決めた1つ目の基準以下'],
        extra: [
          'あわせて、直近1か月の、この銘柄とTOPIX連動ETFの変化率を書きます。',
          '過去の件数は数えません。',
        ],
      },
      {
        id: 'drop15',
        title: '下落の基準（2つ目）へ到達',
        meaning: '終値が、1つ目よりさらに低い位置にあらかじめ決めた基準に達したことを知らせます。事実の表示で、自動で何かを実行するものではありません。1つ目の基準と同じ日に達したときは、1つの文にまとめます。',
        criteria: ['終値が、取得価格をもとに決めた2つ目の基準以下'],
        extra: [
          'あわせて、直近1か月の、この銘柄とTOPIX連動ETFの変化率を書きます。',
          '過去の件数は数えません。',
        ],
      },
      {
        id: 'want',
        title: '設定価格以下への下落',
        meaning: '終値が、あらかじめ設定した価格以下になったことを知らせます。価格だけを見る条件です。',
        criteria: ['終値が設定価格以下', 'TOPIX連動ETFの終値が200日線以上の日'],
        extra: ['過去の件数は、今の設定価格を過去の株価にあてはめて数えます。'],
      },
    ],
  },
  {
    title: 'チャートの条件',
    intro: '日々の終値・高値・安値の数字だけで判定します。どの条件も、TOPIX連動ETFの終値が200日線以上の日にだけ知らせます。',
    items: [
      {
        id: 's1',
        title: '#1 下げ止まった価格帯の近くで、前日より高い終値',
        meaning: '過去に何度か下げ止まった価格帯（支持線）の近くか、それより下まで下げたあと、前の日より高い終値になった形です。',
        lead: 'すべてに当てはまると成立です。',
        criteria: [
          '下げ止まりが2回以上ある価格帯があり、終値がその価格帯の-1%から+4%の範囲',
          '直近5日の安値が、価格帯の+2%の水準以下',
          '終値が前の日の終値より高い',
        ],
        extra: ['価格帯をどれだけ下回ったかには、下限を設けていません。下回ったときは、メールにその幅を書きます。'],
      },
      {
        id: 's4',
        title: '#4 ボックスの下の方で、直近5日の最も低い終値より上',
        meaning: '約半年のあいだ一定の幅で上下している銘柄が幅の下の方にあり、終値が直近5日の中の最も低い終値より上にある形です。当日が前日より低くても成立することがあるため、メールには前日比も書きます。',
        lead: 'すべてに当てはまると成立です。',
        criteria: [
          'ボックスである（下の用語を参照）',
          '終値が、下限から数えて値幅の33%以内',
          '終値が、直近5日（当日を含む）の最も低い終値より高い',
        ],
      },
      {
        id: 's8',
        title: '#8 25日線が75日線を上に抜けたあと、株価が25日線の近く',
        meaning: '25日線が75日線を下から上に抜けた日（ゴールデンクロス）が最近あり、株価が25日線の近くにある形です。',
        lead: 'すべてに当てはまると成立です。',
        criteria: ['直近の上抜けから40営業日以内', '終値が25日線の-3%から+2%の範囲'],
        extra: ['75日線の向きと、抜けたあとに25日線が下へ戻っていないかは、条件に入れていません。戻っている場合は、メールにそう書きます。'],
      },
      {
        id: 's9',
        title: '#9 75日線の近く、または下から上に出た',
        meaning: '株価が上向きの75日線の近くにあるか、最近になって線の下から上に出た形です。反発したか、線が支えになったかは判定していません。',
        lead: 'どちらかに当てはまると成立です。両方に当てはまるときは「線の近く」として扱います。',
        criteria: [
          '線の近く: 75日線が上向きで、終値が線の-2%から+3%の範囲',
          '下から上: 直近15日のうち当日より前に線の下の日があり、終値が線より上で+5%以内（線の向きは問いません）',
        ],
      },
      {
        id: 's10',
        title: '#10 200日線の近く、または下から上に出た',
        meaning: '#9と同じ見方を、200日線で行います。',
        lead: 'どちらかに当てはまると成立です。両方に当てはまるときは「線の近く」として扱います。',
        criteria: [
          '線の近く: 200日線が上向きで、終値が線の-2%から+3%の範囲',
          '下から上: 直近15日のうち当日より前に線の下の日があり、終値が線より上で+5%以内（線の向きは問いません）',
        ],
      },
    ],
  },
  {
    title: '複数の条件がそろったとき',
    intro: '対象として登録した銘柄で、いくつかの条件が同時に成立したことを知らせます。数字で判定できる部分だけを見ています。',
    items: [
      {
        id: 'r8',
        title: '会社の点数とチャートの条件がそろった',
        meaning: '会社の点数とチャートの条件が、同時に基準を満たしたことを知らせます。業績の修正と自社株買いは確認していません。',
        lead: 'すべてに当てはまると成立です。',
        criteria: [
          'この組み合わせの対象として登録した銘柄',
          'TOPIX連動ETFの終値が200日線以上',
          '会社の点数（12点満点）が10点以上で、点数の日付が判定の基準日から10日以内',
          'チャートの条件（#1・#4・#8・#9・#10）が2つ以上成立',
        ],
        extra: [
          '点数が無いか古いときは、0点とは扱わず「未確認」とします。',
          '過去の件数は、チャートの条件が2つ以上そろった日を数えます。点数の過去の値は取れないため、点数の条件は入りません。',
        ],
      },
      {
        id: 'r9',
        title: 'ボックスの位置とチャートの条件がそろった',
        meaning: 'ボックスの中の位置とチャートの条件が、同時に基準を満たしたことを知らせます。決算と開示は確認していません。',
        lead: 'すべてに当てはまると成立です。',
        criteria: [
          'この組み合わせの対象として登録した銘柄',
          'TOPIX連動ETFの終値が200日線以上',
          'ボックスで、終値が下限から数えて値幅の33%以内',
          'チャートの条件（#1・#4・#8・#9・#10）が1つ以上成立',
        ],
        extra: ['過去の件数は、同じ位置と条件の組み合わせが成立した日を数えます。'],
      },
    ],
  },
  {
    title: 'データの確認',
    items: [
      {
        id: 'r17',
        title: '株価データを確認できない',
        meaning: 'データ確認の対象として登録した銘柄の株価データが取れないか、日付が判定の基準日に追いついていないことを知らせます。この銘柄はその日の判定をしていません。',
        criteria: ['取得に失敗した、または最新の日付が基準日より古い'],
        extra: ['解消するまで、知らせるのは1回です。'],
      },
    ],
  },
]

const COMMON = [
  '判定は終値で行います。判定の基準日は、TOPIX連動ETF（銘柄コード1306）の最新の終値の日付です。',
  'メールで知らせるのは、成立していなかった条件が新しく成立した日だけです。成立が続くあいだは、くり返し知らせません。',
  '設定価格以下の条件、チャートの条件、条件がそろった通知は、TOPIX連動ETFの終値が200日線以上の日にだけ知らせます。下の日は、ほかの通知でメールが出るときに、知らせなかった件数だけを書きます。',
  '設定の更新日が基準日より10日を超えて古いときは、「古い可能性」と添えます。',
]

const HISTORY = [
  '同じ銘柄の日足（過去5年分を取得）を使い、各日はその日までのデータだけで、通知と同じチャートの判定をします。',
  '判定を始めるのは、データの251日目からです。前の日との比較が必要なため、新しく成立した回として数えるのは252日目からです。',
  '条件が新しく成立した日を1回と数えます。続けて成立しているあいだは1回です。前の回から20営業日以内にもう一度成立した場合も、同じ回です。当日は入れません。',
  '#9と#10には、「線の近く」の型と「下から上」の型があります。1回の型は、その回の最初の日の型で決めます。続けて成立しているあいだに型が変わっても、最初の日の型のままです。',
  '#9と#10は、当日と同じ型の回だけを数えます。回のまとめ方は、2つの型を通して決めます。型で分けられないときは「2つの型の合算」と書きます。',
  '数え始めの日からずっと条件が成立していて、新しく成立した日がない場合は、その旨と続いた日数を書きます。ただし、#9と#10を型ごとに数えるときは続いた日数を書かず、回数だけを書きます。',
  '5回未満のときは、回数と「事例が少ない」ことだけを書きます。長さの上限に近い日は、回数だけを書くことがあります。',
  'TOPIX連動ETFが200日線の上か下かを問わずに数えています。',
]

const HOW_TO_READ = [
  '書いてあるのは件数です。割合ではありません。回数が少ないほど、たまたまの偏りが大きくなります。',
  '「20営業日後は上昇何回・下落何回」は、成立した日の終値と20営業日後の終値を比べた結果です。まだ20営業日たっていない回は含まないので、そのときは経過した回数を添えます。',
  '「途中の下げは最も大きい例で」は、その後20営業日のあいだの最も低い安値が、成立した日の終値からどれだけ低かったかの、いちばん大きい例です。',
  '売買の成績ではありません。配当・手数料・税は含みません。株価は分割を調整した値で、配当落ちは調整していません。',
]

const TERMS: [string, string][] = [
  ['営業日', '取引のある日です。'],
  ['移動平均線', '直近の一定の日数の終値を平均して、線で結んだものです。25日線・75日線・200日線を使います。'],
  ['上向き・下向き・横ばい', '線の値が20営業日前より0.5%を超えて高ければ上向き、0.5%を超えて低ければ下向き、その間は横ばいです。'],
  ['価格帯', '直近250営業日の山（前後の日の中で最も高い値）と谷（最も安い値）のうち、3%以内の近いものをまとめて平均した値段で、2回以上あるものです。山と谷は、前後それぞれ10日を目安に見ます。'],
  ['支持線（下の支え）', '終値より下にある価格帯のうち、最も近いものです。過去にそのあたりで値が止まったという事実を表します。'],
  ['抵抗線（上の抵抗）', '終値以上にある価格帯のうち、最も近いものです。支持線と同じく、過去の事実を表します。'],
  ['ボックス', '直近約半年（125営業日）の高値が安値より30%以内の幅に収まり、高値と安値の近くにそれぞれ2回以上止まった価格帯があり、60日平均の変化が8%未満である状態です。'],
  ['ゴールデンクロス', '短い期間の移動平均線が、長い期間の移動平均線を下から上に抜けることです。'],
  ['RSI', '直近14日の値上がり幅と値下がり幅から、値上がりの占める度合いを0から100で表した数字です。通知の条件には使っていません。'],
  ['52週高値・安値', '直近250営業日の中の、最も高い値と最も安い値です。'],
  ['出来高', '売買が成立した株数です。通知の条件には使っていません。'],
  ['TOPIX連動ETFとの比較', '市場全体の動きの目安として、TOPIXに連動する上場投資信託（銘柄コード1306）を使います。メールで「TOPIX」と書いている数字は、このETFの値です。1か月の比較は、21営業日前の終値からの変化率です。'],
  ['地合い', '市場全体の様子です。TOPIX連動ETFが75日線・200日線の上か下かを書きます。52週高値から10%以上低いとき、1週間（5営業日）で5%以上下がったときは、その事実も添えます。5月から10月は「季節の逆風」と添えます。月だけで決まる表示で、値動きの予測ではありません。'],
  ['会社の点数', '会社を別の方法で採点した、12点満点の指標です。週に1回の時点の値を使います。'],
]

const NOTES = [
  '予測ではありません。条件が成立したという事実と、過去の件数を表示するものです。',
  '投資の助言ではありません。判断はご自身で行ってください。',
  '数字で判定できる条件だけを扱います。チャートの形の見極め、下落の原因、ニュースや決算の内容は判定していません。',
  'このページに載せている基準の数値は、この通知で使っている値です。ほかの人に向けた目安を示すものではありません。',
]

const H2 = 'text-[20px] font-extrabold tracking-[-0.02em] pb-[14px] border-b border-border'
const ANCHOR = 'scroll-mt-[88px]'
const BODY = 'text-[15px] leading-[1.9] text-ink2'

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-col gap-2">
      {items.map(item => (
        <li key={item} className={`flex items-start gap-3 ${BODY}`}>
          <span className="flex-none mt-3 w-[5px] h-[5px] rounded-full bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ChartConditionsGuidePage() {
  return (
    <div className="min-h-screen bg-white">

      {/* PAGE HEADER */}
      <section className="max-w-[800px] mx-auto px-6 pt-10 pb-8">
        <div className="flex items-center gap-2 text-[13px] text-muted mb-6">
          <Link href="/" className="hover:text-primary transition-colors">nobi-labo</Link>
          <span>›</span>
          <span className="text-ink font-medium">チャートの条件の説明</span>
        </div>
        <h1 className="font-extrabold tracking-[-0.03em] leading-[1.3]"
          style={{ fontSize: 'clamp(26px, 4.5vw, 40px)' }}>
          チャートの条件の説明
        </h1>
        <p className={`mt-4 ${BODY}`}>
          個人用の通知メールに出てくる条件の意味と、成立の基準をまとめた説明ページです。
        </p>
        <p className="mt-3 text-[14px] font-bold leading-[1.8] text-ink">
          予測ではありません。投資の助言ではありません。
        </p>
      </section>

      {/* BODY */}
      <div className="max-w-[800px] mx-auto px-6 pb-20 flex flex-col gap-12">

        {/* 目次 */}
        <nav aria-label="目次" className="bg-primary-light rounded-2xl px-5 py-5">
          <div className="text-[13px] font-bold tracking-[0.08em] text-primary">目次</div>
          <ul className="mt-3 flex flex-col gap-2 text-[14px] leading-[1.7]">
            {GROUPS.flatMap(group => group.items).map(item => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-primary underline underline-offset-[3px]">{item.title}</a>
              </li>
            ))}
            <li><a href="#history" className="text-primary underline underline-offset-[3px]">過去の件数の数え方と読み方</a></li>
            <li><a href="#terms" className="text-primary underline underline-offset-[3px]">用語</a></li>
            <li><a href="#notes" className="text-primary underline underline-offset-[3px]">注意</a></li>
          </ul>
        </nav>

        <section>
          <h2 className={H2}>共通の決まり</h2>
          <List items={COMMON} />
        </section>

        {GROUPS.map(group => (
          <section key={group.title}>
            <h2 className={H2}>{group.title}</h2>
            {group.intro && <p className={`mt-4 ${BODY}`}>{group.intro}</p>}
            <div className="mt-6 flex flex-col gap-9">
              {group.items.map(item => (
                <div key={item.id} id={item.id} className={ANCHOR}>
                  <h3 className="text-[17px] font-bold leading-[1.6] text-ink">{item.title}</h3>
                  <p className={`mt-2 ${BODY}`}>{item.meaning}</p>
                  <div className="mt-3 text-[13px] font-bold tracking-[0.08em] text-primary">成立の基準</div>
                  {item.lead && <p className={`mt-1 ${BODY}`}>{item.lead}</p>}
                  <List items={item.criteria} />
                  {item.extra?.map(text => (
                    <p key={text} className={`mt-3 ${BODY}`}>{text}</p>
                  ))}
                </div>
              ))}
            </div>
          </section>
        ))}

        <section id="history" className={ANCHOR}>
          <h2 className={H2}>過去の件数の数え方と読み方</h2>
          <h3 className="mt-5 text-[15px] font-bold text-ink">数え方</h3>
          <List items={HISTORY} />
          <h3 className="mt-6 text-[15px] font-bold text-ink">読み方</h3>
          <List items={HOW_TO_READ} />
        </section>

        <section id="terms" className={ANCHOR}>
          <h2 className={H2}>用語</h2>
          <dl className="mt-5 flex flex-col gap-4">
            {TERMS.map(([term, desc]) => (
              <div key={term}>
                <dt className="text-[15px] font-bold text-ink">{term}</dt>
                <dd className={`mt-1 ${BODY}`}>{desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="notes" className={ANCHOR}>
          <h2 className={H2}>注意</h2>
          <List items={NOTES} />
        </section>
      </div>

    </div>
  )
}
