import { Link, useParams } from 'react-router-dom';
import { competences } from '../data/competences';
import useDocumentTitle from '../hooks/useDocumentTitle';
import styles from './CompetenceDetailPage.module.css';

/**
 * Detail view for an individual competence selected from /competences.
 */
export default function CompetenceDetailPage() {
  const { slug } = useParams();
  const competence = competences.find((item) => item.slug === slug);

  useDocumentTitle(competence ? competence.pageTitle : 'Compétences');

  if (!competence) {
    return (
      <main className={styles.pageWrapper}>
        <div className={styles.notFound}>
          <h1>Compétence introuvable</h1>
          <Link to="/competences" className="action-button">
            Retour aux compétences
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.pageWrapper}>
      <div className={styles.mainTextContainer}>
        <img
          className={styles.competenceImage}
          src={competence.image}
          alt={competence.alt}
        />
        <div className={styles.textBlock}>
          <h1 className={styles.mainTitle}>{competence.title}</h1>
          <h2 className={styles.mainText}>{competence.description}</h2>
        </div>
      </div>

      <div className={styles.backButton}>
        <Link to="/competences" className="action-button">
          Retour aux compétences
        </Link>
      </div>
    </main>
  );
}
