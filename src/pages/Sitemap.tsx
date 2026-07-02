import React from 'react';
import { PageType } from '../types';
import { SERVICES_DATA, PROJECTS_DATA } from '../data';
import { Map, ArrowRight, Home, Users, Hammer, BookOpen, Mail, Shield, HelpCircle } from 'lucide-react';

interface SitemapProps {
  onNavigate: (path: PageType) => void;
}

export const Sitemap: React.FC<SitemapProps> = ({ onNavigate }) => {
  const sitemapStructure = [
    {
      title: 'Inicio y Presentación',
      icon: Home,
      links: [
        { label: 'Portada Principal / Home', path: 'inicio' as PageType }
      ]
    },
    {
      title: 'Sobre la Organización',
      icon: Users,
      links: [
        { label: 'Nosotros: Quiénes Somos', path: 'nosotros' as PageType },
        { label: 'Reseña Histórica', path: 'historia' as PageType },
        { label: 'Misión y Visión Corporativa', path: 'mision-vision' as PageType },
        { label: 'Valores y Código Ético', path: 'valores' as PageType }
      ]
    },
    {
      title: 'Portafolio Especializado de Servicios',
      icon: Hammer,
      links: [
        { label: 'Índice General de Servicios', path: 'servicios' as PageType },
        ...SERVICES_DATA.map(s => ({
          label: `Servicio: ${s.title}`,
          path: `servicios/${s.slug}` as PageType
        }))
      ]
    },
    {
      title: 'Proyectos y Ayuda',
      icon: BookOpen,
      links: [
        { label: 'Proyectos de Éxito', path: 'proyectos' as PageType },
        { label: 'Preguntas Frecuentes (FAQ)', path: 'faq' as PageType }
      ]
    },
    {
      title: 'Atención Comercial y Legal',
      icon: Mail,
      links: [
        { label: 'Contacto y Asesorías', path: 'contacto' as PageType },
        { label: 'Política de Privacidad', path: 'politica-privacidad' as PageType },
        { label: 'Tratamiento de Datos Personales', path: 'politica-datos' as PageType }
      ]
    }
  ];

  const handleLinkClick = (path: PageType) => {
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="sitemap-page" className="bg-slate-50 min-h-screen pb-24 text-left">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16 text-center relative overflow-hidden" id="sitemap-banner">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e94e1b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 justify-center mb-2">
            <Map className="h-6 w-6 text-[#e94e1b]" />
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Navegación Técnica</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Mapa del Sitio Corporativo
          </h1>
          <p className="text-gray-300 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed mt-2">
            Estructura arquitectónica y árbol de directorios de Asistir Ingeniería. Haga clic en cualquier nodo de navegación para saltar de forma inmediata a la página de destino.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="sitemap-grid">
          {sitemapStructure.map((section, idx) => {
            const SectionIcon = section.icon;
            
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4 hover:shadow hover:border-gray-200 transition-all"
              >
                <div className="flex items-center gap-2.5 text-gray-900 font-bold text-base border-b border-gray-100 pb-3">
                  <div className="p-2 bg-blue-50 text-[#02668d] rounded-lg">
                    <SectionIcon className="h-5 w-5" />
                  </div>
                  <span>{section.title}</span>
                </div>

                <ul className="space-y-3">
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <button
                        onClick={() => handleLinkClick(link.path)}
                        className="w-full text-left text-sm text-gray-600 hover:text-[#e94e1b] flex items-center justify-between group transition-colors"
                      >
                        <span className="truncate pr-2 font-medium">{link.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#e94e1b] shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Sitemap Elementor reference for WordPress compatibility, as requested */}
        <div className="bg-slate-900 text-white p-8 rounded-3xl mt-16 text-left border border-white/5 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 text-gray-300 text-xs font-bold rounded-full">
            <Shield className="h-3.5 w-3.5 text-[#02668d]" />
            <span>Desarrollo Compatible con WordPress & Elementor Pro</span>
          </div>
          <h4 className="text-lg font-bold">Arquitectura Visual Totalmente Adaptable</h4>
          <p className="text-xs text-gray-400 leading-relaxed">
            La jerarquía visual construida en este sitio web ha sido estructurada de forma modular, permitiendo trasplantar de manera directa cada contenedor y tarjeta (Loops, Containers y Flexbox) a plantillas globales de Elementor Pro (Theme Builder), utilizando etiquetas dinámicas para campos personalizados y metadatos SEO.
          </p>
        </div>

      </div>

    </div>
  );
};
