import { Zap } from 'lucide-react';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import { CartButton } from '../CartButton/CartButton';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="#/" className={styles.logo}>
          <Zap size={26} aria-hidden="true" />
          <span>TechStore</span>
        </a>

        <nav className={styles.navigation} aria-label="Main navigation">
          <a href="#/">Products</a>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
          <CartButton />
        </div>
      </div>
    </header>
  );
}
