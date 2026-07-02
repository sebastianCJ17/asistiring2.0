import React from 'react';
import { Logo } from './Logo';
import { PageType } from '../types';
import { Mail, Phone, MapPin, Instagram, Facebook, ArrowRight, ShieldCheck, Map } from 'lucide-react';
import { COMPANY_INFO, TEAM_DIRECTORY } from '../data';

interface FooterProps {
  onNavigate: (path: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (path: PageType) => {
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-section" className="bg-[#111827] text-gray-300 pt-16 pb-8 border-t-4 border-[#e94e1b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner de Conversión Premium en el Footer */}
        <div className="bg-gradient-to-r from-[#02668d] to-[#01435d] rounded-2xl p-8 sm:p-12 shadow-2xl mb-16 flex flex-col md:flex-row items-center justify-between gap-8 border border-white/5" id="footer-cta-banner">
          <div className="text-left max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              ¿Listo para iniciar su próximo proyecto de infraestructura?
            </h3>
            <p className="text-blue-100 mt-3 text-sm sm:text-base leading-relaxed">
              Consiga una propuesta técnico-económica integral estructurada por nuestros especialistas técnicos de manera ágil y sin costo.
            </p>
          </div>
          <button
            onClick={() => handleLinkClick('contacto')}
            className="shrink-0 bg-white text-[#02668d] hover:bg-[#e94e1b] hover:text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 flex items-center gap-2 group text-sm sm:text-base"
          >
            Hablar con un Especialista
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-gray-800" id="footer-links-grid">
          
          {/* Columna 1: Branding y Redes */}
          <div className="flex flex-col space-y-6">
            <div className="cursor-pointer" onClick={() => handleLinkClick('inicio')}>
              <Logo className="h-11" variant="white" />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Soluciones integrales de ingeniería civil, hospitalaria, obras eléctricas y de telecomunicaciones en toda Colombia. Comprometidos con el desarrollo seguro y oportuno de sus proyectos desde 2014.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://www.instagram.com/asistir.ingenieria"
                target="_blank"
                rel="noreferrer noopener"
                className="p-2.5 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-[#e94e1b] transition-all duration-300"
                aria-label="Instagram Asistir Ingeniería"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/Asistir ingeniería Colombia"
                target="_blank"
                rel="noreferrer noopener"
                className="p-2.5 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-blue-600 transition-all duration-300"
                aria-label="Facebook Asistir Ingeniería"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Columna 2: Servicios Especializados */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest border-l-2 border-[#e94e1b] pl-3">
              Servicios
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleLinkClick('servicios/obras-civiles')}
                  className="hover:text-white text-gray-400 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 bg-[#e94e1b] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200"></span>
                  Obras Civiles
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('servicios/obras-civiles-hospitalarias')}
                  className="hover:text-white text-gray-400 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 bg-[#e94e1b] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200"></span>
                  Obras Civiles Hospitalarias
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('servicios/obras-electricas')}
                  className="hover:text-white text-gray-400 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 bg-[#e94e1b] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200"></span>
                  Obras Eléctricas y de Datos
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('servicios/mantenimiento')}
                  className="hover:text-white text-gray-400 transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 bg-[#e94e1b] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200"></span>
                  Mantenimiento de Inmuebles
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('servicios')}
                  className="text-[#e94e1b] font-semibold hover:underline mt-2 flex items-center gap-1"
                >
                  Portafolio Completo →
                </button>
              </li>
            </ul>
          </div>

          {/* Columna 3: Enlaces de Interés */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest border-l-2 border-[#02668d] pl-3">
              Corporativo
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleLinkClick('nosotros')}
                  className="hover:text-white text-gray-400 transition-colors"
                >
                  ¿Quiénes Somos?
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('historia')}
                  className="hover:text-white text-gray-400 transition-colors"
                >
                  Reseña Histórica
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('mision-vision')}
                  className="hover:text-white text-gray-400 transition-colors"
                >
                  Misión y Visión
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('valores')}
                  className="hover:text-white text-gray-400 transition-colors"
                >
                  Valores Corporativos
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('proyectos')}
                  className="hover:text-white text-gray-400 transition-colors"
                >
                  Proyectos de Éxito
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('mapa-sitio')}
                  className="hover:text-white text-[#02668d] font-semibold transition-colors flex items-center gap-1.5"
                >
                  <Map className="h-4 w-4" />
                  Mapa del Sitio
                </button>
              </li>
            </ul>
          </div>

          {/* Columna 4: Datos de Contacto Directos */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest border-l-2 border-[#e94e1b] pl-3">
              Contacto Nacional
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <Phone className="h-5 w-5 text-[#e94e1b] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-bold uppercase text-gray-500">Comercial Nacional</span>
                  <a href="tel:+573222580059" className="hover:text-white font-semibold block mt-0.5">
                    +57 322 2580059
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-5 w-5 text-[#02668d] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-bold uppercase text-gray-500">Correo Electrónico</span>
                  <a href="mailto:comercial@asistiringenieria.com" className="hover:text-white break-all block mt-0.5 font-medium">
                    comercial@asistiringenieria.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-bold uppercase text-gray-500">Sede Principal Occidente</span>
                  <span className="block text-xs mt-0.5 text-gray-400">Cali, Valle del Cauca, Colombia</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-bold uppercase text-gray-500">Sede Regional Eje Cafetero</span>
                  <span className="block text-xs mt-0.5 text-gray-400">Dosquebradas, Risaralda, Colombia</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Políticas y Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.legalName}. Todos los derechos reservados.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center md:justify-end">
            <button
              onClick={() => handleLinkClick('politica-privacidad')}
              className="hover:text-white transition-colors"
            >
              Política de Privacidad
            </button>
            <span>•</span>
            <button
              onClick={() => handleLinkClick('politica-datos')}
              className="hover:text-white transition-colors"
            >
              Tratamiento de Datos
            </button>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-[#02668d]" />
              Alineado con Elementor Pro
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
