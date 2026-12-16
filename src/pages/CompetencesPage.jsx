import { Link } from 'react-router-dom';
import { competences } from '../data/competences';
import useDocumentTitle from '../hooks/useDocumentTitle';
import styles from './CompetencesPage.module.css';

/**
 * Grid overview of the 5 core competencies linking to their detail pages.
 */
export default function CompetencesPage() {
  useDocumentTitle('Compétences');

  return (
    <main className={styles.pageWrapper}>
      <div className={styles.grid}>
        {competences.map((item) => (
          <Link
            key={item.slug}
            to={`/competences/${item.slug}`}
            className={styles.cardLink}
          >
            <img src={item.image} alt={item.alt} className={styles.image} />
            <span className={styles.label}>{item.label}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
