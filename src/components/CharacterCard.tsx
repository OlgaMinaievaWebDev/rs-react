import { Link, useLocation } from 'react-router';
import type { Character, CharacterStatus } from '../types/character';
import styles from './CharacterCard.module.css';

type CharacterCardProps = {
  character: Character;
};

const statusClassMap: Record<CharacterStatus, string> = {
  Alive: styles.alive,
  Dead: styles.dead,
  unknown: styles.unknown,
};

function CharacterCard({ character }: CharacterCardProps) {
  const { search } = useLocation();
  return (
    <Link
      to={{
        pathname: `/characters/${character.id}`,
        search,
      }}
      className={styles.cardLink}
    >
      <article className={styles.card}>
        <div className={styles.imageWrapper}>
          <img src={character.image} alt={character.name} className={styles.image} loading="lazy" />
        </div>
        <div className={styles.content}>
          <h2 className={styles.name}>{character.name}</h2>
          <p className={styles.meta}>
            <span className={styles.status}>
              <span
                className={`${styles.statusDot} ${statusClassMap[character.status]}`}
                aria-hidden="true"
              />
              {character.status}
            </span>
            <span aria-hidden="true">·</span>
            <span>{character.species}</span>
          </p>
        </div>
      </article>
    </Link>
  );
}

export default CharacterCard;
