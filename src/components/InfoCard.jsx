import styles from './InfoCard.module.css';

/**
 * Reusable two-column translucent card for Formations and Experience entries.
 */
export default function InfoCard({
  image,
  alt,
  title,
  description,
  buttonLabel,
  buttonUrl,
  buttonAlign = 'center',
}) {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={image} alt={alt} />
      <div className={styles.textBlock}>
        <h1 className={styles.title}>{title}</h1>
        <h2 className={styles.description}>{description}</h2>
      </div>
      <div
        className={styles.buttonWrapper}
        style={{ justifyContent: buttonAlign }}
      >
        <a
          className="action-button"
          href={buttonUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {buttonLabel}
        </a>
      </div>
    </article>
  );
}
