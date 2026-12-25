import styles from '@/app/picks/picks.module.css'
import { getPurchaseLabel, getPurchaseUrl, type Product } from '@/lib/affiliate-products'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className={styles.card}>
      {/* 画像・商品名・ボタンをまとめて1つの購入リンクにする */}
      <a className={styles.buy} href={getPurchaseUrl(product)} target="_blank" rel="nofollow sponsored noopener noreferrer">
        <span className={styles.photo}>
          {product.imageUrl && <img src={product.imageUrl} alt="" loading="lazy" />}
        </span>
        <span className={styles.body}>
          <span className={styles.name}>{product.name}</span>
          {product.comment && <span className={styles.memo}>{product.comment}</span>}
          <span className={styles.button}>
            {getPurchaseLabel(product)}
            <span aria-hidden>→</span>
          </span>
        </span>
      </a>
      {product.articleUrl && (
        <a className={styles.article} href={product.articleUrl} target="_blank" rel="noopener noreferrer">
          紹介した記事を読む
        </a>
      )}
    </div>
  )
}
