import InfoCard from '../components/InfoCard';
import { experiences } from '../data/experiences';
import useDocumentTitle from '../hooks/useDocumentTitle';

/**
 * Work experience page displaying apprenticeship and internship cards.
 */
export default function ExperiencePage() {
  useDocumentTitle('Expérience');

  return (
    <main className="content">
      {experiences.map((experience) => (
        <InfoCard
          key={experience.id}
          image={experience.image}
          alt={experience.alt}
          title={experience.title}
          description={experience.description}
          buttonLabel={experience.buttonLabel}
          buttonUrl={experience.buttonUrl}
          buttonAlign="flex-start"
        />
      ))}
    </main>
  );
}
