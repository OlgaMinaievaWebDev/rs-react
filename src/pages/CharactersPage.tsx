import { useLoaderData, useNavigation, useOutlet } from 'react-router';
import type { charactersLoader } from '../routes/loaders';
import CharacterCard from '../components/CharacterCard';
import Pagination from '../components/Pagination';
import styles from './CharacterPage.module.css';

const isLoadingCharacterDetails = (navigation: ReturnType<typeof useNavigation>) =>
  navigation.state === 'loading' &&
  /^\/characters\/[^/]+$/u.test(navigation.location?.pathname ?? '');

function CharactersPage() {
  const { info, results } = useLoaderData<typeof charactersLoader>();
  const outlet = useOutlet();
  const isDetailsLoading = isLoadingCharacterDetails(useNavigation());
  const showDetailsPanel = Boolean(outlet) || isDetailsLoading;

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
      <div className={showDetailsPanel ? styles.layoutWithDetails : styles.layout}>
        <div className={styles.listColumn}>
          <ul className={styles.grid}>
            {results.map((character) => (
              <li key={character.id} className={styles.gridItem}>
                <CharacterCard character={character} />
              </li>
            ))}
          </ul>
          <Pagination info={info} />
        </div>
        {showDetailsPanel && (
          <aside className={styles.detailsColumn}>
            {isDetailsLoading ? (
              <output className={styles.detailsLoading}>Loading character details...</output>
            ) : (
              outlet
            )}
          </aside>
        )}
      </div>
    </section>
  );
}

export default CharactersPage;
