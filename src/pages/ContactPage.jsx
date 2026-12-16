import linkedInImg from '../assets/files/LinkedIn.png';
import useDocumentTitle from '../hooks/useDocumentTitle';
import styles from './ContactPage.module.css';

/**
 * Contact page with LinkedIn link, email, phone, and technology credits.
 */
export default function ContactPage() {
  useDocumentTitle('Portfolio - Adrien Le Verger');

  return (
    <main className="content">
      <div className={styles.mainTextContainer}>
        <a
          className={styles.linkedInLink}
          href="https://www.linkedin.com/in/adrien-le-verger-5484132b5/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            className={styles.linkedInImage}
            src={linkedInImg}
            alt="Visiter mon profil Linked In"
          />
        </a>

        <div className={styles.mainContent}>
          <h1 className={styles.mainTitle}>
            Adrien <br /> Le Verger
          </h1>
          <h2 className={styles.mainText}>
            Mail :
            <br />
            <a href="mailto:adrienleverger@gmail.com">
              adrienleverger@gmail.com
            </a>
            <br />
            Tel. :
            <br />
            <a href="tel:0781249721">07 81 24 97 21</a>
            <br />
            <br />
            Ce site a été développé avec{' '}
            <a
              href="https://react.dev/"
              target="_blank"
              rel="noopener noreferrer"
            >
              React.js
            </a>{' '}
            à l&apos;aide de l&apos;environnement de développement{' '}
            <a
              href="https://www.jetbrains.com/fr-fr/webstorm/"
              target="_blank"
              rel="noopener noreferrer"
            >
              WebStorm
            </a>
            , est hébergé sur{' '}
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>{' '}
            et utilise les librairies suivantes :
            <br />
            <a
              href="https://particles.js.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Particles.js
            </a>
            , pour les animations en arrière-plan
            <br />
            <a
              href="https://fontsource.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Fontsource
            </a>
            , pour l&apos;affichage des polices d&apos;écriture
          </h2>
        </div>
      </div>
    </main>
  );
}
