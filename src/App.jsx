import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import ParticlesBackground from './components/ParticlesBackground';
import CompetenceDetailPage from './pages/CompetenceDetailPage';
import CompetencesPage from './pages/CompetencesPage';
import ContactPage from './pages/ContactPage';
import ExperiencePage from './pages/ExperiencePage';
import FormationsPage from './pages/FormationsPage';
import HomePage from './pages/HomePage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

/**
 * Root application component with persistent particle background, navbar, and routes.
 */
export default function App() {
  return (
    <>
      <ParticlesBackground />
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/competences" element={<CompetencesPage />} />
        <Route path="/competences/:slug" element={<CompetenceDetailPage />} />
        <Route path="/formations" element={<FormationsPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
