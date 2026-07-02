import { useState, useEffect } from 'react';
import { PageType } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';

// Pages
import { Inicio } from './pages/Inicio';
import { Nosotros } from './pages/Nosotros';
import { Servicios } from './pages/Servicios';
import { ServiceDetail } from './pages/ServiceDetail';
import { FAQ } from './pages/FAQ';
import { Proyectos } from './pages/Proyectos';
import { Contacto } from './pages/Contacto';
import { Politicas } from './pages/Politicas';
import { Sitemap } from './pages/Sitemap';
import { Gracias } from './pages/Gracias';
import { NotFound } from './pages/NotFound';

export default function App() {
  const [currentPath, setCurrentPath] = useState<PageType>('inicio');
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(null);

  // Sync hash routing on load and upon hashchange
  useEffect(() => {
    const parseHash = () => {
      const hash = window.location.hash.toLowerCase();
      
      if (!hash || hash === '#' || hash === '#inicio') {
        setCurrentPath('inicio');
        setSelectedProjectSlug(null);
        return;
      }

      // Special check for project deep links, e.g., #proyectos/my-slug
      if (hash.startsWith('#proyectos/')) {
        const slug = hash.replace('#proyectos/', '');
        setCurrentPath('proyectos');
        setSelectedProjectSlug(slug);
        return;
      }

      // Clean prefix '#'
      const cleanPath = hash.replace('#', '') as PageType;
      
      const allowedPaths: PageType[] = [
        'inicio', 'nosotros', 'historia', 'mision-vision', 'valores',
        'servicios', 'servicios/obras-civiles', 'servicios/obras-civiles-hospitalarias',
        'servicios/obras-electricas', 'servicios/mantenimiento',
        'faq', 'proyectos', 'contacto', 'politica-privacidad', 'politica-datos',
        'mapa-sitio', 'gracias'
      ];

      if (allowedPaths.includes(cleanPath)) {
        setCurrentPath(cleanPath);
        setSelectedProjectSlug(null);
      } else {
        // Render 404
        setCurrentPath('inicio'); // default back gracefully or trigger notFound
      }
    };

    // Run once on load
    parseHash();

    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

  const handleNavigate = (path: PageType) => {
    // If navigating to proyectos specifically, clear selected project
    if (path === 'proyectos') {
      setSelectedProjectSlug(null);
      window.location.hash = 'proyectos';
    } else {
      window.location.hash = path;
    }
    setCurrentPath(path);
  };

  const handleSelectProject = (slug: string | null) => {
    setSelectedProjectSlug(slug);
    if (slug) {
      window.location.hash = `proyectos/${slug}`;
    } else {
      window.location.hash = 'proyectos';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans antialiased text-gray-700">
      
      {/* Sticky Premium Header with navigation state */}
      <Header currentPath={currentPath} onNavigate={handleNavigate} />

      {/* Main viewport with animated page transitions */}
      <main className="flex-grow">
        <PageTransition key={currentPath + (selectedProjectSlug || '')}>
          {currentPath === 'inicio' && (
            <Inicio onNavigate={handleNavigate} />
          )}

          {currentPath === 'nosotros' && (
            <Nosotros subPath="nosotros" onNavigate={handleNavigate} />
          )}

          {currentPath === 'historia' && (
            <Nosotros subPath="historia" onNavigate={handleNavigate} />
          )}

          {currentPath === 'mision-vision' && (
            <Nosotros subPath="mision-vision" onNavigate={handleNavigate} />
          )}

          {currentPath === 'valores' && (
            <Nosotros subPath="valores" onNavigate={handleNavigate} />
          )}

          {currentPath === 'servicios' && (
            <Servicios onNavigate={handleNavigate} />
          )}

          {currentPath === 'servicios/obras-civiles' && (
            <ServiceDetail slug="obras-civiles" onNavigate={handleNavigate} />
          )}

          {currentPath === 'servicios/obras-civiles-hospitalarias' && (
            <ServiceDetail slug="obras-civiles-hospitalarias" onNavigate={handleNavigate} />
          )}

          {currentPath === 'servicios/obras-electricas' && (
            <ServiceDetail slug="obras-electricas" onNavigate={handleNavigate} />
          )}

          {currentPath === 'servicios/mantenimiento' && (
            <ServiceDetail slug="mantenimiento" onNavigate={handleNavigate} />
          )}

          {currentPath === 'faq' && (
            <FAQ onNavigate={handleNavigate} />
          )}

          {currentPath === 'proyectos' && (
            <Proyectos
              onNavigate={handleNavigate}
              selectedProjectSlug={selectedProjectSlug}
              setSelectedProjectSlug={handleSelectProject}
            />
          )}

          {currentPath === 'contacto' && (
            <Contacto onNavigate={handleNavigate} />
          )}

          {currentPath === 'politica-privacidad' && (
            <Politicas type="privacidad" onNavigate={handleNavigate} />
          )}

          {currentPath === 'politica-datos' && (
            <Politicas type="datos" onNavigate={handleNavigate} />
          )}

          {currentPath === 'mapa-sitio' && (
            <Sitemap onNavigate={handleNavigate} />
          )}

          {currentPath === 'gracias' && (
            <Gracias onNavigate={handleNavigate} />
          )}
        </PageTransition>
      </main>

      {/* Structured corporate Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
