import type { Product } from '../../types/shop';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: number) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        {product.image ? (
          <img className={styles.image} src={product.image} alt={product.name} loading="lazy" />
        ) : (
          <span className={styles.placeholder}>No image available</span>
        )}
      </div>

      <div className={styles.content}>
        {product.category && <span className={styles.category}>{product.category}</span>}

        <h2 className={styles.title}>{product.name}</h2>

        <p className={styles.description}>{product.description}</p>

        <div className={styles.footer}>
          <p className={styles.price}>${(product.priceCents / 100).toFixed(2)}</p>

          <button type="button" className={styles.button} onClick={() => onAddToCart(product.id)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
