import { useEffect } from 'react';
import { useShopStore } from '../../store/useShopStore';
import { ProductCard } from '../ProductCard/ProductCard';
import { ProductListStatus } from './ProductListStatus';
import styles from './ProductList.module.css';

export function ProductList() {
  const products = useShopStore((state) => state.products);
  const status = useShopStore((state) => state.status);
  const error = useShopStore((state) => state.error);
  const fetchProducts = useShopStore((state) => state.fetchProducts);
  const addToCart = useShopStore((state) => state.addToCart);

  useEffect(() => {
    if (status === 'idle') {
      void fetchProducts();
    }
  }, [status, fetchProducts]);

  if (status !== 'success' || products.length === 0) {
    return <ProductListStatus status={status} error={error} onRetry={() => void fetchProducts()} />;
  }

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h1>Explore our products</h1>
        <p>Discover your next favourite tech.</p>
        <span>{products.length} products</span>
      </div>

      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
    </section>
  );
}
