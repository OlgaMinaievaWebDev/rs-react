import { useLoaderData } from 'react-router';
import CharacterCard from '../components/CharacterCard';
import type { charactersLoader } from '../routes/loaders';
import styles from './CharactersPage.module.css';
import Pagination from '../components/Pagination';

function CharactersPage() {
  const { info, results } = useLoaderData<typeof charactersLoader>();

  if (results.length === 0) {
    return (
      <section className={styles.page}>
        <output className={styles.emptyMessage}>
          No characters found. Try a different search.
        </output>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Characters</h1>
        <p className={styles.count}>Total characters: {info.count}</p>
      </header>

      <ul className={styles.grid}>
        {results.map((character) => (
          <li key={character.id} className={styles.gridItem}>
            <CharacterCard character={character} />
          </li>
        ))}
      </ul>

      <Pagination info={info} />
    </section>
  );
}

export default CharactersPage;
