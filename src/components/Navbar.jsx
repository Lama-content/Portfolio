import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

const navLinks = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/competences', label: 'Compétences', end: false },
  { to: '/formations', label: 'Formations', end: false },
  { to: '/experience', label: 'Expérience', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

/**
 * Fixed top navigation bar shared across all portfolio routes.
 */
export default function Navbar() {
  return (
    <header className="nav-bar">
      <nav aria-label="Navigation principale">
        <ul className={styles.mainNav}>
          <li className={styles.titre}>
            <span>Portfolio - Adrien Le Verger</span>
          </li>
          {navLinks.map((item, index) => (
            <li
              key={item.to}
              className={index === 0 ? styles.pushRight : undefined}
            >
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  isActive ? styles.activeLink : undefined
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
