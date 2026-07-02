import React from 'react';
import { PageType } from '../types';
import { HISTORY_MILESTONES, CORPORATE_VALUES, COMPANY_INFO, TEAM_DIRECTORY } from '../data';
import { Shield, Target, Award, Users, BookOpen, Clock, Calendar, CheckCircle2, User, Phone, Mail } from 'lucide-react';

interface NosotrosProps {
  subPath: 'nosotros' | 'historia' | 'mision-vision' | 'valores';
  onNavigate: (path: PageType) => void;
}

export const Nosotros: React.FC<NosotrosProps> = ({ subPath, onNavigate }) => {
  const tabs = [
    { id: 'nosotros', label: 'Quiénes Somos', icon: Users },
    { id: 'historia', label: 'Historia', icon: BookOpen },
    { id: 'mision-vision', label: 'Misión y Visión', icon: Target },
    { id: 'valores', label: 'Valores Corporativos', icon: Shield },
  ];

  return (
    <div id="nosotros-page" className="bg-slate-50 min-h-screen pb-24">
      
      {/* Visual Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16 sm:py-24 text-center relative overflow-hidden" id="nosotros-banner">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e94e1b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Institucional</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white" id="nosotros-main-title">
            {subPath === 'nosotros' && 'Quiénes Somos'}
            {subPath === 'historia' && 'Reseña Histórica'}
            {subPath === 'mision-vision' && 'Misión y Visión'}
            {subPath === 'valores' && 'Valores Corporativos'}
          </h1>
          <p className="text-gray-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            Conozca la trayectoria, visión de futuro y principios éticos de Asistir Ingeniería, construyendo país y garantizando continuidad operativa desde 2014.
          </p>
        </div>
      </div>

      {/* Interactive Tabs Selector */}
      <div className="bg-white border-b border-gray-200 sticky top-[72px] z-40 shadow-sm" id="nosotros-tabs-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 sm:space-x-4 overflow-x-auto py-3 no-scrollbar scroll-smooth">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = subPath === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => onNavigate(tab.id as PageType)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#02668d] text-white shadow-md'
                      : 'bg-slate-100 text-gray-600 hover:bg-slate-200 hover:text-gray-900'
                  }`}
                >
                  <TabIcon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* RENDER DYNAMIC CONTENT BASED ON ACTIVE SUBPATH */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12" id="nosotros-content-container">
        
        {/* SUBPATH 1: QUIÉNES SOMOS (GENERAL COMPANY REVIEW) */}
        {subPath === 'nosotros' && (
          <div className="space-y-16 animate-fadeIn" id="nosotros-about-view">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-left">
                <span className="text-xs uppercase tracking-widest font-extrabold text-[#02668d] block">Trayectoria Institucional</span>
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight leading-snug">
                  Soluciones Integrales para la Continuidad de su Organización
                </h2>
                <p className="text-gray-600 leading-relaxed text-base">
                  Somos una organización colombiana conformada por un equipo multidisciplinario altamente calificado que brinda soluciones integrales en el desarrollo de obras civiles, eléctricas, redes de comunicación y metalmecánica.
                </p>
                <p className="text-gray-600 leading-relaxed text-base">
                  Nuestra gestión se fundamenta sobre tres pilares inquebrantables: **calidad técnica, eficiencia de recursos y seguridad operativa**. Acompañamos a nuestros clientes corporativos desde la etapa de diseño y factibilidad legal hasta la entrega llave en mano y el mantenimiento de por vida de sus activos.
                </p>

                <div className="p-5 bg-[#02668d]/5 border border-[#02668d]/10 rounded-xl">
                  <p className="text-sm text-gray-700 italic leading-relaxed">
                    "Para Asistir Ingeniería es fundamental poder brindar respuestas oportunas, eficientes y seguras, de manera que nuestros clientes puedan enfocarse enteramente en el core de sus negocios."
                  </p>
                  <span className="block text-xs font-bold uppercase tracking-wider text-gray-500 mt-3">— Luis Fernando Soto, Fundador</span>
                </div>
              </div>

              {/* Graphical Card Visualizer */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3 uppercase tracking-wider text-left">
                  Cobertura y Alcance Técnico
                </h3>
                
                <div className="space-y-4 text-left">
                  <div className="flex gap-4 items-start">
                    <div className="p-2.5 rounded-lg bg-orange-50 text-[#e94e1b] shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-bold text-sm text-gray-900">Operación Oportuna y Segura</span>
                      <p className="text-xs text-gray-500 mt-1">Modelos de respuesta y planificación logística optimizada para minimizar interrupciones.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="p-2.5 rounded-lg bg-blue-50 text-[#02668d] shrink-0">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-bold text-sm text-gray-900">Equipo Altamente Capacitado</span>
                      <p className="text-xs text-gray-500 mt-1">Ingenieros, tecnólogos y técnicos certificados para trabajo en alturas y entornos de riesgo.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-bold text-sm text-gray-900">Proyectos 100% Homologados</span>
                      <p className="text-xs text-gray-500 mt-1">Trazabilidad absoluta de materiales con fabricantes de prestigio nacional e internacional.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl text-left border border-gray-200">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">Ubicación de Imagen Premium sugerida:</span>
                  <p className="text-[11px] text-gray-600 mt-1 italic leading-relaxed">
                    "Fotografía de plano medio mostrando al equipo directivo de Asistir Ingeniería en una mesa de reuniones revisando planos de obra civil con cascos protectores, reflejando profesionalismo y análisis técnico."
                  </p>
                </div>
              </div>
            </div>

            {/* DIRECTORES DE PROYECTO (EQUIPO REAL) */}
            <div className="space-y-8 pt-10 border-t border-gray-200/60" id="team-section">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Nuestro Equipo Directivo</span>
                <h3 className="text-2xl sm:text-3xl font-black text-gray-900">Compromiso y Liderazgo Humano</h3>
                <p className="text-sm text-gray-500">
                  Profesionales expertos comprometidos en gestionar y dar solución a cada uno de sus requerimientos.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {TEAM_DIRECTORY.map((member, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between text-left group hover:border-[#02668d]/30 hover:shadow-md transition-all">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center border border-gray-200">
                        <User className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="font-extrabold text-gray-900 text-base block">{member.name}</span>
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mt-0.5">{member.role}</span>
                        <span className="inline-block text-[10px] bg-slate-100 text-gray-600 px-2 py-0.5 rounded-full mt-2 font-medium">
                          Región: {member.region}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-gray-100 space-y-2 text-xs">
                      <a href={`tel:${member.phone}`} className="flex items-center gap-1.5 text-gray-600 hover:text-[#e94e1b] font-medium">
                        <Phone className="h-3.5 w-3.5 text-[#e94e1b]" />
                        {member.phone}
                      </a>
                      <a href={`mailto:${member.email}`} className="flex items-center gap-1.5 text-gray-600 hover:text-[#02668d] break-all font-medium">
                        <Mail className="h-3.5 w-3.5 text-[#02668d]" />
                        {member.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SUBPATH 2: RESEÑA HISTÓRICA */}
        {subPath === 'historia' && (
          <div className="max-w-4xl mx-auto space-y-12 animate-fadeIn" id="nosotros-history-view">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
              <span className="text-xs uppercase tracking-widest font-extrabold text-[#02668d] block">Nuestra Trayectoria</span>
              <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Hitos de Crecimiento Sostenible</h2>
              <p className="text-sm text-gray-500">
                Desde nuestros orígenes en el Eje Cafetero hasta consolidarnos como un referente técnico de infraestructura de envergadura nacional.
              </p>
            </div>

            {/* Vertical Timeline */}
            <div className="relative border-l-2 border-[#02668d] ml-4 md:ml-32 space-y-12 py-4">
              {HISTORY_MILESTONES.map((milestone, idx) => (
                <div key={idx} className="relative pl-8 md:pl-12 group">
                  {/* Circle Indicator on timeline */}
                  <div className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-white border-4 border-[#02668d] group-hover:border-[#e94e1b] transition-colors duration-200 z-10 shadow"></div>
                  
                  {/* Year tag positioned on the left for desktop */}
                  <div className="hidden md:block absolute -left-36 top-1 text-right w-24">
                    <span className="text-2xl font-black text-[#e94e1b] tracking-tight">{milestone.year}</span>
                    <span className="block h-0.5 bg-[#e94e1b] w-12 ml-auto mt-1"></span>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-left space-y-2 group-hover:shadow transition-all">
                    {/* Year tag block for mobile */}
                    <span className="inline-block md:hidden text-lg font-black text-[#e94e1b] mb-1">
                      {milestone.year}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#02668d] transition-colors">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pivot block banner */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 rounded-2xl text-left text-white border border-white/5 shadow-xl mt-16 space-y-4">
              <div className="inline-block px-3 py-1 bg-[#e94e1b] text-[10px] font-bold uppercase rounded">
                Evolución Estratégica 2024
              </div>
              <h4 className="text-xl font-bold">Un nuevo enfoque hacia la Construcción Integral</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Durante el 2024, orientamos estratégicamente nuestra operación principal hacia el desarrollo llave en mano de obras civiles de gran escala, como la edificación campestre en Dosquebradas (ejecutando diseño, planificación, acabados de lujo, urbanismo y jardinería integral), dejando el mantenimiento locativo como un proceso de valor agregado complementario para clientes de largo plazo.
              </p>
            </div>
          </div>
        )}

        {/* SUBPATH 3: MISIÓN Y VISIÓN */}
        {subPath === 'mision-vision' && (
          <div className="space-y-12 animate-fadeIn" id="nosotros-mision-view">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Misión Card */}
              <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm text-left flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#02668d]/5 rounded-bl-full flex items-center justify-center">
                  <Target className="h-6 w-6 text-[#02668d] opacity-50" />
                </div>
                <div className="space-y-6">
                  <span className="text-xs uppercase tracking-widest font-extrabold text-[#02668d] block">Propósito Social</span>
                  <h2 className="text-3xl font-black text-gray-900 tracking-tight">Nuestra Misión</h2>
                  <p className="text-gray-600 text-base leading-relaxed">
                    Aportar al crecimiento y garantizar la continuidad de las organizaciones en el territorio nacional a través de soluciones integrales en proyectos de obras civiles, eléctricos, redes de comunicaciones y metalmecánicas con procedimientos eficientes y seguros.
                  </p>
                  <p className="text-gray-600 text-base leading-relaxed">
                    Buscamos el mejoramiento continuo y la maximización de valor de la empresa, permitiendo que nuestros clientes dediquen su valioso esfuerzo exclusivamente a la razón de ser de su negocio.
                  </p>
                </div>
                <div className="pt-8 border-t border-gray-50 mt-8 text-xs font-bold uppercase tracking-wider text-gray-400">
                  Asistir Ingeniería S.A.S.
                </div>
              </div>

              {/* Visión Card */}
              <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm text-left flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#e94e1b]/5 rounded-bl-full flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-[#e94e1b] opacity-50" />
                </div>
                <div className="space-y-6">
                  <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Horizonte 2030</span>
                  <h2 className="text-3xl font-black text-gray-900 tracking-tight">Nuestra Visión</h2>
                  <p className="text-gray-600 text-base leading-relaxed">
                    Para el año 2030, consolidarnos como una organización líder y reconocida a nivel nacional por la excelencia en el desarrollo de proyectos de obras civiles, eléctricas y metalmecánicas.
                  </p>
                  <p className="text-gray-600 text-base leading-relaxed">
                    Nos distinguiremos en el mercado nacional por nuestra capacidad de ofrecer soluciones integrales, oportunas y eficientes, generando absoluta confianza, sostenibilidad y valor para nuestros clientes, colaboradores y aliados estratégicos.
                  </p>
                </div>
                <div className="pt-8 border-t border-gray-50 mt-8 text-xs font-bold uppercase tracking-wider text-[#e94e1b]">
                  Liderazgo e Innovación Nacional
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SUBPATH 4: VALORES CORPORATIVOS */}
        {subPath === 'valores' && (
          <div className="space-y-12 animate-fadeIn" id="nosotros-valores-view">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs uppercase tracking-widest font-extrabold text-[#02668d] block">Nuestra Ética de Trabajo</span>
              <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Valores Corporativos</h2>
              <p className="text-sm text-gray-500">
                Los principios inquebrantables que definen la calidad técnica, conducta humana y seguridad en cada una de nuestras obras físicas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {CORPORATE_VALUES.map((val) => (
                <div key={val.title} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-left flex flex-col justify-between group hover:shadow-lg hover:border-gray-200 transition-all">
                  <div className="space-y-4">
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#02668d] bg-blue-50 px-2.5 py-1 rounded-full">
                      {val.badge}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#e94e1b] transition-colors">
                      {val.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
