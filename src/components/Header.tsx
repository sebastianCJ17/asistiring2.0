import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, Hammer, ShieldPlus, Zap, Wrench, Phone, FileText } from 'lucide-react';
import { Logo } from './Logo';
import { PageType } from '../types';
import { COLORS } from '../data';

interface HeaderProps {
  currentPath: PageType;
  onNavigate: (path: PageType) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'nosotros' | 'servicios' | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (path: PageType) => {
    onNavigate(path);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="header-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo brand */}
          <div 
            className="cursor-pointer transition-transform duration-200 hover:scale-[1.01]"
            onClick={() => handleLinkClick('inicio')}
            id="header-logo-container"
          >
            <Logo className="h-10 sm:h-12" variant="color" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" id="desktop-menu">
            {/* Inicio */}
            <button
              id="nav-link-inicio"
              onClick={() => handleLinkClick('inicio')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPath === 'inicio'
                  ? 'text-[#02668d] font-semibold'
                  : 'text-gray-700 hover:text-[#02668d] hover:bg-gray-50'
              }`}
            >
              Inicio
            </button>

            {/* Nosotros Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('nosotros')}
              onMouseLeave={() => setActiveDropdown(null)}
              id="nav-dropdown-nosotros-trigger"
            >
              <button
                className={`px-4 py-2 rounded-md text-sm font-medium flex items-center gap-1 transition-colors ${
                  ['nosotros', 'historia', 'mision-vision', 'valores'].some(p => currentPath === p)
                    ? 'text-[#02668d] font-semibold'
                    : 'text-gray-700 hover:text-[#02668d] hover:bg-gray-50'
                }`}
              >
                Nosotros
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
              </button>

              <AnimatePresence>
                {activeDropdown === 'nosotros' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 mt-1 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50"
                  >
                    <button
                      onClick={() => handleLinkClick('nosotros')}
                      className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50/50 hover:text-[#02668d] transition-colors"
                    >
                      <span className="font-semibold block">Nuestra Empresa</span>
                      <span className="text-xs text-gray-500 block mt-0.5">Quiénes somos, nuestra trayectoria y propósito.</span>
                    </button>
                    <div className="border-t border-gray-50 my-1"></div>
                    <button
                      onClick={() => handleLinkClick('historia')}
                      className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50/50 hover:text-[#02668d] transition-colors"
                    >
                      <span className="font-semibold block">Reseña Histórica</span>
                      <span className="text-xs text-gray-500 block mt-0.5">Hitos de crecimiento nacional desde 2014.</span>
                    </button>
                    <button
                      onClick={() => handleLinkClick('mision-vision')}
                      className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50/50 hover:text-[#02668d] transition-colors"
                    >
                      <span className="font-semibold block">Misión y Visión</span>
                      <span className="text-xs text-gray-500 block mt-0.5">Nuestro compromiso de hoy y metas para el 2030.</span>
                    </button>
                    <button
                      onClick={() => handleLinkClick('valores')}
                      className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50/50 hover:text-[#02668d] transition-colors"
                    >
                      <span className="font-semibold block">Valores Corporativos</span>
                      <span className="text-xs text-gray-500 block mt-0.5">Los principios éticos que rigen cada obra.</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Servicios Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('servicios')}
              onMouseLeave={() => setActiveDropdown(null)}
              id="nav-dropdown-servicios-trigger"
            >
              <button
                className={`px-4 py-2 rounded-md text-sm font-medium flex items-center gap-1 transition-colors ${
                  currentPath.startsWith('servicios')
                    ? 'text-[#02668d] font-semibold'
                    : 'text-gray-700 hover:text-[#02668d] hover:bg-gray-50'
                }`}
              >
                Servicios Especializados
                <ChevronDown className="h-4 w-4" />
              </button>

              <AnimatePresence>
                {activeDropdown === 'servicios' && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-1 w-[680px] bg-white rounded-xl shadow-2xl border border-gray-100 p-6 z-50 grid grid-cols-2 gap-4"
                  >
                    <div className="col-span-2 pb-3 mb-2 border-b border-gray-100 flex justify-between items-center">
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Portafolio de Ingeniería</span>
                      <button 
                        onClick={() => handleLinkClick('servicios')} 
                        className="text-xs font-semibold text-[#02668d] hover:text-[#e94e1b] flex items-center gap-0.5 transition-colors"
                      >
                        Ver todos los servicios
                      </button>
                    </div>

                    {/* Obras Civiles */}
                    <button
                      onClick={() => handleLinkClick('servicios/obras-civiles')}
                      className="flex gap-4 p-3 rounded-lg text-left hover:bg-slate-50 transition-colors group"
                    >
                      <div className="p-2 rounded-md bg-blue-50 text-[#02668d] group-hover:bg-[#02668d] group-hover:text-white transition-colors h-fit">
                        <Hammer className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-semibold text-sm text-gray-900 block group-hover:text-[#02668d]">Obras Civiles</span>
                        <span className="text-xs text-gray-500 block mt-1 line-clamp-2">Estructuras en concreto, mampostería, fachadas flotantes y pisos industriales.</span>
                      </div>
                    </button>

                    {/* Obras Hospitalarias */}
                    <button
                      onClick={() => handleLinkClick('servicios/obras-civiles-hospitalarias')}
                      className="flex gap-4 p-3 rounded-lg text-left hover:bg-slate-50 transition-colors group"
                    >
                      <div className="p-2 rounded-md bg-orange-50 text-[#e94e1b] group-hover:bg-[#e94e1b] group-hover:text-white transition-colors h-fit">
                        <ShieldPlus className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-semibold text-sm text-gray-900 block group-hover:text-[#e94e1b]">Obras Hospitalarias</span>
                        <span className="text-xs text-gray-500 block mt-1 line-clamp-2">Adecuaciones médicas quirúrgicas bajo el cumplimiento de la Resol. 465 de 2025.</span>
                      </div>
                    </button>

                    {/* Obras Eléctricas */}
                    <button
                      onClick={() => handleLinkClick('servicios/obras-electricas')}
                      className="flex gap-4 p-3 rounded-lg text-left hover:bg-slate-50 transition-colors group"
                    >
                      <div className="p-2 rounded-md bg-yellow-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-colors h-fit">
                        <Zap className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-semibold text-sm text-gray-900 block group-hover:text-amber-600">Obras Eléctricas y Datos</span>
                        <span className="text-xs text-gray-500 block mt-1 line-clamp-2">Acometidas de media/baja tensión, normas RETIE y cableado estructurado.</span>
                      </div>
                    </button>

                    {/* Mantenimiento */}
                    <button
                      onClick={() => handleLinkClick('servicios/mantenimiento')}
                      className="flex gap-4 p-3 rounded-lg text-left hover:bg-slate-50 transition-colors group"
                    >
                      <div className="p-2 rounded-md bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors h-fit">
                        <Wrench className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-semibold text-sm text-gray-900 block group-hover:text-emerald-600">Mantenimiento Integral</span>
                        <span className="text-xs text-gray-500 block mt-1 line-clamp-2">Mantenimiento preventivo locativo y eléctrico sistemático para activos corporativos.</span>
                      </div>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Proyectos */}
            <button
              id="nav-link-proyectos"
              onClick={() => handleLinkClick('proyectos')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPath === 'proyectos'
                  ? 'text-[#02668d] font-semibold'
                  : 'text-gray-700 hover:text-[#02668d] hover:bg-gray-50'
              }`}
            >
              Proyectos de Éxito
            </button>

            {/* Contacto */}
            <button
              id="nav-link-contacto"
              onClick={() => handleLinkClick('contacto')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPath === 'contacto'
                  ? 'text-[#02668d] font-semibold'
                  : 'text-gray-700 hover:text-[#02668d] hover:bg-gray-50'
              }`}
            >
              Contacto
            </button>
          </nav>

          {/* Right Area: CTA and Mobile Toggle */}
          <div className="flex items-center space-x-4">
            <button
              id="header-cta-button"
              onClick={() => handleLinkClick('contacto')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-bold text-white shadow-lg transition-all duration-300 hover:shadow-xl active:scale-95 bg-gradient-to-r from-[#02668d] to-[#0284b3] hover:from-[#e94e1b] hover:to-[#ec6906]"
            >
              <Phone className="h-4 w-4 mr-2 animate-pulse" />
              Solicitar Asesoría
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-md text-gray-600 hover:text-[#02668d] hover:bg-gray-100 transition-colors focus:outline-none"
              aria-label="Abrir menú"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-b border-gray-100 overflow-hidden shadow-inner"
            id="mobile-menu-drawer"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <button
                onClick={() => handleLinkClick('inicio')}
                className={`w-full text-left px-4 py-2.5 rounded-md text-base font-semibold transition-colors ${
                  currentPath === 'inicio' ? 'bg-blue-50 text-[#02668d]' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Inicio
              </button>

              {/* Nosotros Section */}
              <div className="border-t border-b border-gray-100 my-1 py-1">
                <span className="block px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gray-400">Sobre Nosotros</span>
                <button
                  onClick={() => handleLinkClick('nosotros')}
                  className={`w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPath === 'nosotros' ? 'text-[#02668d] font-bold' : 'text-gray-600 hover:text-[#02668d]'
                  }`}
                >
                  — Quiénes Somos
                </button>
                <button
                  onClick={() => handleLinkClick('historia')}
                  className={`w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPath === 'historia' ? 'text-[#02668d] font-bold' : 'text-gray-600 hover:text-[#02668d]'
                  }`}
                >
                  — Reseña Histórica
                </button>
                <button
                  onClick={() => handleLinkClick('mision-vision')}
                  className={`w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPath === 'mision-vision' ? 'text-[#02668d] font-bold' : 'text-gray-600 hover:text-[#02668d]'
                  }`}
                >
                  — Misión y Visión
                </button>
                <button
                  onClick={() => handleLinkClick('valores')}
                  className={`w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPath === 'valores' ? 'text-[#02668d] font-bold' : 'text-gray-600 hover:text-[#02668d]'
                  }`}
                >
                  — Valores Corporativos
                </button>
              </div>

              {/* Servicios Section */}
              <div className="border-b border-gray-100 pb-2 mb-1">
                <span className="block px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gray-400">Servicios Especializados</span>
                <button
                  onClick={() => handleLinkClick('servicios')}
                  className={`w-full text-left px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
                    currentPath === 'servicios' ? 'text-[#02668d]' : 'text-gray-600 hover:text-[#02668d]'
                  }`}
                >
                  Ver Índice de Servicios
                </button>
                <button
                  onClick={() => handleLinkClick('servicios/obras-civiles')}
                  className="w-full text-left px-4 py-1.5 text-sm font-medium text-gray-600 hover:text-[#02668d] flex items-center gap-2"
                >
                  <Hammer className="h-4 w-4 text-[#02668d]" />
                  Obras Civiles
                </button>
                <button
                  onClick={() => handleLinkClick('servicios/obras-civiles-hospitalarias')}
                  className="w-full text-left px-4 py-1.5 text-sm font-medium text-gray-600 hover:text-[#e94e1b] flex items-center gap-2"
                >
                  <ShieldPlus className="h-4 w-4 text-[#e94e1b]" />
                  Obras Hospitalarias
                </button>
                <button
                  onClick={() => handleLinkClick('servicios/obras-electricas')}
                  className="w-full text-left px-4 py-1.5 text-sm font-medium text-gray-600 hover:text-amber-500 flex items-center gap-2"
                >
                  <Zap className="h-4 w-4 text-amber-500" />
                  Obras Eléctricas y Datos
                </button>
                <button
                  onClick={() => handleLinkClick('servicios/mantenimiento')}
                  className="w-full text-left px-4 py-1.5 text-sm font-medium text-gray-600 hover:text-emerald-500 flex items-center gap-2"
                >
                  <Wrench className="h-4 w-4 text-emerald-500" />
                  Mantenimiento Integral
                </button>
              </div>

              <button
                onClick={() => handleLinkClick('proyectos')}
                className={`w-full text-left px-4 py-2.5 rounded-md text-base font-semibold transition-colors ${
                  currentPath === 'proyectos' ? 'bg-blue-50 text-[#02668d]' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Proyectos de Éxito
              </button>

              <button
                onClick={() => handleLinkClick('contacto')}
                className={`w-full text-left px-4 py-2.5 rounded-md text-base font-semibold transition-colors ${
                  currentPath === 'contacto' ? 'bg-blue-50 text-[#02668d]' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Contacto
              </button>

              <div className="pt-4 px-4">
                <button
                  onClick={() => handleLinkClick('contacto')}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-md text-sm font-bold text-white shadow-md bg-gradient-to-r from-[#02668d] to-[#0284b3] hover:from-[#e94e1b] hover:to-[#ec6906] transition-all"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  +57 322 258 0059
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
