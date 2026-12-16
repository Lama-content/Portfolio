import InfoCard from '../components/InfoCard';
import { formations } from '../data/formations';
import useDocumentTitle from '../hooks/useDocumentTitle';

/**
 * Education history page displaying academic background cards.
 */
export default function FormationsPage() {
  useDocumentTitle('Formations');

  return (
    <main className="content">
      {formations.map((formation) => (
        <InfoCard
          key={formation.id}
          image={formation.image}
          alt={formation.alt}
          title={formation.title}
          description={formation.description}
          buttonLabel={formation.buttonLabel}
          buttonUrl={formation.buttonUrl}
          buttonAlign="center"
        />
      ))}
    </main>
  );
}
