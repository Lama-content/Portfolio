import useDocumentTitle from '../hooks/useDocumentTitle';
import styles from './HomePage.module.css';

const YOUTUBE_EMBED_URL =
  'https://www.youtube.com/embed/NSUPLWFwARA?si=njgT1GRHW7nhzFWZ';
const CV_URL =
  'https://drive.google.com/file/d/1Tc0Z4sR4KLp_bdJY9ximxlRn88_CW8--/view?usp=sharing';

/**
 * Portfolio home page with intro video, bio, and CV link.
 */
export default function HomePage() {
  useDocumentTitle('Portfolio - Adrien Le Verger');

  return (
    <main className="content">
      <div className={styles.mainTextContainer}>
        <iframe
          className={styles.video}
          width="560"
          height="315"
          src={YOUTUBE_EMBED_URL}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
        <div className={styles.mainContent}>
          <h1 className={styles.mainTitle}>
            Adrien <br /> Le Verger
          </h1>
          <h2 className={styles.mainText}>
            Actuellement étudiant en 3ᵉ année de BUT Génie Biologique parcours
            Science de l&apos;Alimentation et Biotechnologies. En parallèle de
            ce cursus, je suis pour le moment en alternance en production chez
            Loudéac viandes. Ce site vous permettra d&apos;en découvrir plus sur
            moi.
          </h2>
        </div>
      </div>

      <div className={styles.cvButton}>
        <a
          className="action-button"
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Consulter mon CV &#8677;
        </a>
      </div>
    </main>
  );
}
