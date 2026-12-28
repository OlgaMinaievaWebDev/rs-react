import type { RequestStatus } from '../../types/shop';
import styles from './ProductList.module.css';

interface ProductListStatusProps {
  status: RequestStatus;
  error: string | null;
  onRetry: () => void;
}

export function ProductListStatus({ status, error, onRetry }: ProductListStatusProps) {
  if (status === 'idle' || status === 'loading') {
    return <output className={styles.message}>Loading products...</output>;
  }

  if (status === 'error') {
    return (
      <div className={styles.message} role="alert">
        <h2>Something went wrong</h2>
        <p>{error ?? 'Unable to load products.'}</p>
        <button type="button" className={styles.retryButton} onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className={styles.message}>
      <h2>No products available</h2>
      <p>Please check back later.</p>
    </div>
  );
}
