import { ShoppingCart } from 'lucide-react';
import styles from './CartButton.module.css';
import { useShopStore } from '../../store/useShopStore';
import { selectCartCount } from '../../store/selectors';

export function CartButton() {
  const itemCount = useShopStore(selectCartCount);

  return (
    <button type="button" className={styles.button}>
      <ShoppingCart size={20} aria-hidden="true" />
      <span>Cart ({itemCount})</span>
    </button>
  );
}
