import { Link, NavLink, type NavLinkRenderProps } from 'react-router';
import styles from './Header.module.css';

const getLinkClassName = ({ isActive }: NavLinkRenderProps) =>
  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/characters?page=1" className={styles.brand}>
          Character Catalog
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <NavLink to="/characters?page=1" className={getLinkClassName}>
            Characters
          </NavLink>
          <NavLink to="/about" className={getLinkClassName}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
