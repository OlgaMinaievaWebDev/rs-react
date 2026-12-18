import { Link } from 'react-router';
import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  return (
    <section className={styles.container} aria-labelledby="not-found-title">
      <div className={styles.card}>
        <span className={styles.code}>404</span>
        <h1 id="not-found-title" className={styles.title}>
          Lost in the Multiverse
        </h1>
        <p className={styles.description}>
          The page you&apos;re looking for doesn&apos;t exist in this dimension.
        </p>
        <Link to="/characters?page=1" className={styles.button}>
          Return to Character Catalog
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
