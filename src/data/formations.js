import iutImg from '../assets/files/IUT-Saint-Brieuc.jpg';
import lyceeImg from '../assets/files/Lycee-J23.jpg';

export const formations = [
  {
    id: 'iut-saint-brieuc',
    image: iutImg,
    alt: 'IUT de Saint-Brieuc',
    title: "BUT Génie Biologique Parcours Sciences de l'aliment et Biotechnologies",
    description: 'IUT de Saint-Brieuc',
    buttonLabel: "Plus d'informations sur la formation \u21E5",
    buttonUrl: 'https://iut-stbrieuc.univ-rennes.fr/but-genie-biologique',
  },
  {
    id: 'lycee-j23',
    image: lyceeImg,
    alt: 'Lycée Centre Jean XXIII',
    title:
      'Baccalauréat technologique Sciences et Technologies de Laboratoire, enseignement spécifique Biochimie Biologie et Biotechnologies',
    description: 'Centre Jean XXIII, Quintin',
    buttonLabel: "Plus d'informations sur la formation \u21E5",
    buttonUrl: 'https://www.jean23-quintin.net/formations/lycee/bac-stl.html',
  },
];
