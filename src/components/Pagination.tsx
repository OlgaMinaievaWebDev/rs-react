import { useSearchParams } from 'react-router';
import type { PaginationInfo } from '../types/character';
import styles from './Pagination.module.css';

type PaginationProps = {
  info: PaginationInfo;
};

function Pagination({ info }: PaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page') ?? 1);

  if (info.pages <= 1) {
    return null;
  }

  function handlePageChange(page: number) {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', String(page));
    setSearchParams(nextParams);
  }

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <button
        type="button"
        className={styles.button}
        disabled={info.prev === null}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        Prev
      </button>

      <span className={styles.status} aria-current="page">
        Page {currentPage} of {info.pages}
      </span>

      <button
        type="button"
        className={styles.button}
        disabled={info.next === null}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        Next
      </button>
    </nav>
  );
}

export default Pagination;
