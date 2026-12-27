import { Moon } from 'lucide-react';
import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  return (
    <button type="button" className={styles.button} aria-label="Switch to dark theme">
      <Moon size={20} aria-hidden="true" />
    </button>
  );
}
