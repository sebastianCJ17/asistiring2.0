import React, { useState } from 'react';
import { PageType, ProjectItem } from '../types';
import { PROJECTS_DATA } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Calendar, 
  MapPin, 
  Tag, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  SlidersHorizontal, 
  Briefcase, 
  HardHat, 
  ShieldCheck, 
  Maximize2, 
  Sparkles,
  Layers,
  X,
  Phone
} from 'lucide-react';

interface ProyectosProps {
  onNavigate: (path: PageType) => void;
  selectedProjectSlug: string | null;
  setSelectedProjectSlug: (slug: string | null) => void;
}

export const Proyectos: React.FC<ProyectosProps> = ({ onNavigate, selectedProjectSlug, setSelectedProjectSlug }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedStatus, setSelectedStatus] = useState<'Todos' | 'Completado' | 'En Ejecución'>('Todos');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const categories = ['Todos', 'Obras Civiles', 'Obras Civiles Hospitalarias', 'Obras Eléctricas', 'Mantenimiento'];

  // Filter projects based on category, status, and search query
  const filteredProjects = PROJECTS_DATA.filter(project => {
    const matchesCategory = selectedCategory === 'Todos' || project.category === selectedCategory;
    const matchesStatus = selectedStatus === 'Todos' || project.status === selectedStatus;
    const matchesSearch = 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      project.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesStatus && matchesSearch;
  });

  // Featured project (usually the first one or latest)
  const featuredProject = PROJECTS_DATA[0];

  const handleOpenDetail = (project: ProjectItem) => {
    setActiveModalProject(project);
    setSelectedProjectSlug(project.slug);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseDetail = () => {
    setActiveModalProject(null);
    setSelectedProjectSlug(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div id="proyectos-portfolio-page" className="bg-[#f8fafc] min-h-screen pb-24 pt-4">
      
      {/* Dynamic Page Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16 sm:py-20 text-left relative overflow-hidden" id="proyectos-banner">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e94e1b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-bold text-[#e94e1b] backdrop-blur-sm">
            <Sparkles className="h-3 w-3 animate-pulse" />
            <span>Portafolio Técnico Homologado</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-none">
            Ingeniería que Transforma <span className="text-[#e94e1b]">Inmuebles</span>
          </h1>
          <p className="text-gray-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            Explore de primera mano los proyectos civiles, adecuaciones de clínicas bajo Resolución 465 de 2025, montajes eléctricos RETIE y planes maestros de mantenimiento que respaldan nuestro sello de calidad técnica.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* Spotlight / Destacado Reciente (Only shown when not searching and on "Todos") */}
        {searchQuery === '' && selectedCategory === 'Todos' && selectedStatus === 'Todos' && featuredProject && (
          <div className="mb-16 bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden text-left grid grid-cols-1 lg:grid-cols-12 gap-0" id="featured-project-spotlight">
            <div className="lg:col-span-5 bg-slate-900 text-white p-8 flex flex-col justify-between relative overflow-hidden min-h-[300px]">
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>
              
              <div className="z-10 space-y-3">
                <span className="px-3 py-1 bg-[#e94e1b] text-white rounded text-[10px] uppercase tracking-wider font-bold inline-block">
                  Proyecto Destacado
                </span>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                  {featuredProject.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed line-clamp-4">
                  {featuredProject.summary}
                </p>
              </div>

              <div className="z-10 pt-6 border-t border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <MapPin className="h-4 w-4 text-[#e94e1b]" />
                  <span>{featuredProject.location}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <Calendar className="h-4 w-4 text-sky-400" />
                  <span>Cliente: <strong className="text-white">{featuredProject.client}</strong></span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-4 text-xs font-bold text-gray-500">
                  <span className="text-[#02668d] uppercase tracking-wider">{featuredProject.category}</span>
                  <span>•</span>
                  <span>Área: {featuredProject.area || 'N/D'}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-emerald-600">
                    <CheckCircle2 className="h-3.5 w-3.5" /> {featuredProject.status}
                  </span>
                </div>

                <div className="space-y-4">
                  <h4 className="font-extrabold text-gray-900 text-sm uppercase tracking-wider border-l-2 border-[#02668d] pl-2.5">
                    Visión Conceptual del Proyecto
                  </h4>
                  <p className="text-xs text-gray-500 italic bg-slate-50 p-4 rounded-xl border border-slate-100/50">
                    "{featuredProject.placeholderImageDescription}."
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {featuredProject.scopePoints.slice(0, 2).map((pt, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-gray-600">
                      <span className="p-1 rounded bg-blue-50 text-[#02668d] font-bold shrink-0 mt-0.5">✓</span>
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleOpenDetail(featuredProject)}
                className="w-fit inline-flex items-center justify-center px-6 py-3 rounded-xl text-xs font-bold text-white shadow-md hover:shadow-lg active:scale-95 bg-[#02668d] hover:bg-[#e94e1b] transition-all gap-1.5 self-start"
              >
                Ver Ficha Técnica Completa
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Filters and Search Panel */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-6 mb-12 text-left" id="proyectos-filters-panel">
          
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative w-full lg:max-w-md flex items-center gap-3 bg-slate-50 px-4 py-3 rounded-xl border border-slate-200/60">
              <Search className="h-5 w-5 text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Buscar por palabra clave, cliente o ciudad..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs text-gray-700 bg-transparent border-0 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-bold text-gray-400 hover:text-gray-700"
                >
                  Limpiar
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
              <span className="text-xs font-bold text-gray-400 flex items-center gap-1.5 mr-2">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Estado de Obra:
              </span>
              {(['Todos', 'Completado', 'En Ejecución'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedStatus(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedStatus === st
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-50 text-gray-600 hover:bg-slate-100 border border-slate-200/40'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Categories Selector Tabs */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 block">Filtrar por Especialidad Técnica:</span>
            <div className="flex flex-wrap gap-2 py-1" id="proyectos-category-tabs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#02668d] text-white shadow-sm'
                      : 'bg-white text-gray-600 hover:bg-slate-100 border border-gray-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Portfolio Dynamic Grid - Bento & Timeline Inspired Cards */}
        <div className="space-y-6" id="portfolio-grid-section">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 text-left">
              Obras y Soluciones Ejecutadas ({filteredProjects.length})
            </h3>
            {filteredProjects.length > 0 && (
              <span className="text-xs font-semibold text-gray-400">
                Mostrando {filteredProjects.length} de {PROJECTS_DATA.length} proyectos
              </span>
            )}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.slug}
                  onClick={() => handleOpenDetail(project)}
                  className="group bg-white rounded-3xl border border-gray-100 shadow-sm cursor-pointer hover:shadow-xl hover:border-[#02668d]/30 transition-all duration-300 overflow-hidden text-left flex flex-col h-full justify-between"
                >
                  <div>
                    {/* Visual Card representation showing mock details */}
                    <div className="bg-slate-900 p-6 text-white relative aspect-[16/9] flex flex-col justify-between overflow-hidden">
                      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                      
                      <div className="flex justify-between items-start z-10">
                        <span className="px-2.5 py-1 bg-white/10 rounded text-[9px] uppercase tracking-wider font-extrabold backdrop-blur-sm">
                          {project.category}
                        </span>
                        <span className={`px-2.5 py-1 rounded text-[9px] uppercase tracking-wider font-extrabold shadow-sm ${
                          project.status === 'Completado' 
                            ? 'bg-emerald-500/90 text-white' 
                            : 'bg-amber-500/90 text-white'
                        }`}>
                          {project.status}
                        </span>
                      </div>

                      <div className="bg-slate-950/80 p-3 rounded-xl border border-white/5 z-10">
                        <span className="text-[8px] uppercase font-black text-gray-400 block mb-0.5">Mock Visual del Sitio:</span>
                        <p className="text-[10px] text-gray-300 italic line-clamp-2 leading-relaxed">
                          "{project.placeholderImageDescription}"
                        </p>
                      </div>
                    </div>

                    {/* Metadata text */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between text-[11px] font-bold text-gray-400">
                        <span className="text-[#02668d] uppercase tracking-wide">{project.category}</span>
                        <span>{project.date}</span>
                      </div>

                      <h4 className="text-lg font-bold text-gray-900 group-hover:text-[#02668d] transition-colors leading-snug">
                        {project.title}
                      </h4>

                      <p className="text-gray-600 text-xs leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>

                      <div className="pt-2 flex flex-wrap gap-y-1 gap-x-3 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-gray-400" />
                          <span>{project.location}</span>
                        </div>
                        {project.area && (
                          <div className="flex items-center gap-1">
                            <Layers className="h-3.5 w-3.5 text-gray-400" />
                            <span>{project.area}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#e94e1b] flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                      Ver Ficha Técnica
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[10px] font-semibold text-gray-400">
                      Cliente: {project.client.split(' - ')[0]}
                    </span>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl text-center text-gray-500 border border-gray-100 shadow-sm max-w-lg mx-auto">
              <Briefcase className="h-10 w-10 text-gray-300 mx-auto mb-4" />
              <p className="font-bold text-gray-700">No se encontraron proyectos</p>
              <p className="text-xs text-gray-400 mt-1">Pruebe limpiando los filtros de especialidad o cambiando el término de búsqueda.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('Todos'); setSelectedStatus('Todos'); }} 
                className="mt-4 px-4 py-2 bg-[#02668d] text-white rounded-lg text-xs font-bold"
              >
                Mostrar todos los proyectos
              </button>
            </div>
          )}
        </div>

        {/* Global technical capabilities grid */}
        <div className="mt-24 bg-slate-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden" id="proyectos-capability-showcase">
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
          
          <div className="relative z-10 max-w-3xl text-left space-y-6">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Garantía Corporativa de Obra</span>
            <h3 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Diseño sismorresistente NSR-10, Habilitación en Salud y Dictamen RETIE sin fisuras.
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              En cada una de nuestras obras y proyectos civiles, cumplimos estrictamente con las normativas colombianas vigentes para mitigar riesgos legales, asegurar la viabilidad de su inversión y proteger la integridad de las personas.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              <div className="space-y-2">
                <div className="p-2.5 bg-white/10 w-fit rounded-lg text-[#e94e1b]">
                  <HardHat className="h-5 w-5" />
                </div>
                <h5 className="font-bold text-sm">Respaldo Civil NSR-10</h5>
                <p className="text-xs text-gray-400">Estructuras calculadas con factores de seguridad rigurosos y materiales de concreto ensayados en laboratorio.</p>
              </div>

              <div className="space-y-2">
                <div className="p-2.5 bg-white/10 w-fit rounded-lg text-sky-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h5 className="font-bold text-sm">Habilitación en Salud</h5>
                <p className="text-xs text-gray-400">Procesos de adecuaciones físicas asépticas conforme a la Resolución 465 de 2025 de habilitación.</p>
              </div>

              <div className="space-y-2">
                <div className="p-2.5 bg-white/10 w-fit rounded-lg text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h5 className="font-bold text-sm">Dictamen RETIE</h5>
                <p className="text-xs text-gray-400">Garantía técnica de aprobación en inspección RETIE con memorias firmadas por ingenieros matriculados.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* DETAILED PROJECT MODAL VIEW (Top premium design) */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto" id="project-detail-modal">
            
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseDetail}
              className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm"
            />

            {/* Modal container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-10 max-h-[90vh] flex flex-col text-left"
            >
              
              {/* Modal header row */}
              <div className="bg-slate-900 text-white p-6 sm:p-8 relative shrink-0">
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                <button
                  onClick={handleCloseDetail}
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all focus:outline-none"
                  aria-label="Cerrar modal"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="relative z-10 space-y-3 pr-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="px-2.5 py-1 bg-[#e94e1b] text-white rounded text-[9px] uppercase tracking-wider">
                      {activeModalProject.category}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" /> {activeModalProject.status}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="text-sky-300">{activeModalProject.date}</span>
                  </div>

                  <h3 className="text-xl sm:text-3xl font-black tracking-tight leading-tight">
                    {activeModalProject.title}
                  </h3>

                  <p className="text-gray-300 text-xs sm:text-sm">
                    Cliente Corporativo: <strong className="text-white font-semibold">{activeModalProject.client}</strong>
                  </p>
                </div>
              </div>

              {/* Scrollable content body */}
              <div className="p-6 sm:p-10 overflow-y-auto space-y-8 flex-1">
                
                {/* Meta details grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-200/50">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400">Ubicación</span>
                    <span className="text-xs sm:text-sm font-bold text-gray-800 flex items-center gap-1 mt-0.5">
                      <MapPin className="h-4 w-4 text-[#e94e1b] shrink-0" />
                      {activeModalProject.location}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400">Especialidad</span>
                    <span className="text-xs sm:text-sm font-bold text-[#02668d] mt-0.5 block truncate">
                      {activeModalProject.category}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400">Área de Trabajo</span>
                    <span className="text-xs sm:text-sm font-bold text-gray-800 flex items-center gap-1 mt-0.5">
                      <Layers className="h-4 w-4 text-emerald-500 shrink-0" />
                      {activeModalProject.area || 'N/A'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400">Cumplimiento Legal</span>
                    <span className="text-xs sm:text-sm font-bold text-emerald-600 flex items-center gap-1 mt-0.5">
                      <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                      Conforme al 100%
                    </span>
                  </div>
                </div>

                {/* Conceptual visualization display */}
                <div className="bg-slate-900 rounded-2xl p-6 text-white relative aspect-[16/9] sm:aspect-[21/9] flex flex-col justify-end">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                  <div className="z-10 bg-slate-950/85 p-4 rounded-xl border border-white/10">
                    <span className="text-[10px] uppercase font-black text-[#e94e1b] block">Visualización Técnica Recomendada:</span>
                    <p className="text-[11px] sm:text-xs text-gray-300 mt-1 italic leading-relaxed">
                      "{activeModalProject.placeholderImageDescription}."
                    </p>
                  </div>
                </div>

                {/* The Challenge, Solution, Impact columns (Premium) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  <div className="p-5 rounded-2xl bg-red-50/50 border border-red-100/80 space-y-2">
                    <span className="text-[10px] font-black uppercase text-red-600 tracking-wider">01. El Reto Técnico</span>
                    <h5 className="font-bold text-gray-900 text-sm">¿Cuál era la dificultad?</h5>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {activeModalProject.challenge}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-100/80 space-y-2">
                    <span className="text-[10px] font-black uppercase text-[#02668d] tracking-wider">02. La Solución Aplicada</span>
                    <h5 className="font-bold text-gray-900 text-sm">Ingeniería en Acción</h5>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {activeModalProject.solution}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100/80 space-y-2">
                    <span className="text-[10px] font-black uppercase text-emerald-700 tracking-wider">03. Impacto y Resultado</span>
                    <h5 className="font-bold text-gray-900 text-sm">Valor Entregado</h5>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {activeModalProject.impact}
                    </p>
                  </div>

                </div>

                {/* Scope of Work Points */}
                <div className="space-y-4 pt-2">
                  <h4 className="font-black text-gray-900 text-base tracking-tight border-l-4 border-[#02668d] pl-3">
                    Alcance Detallado de la Obra
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeModalProject.scopePoints.map((pt, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-white border border-gray-100 shadow-sm rounded-xl">
                        <span className="w-5 h-5 rounded-full bg-blue-50 text-[#02668d] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span className="text-xs text-gray-700 leading-relaxed">
                          {pt}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Partners and Materials used */}
                <div className="space-y-4 pt-2">
                  <h4 className="font-black text-gray-900 text-sm uppercase tracking-wider">
                    Marcas Homologadas y Materiales Empleados
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalProject.partnersUsed.map((partner) => (
                      <span key={partner} className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-gray-700 font-bold text-xs rounded-lg transition-colors">
                        🛡️ {partner}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action CTA inside modal */}
                <div className="bg-gradient-to-r from-[#02668d] to-[#014159] p-6 sm:p-8 rounded-2xl text-white text-left space-y-3 shadow-md mt-6">
                  <span className="text-xs uppercase tracking-widest font-black text-[#e94e1b] block">Consultoría y Cotización</span>
                  <h5 className="text-lg font-extrabold">¿Desea estructurar un proyecto de igual envergadura?</h5>
                  <p className="text-blue-100 text-xs leading-relaxed max-w-2xl">
                    Agende una visita técnica para que nuestros directores comerciales evalúen las condiciones físicas de su inmueble u obra, y estructuren un anteproyecto completo sin costo.
                  </p>
                  <button
                    onClick={() => {
                      handleCloseDetail();
                      onNavigate('contacto');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-6 py-2.5 bg-[#e94e1b] hover:bg-[#ec6906] text-white rounded-xl font-bold text-xs transition-all shadow-md inline-flex items-center gap-1.5"
                  >
                    <Phone className="h-4 w-4" />
                    Solicitar Diagnóstico Técnico para Proyecto
                  </button>
                </div>

              </div>

              {/* Modal footer row */}
              <div className="bg-slate-50 px-6 py-4 border-t border-slate-150 shrink-0 flex justify-end gap-3">
                <button
                  onClick={handleCloseDetail}
                  className="px-5 py-2 bg-white hover:bg-slate-100 border border-slate-200 text-gray-700 font-bold text-xs rounded-xl transition-all"
                >
                  Cerrar Ficha
                </button>
              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
