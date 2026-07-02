import React from 'react';
import { PageType } from '../types';
import { SERVICES_DATA, STRATEGIC_PARTNERS } from '../data';
import { Hammer, ShieldPlus, Zap, Wrench, ArrowRight, ShieldCheck, Award, ThumbsUp, Building, ArrowUpRight } from 'lucide-react';

interface InicioProps {
  onNavigate: (path: PageType) => void;
}

export const Inicio: React.FC<InicioProps> = ({ onNavigate }) => {
  const stats = [
    { value: '12+', label: 'Años de Experiencia', desc: 'Iniciando operaciones firmes desde 2014' },
    { value: '500+', label: 'Obras y Adecuaciones', desc: 'Ejecutadas con rigurosa precisión técnica' },
    { value: '100%', label: 'Certificaciones RETIE', desc: 'Garantía absoluta de seguridad y norma' },
    { value: 'Resol. 465', label: 'Habilitación en Salud', desc: 'Líderes en adecuaciones hospitalarias' }
  ];

  const featuredClients = [
    { name: 'Christus Sinergia Salud', segment: 'Salud' },
    { name: 'Grupo Coomeva', segment: 'Empresarial' },
    { name: 'Suzuki Colombia', segment: 'Industrial' },
    { name: 'Solla S.A.', segment: 'Agroindustrial' },
    { name: 'Universidad Libre', segment: 'Educación' },
    { name: 'Papeles Nacionales', segment: 'Producción' },
    { name: 'Apostar S.A.', segment: 'Comercial' },
    { name: 'UNIMINUTO', segment: 'Educación' }
  ];

  const handleServiceClick = (slug: string) => {
    onNavigate(`servicios/${slug}` as PageType);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="inicio-page">
      
      {/* SECTION 1: HERO PREMIUM CON GRADIENTES CORPORATIVOS Y ARQUITECTURA VISUAL */}
      <section className="relative bg-slate-900 overflow-hidden pt-12 pb-20 sm:pb-28 lg:pt-20 lg:pb-32" id="hero-section">
        {/* Background Grids & Elements */}
        <div className="absolute inset-0 z-0 opacity-15">
          <div className="absolute inset-0 bg-[radial-gradient(#02668d_1px,transparent_1px)] [background-size:24px_24px]"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#02668d] rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#e94e1b] rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10" id="hero-badge-top">
                <span className="w-2.5 h-2.5 rounded-full bg-[#e94e1b] animate-ping"></span>
                <span className="text-xs font-bold uppercase tracking-widest text-blue-100">Soluciones de Ingeniería Integral</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Infraestructura Sólida <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-[#02668d] font-bold">
                  Ingeniería de Confianza
                </span>
              </h1>

              <p className="text-gray-300 text-lg sm:text-xl max-w-2xl leading-relaxed">
                Diseñamos, ejecutamos y garantizamos obras civiles, instalaciones eléctricas bajo norma RETIE y adecuaciones hospitalarias certificables en toda Colombia.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4" id="hero-actions">
                <button
                  onClick={() => onNavigate('contacto')}
                  className="px-8 py-4 rounded-full text-base font-bold text-white shadow-xl hover:shadow-[#e94e1b]/25 transition-all bg-[#e94e1b] hover:bg-[#ec6906] hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                >
                  Agendar Consulta Técnica
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  onClick={() => onNavigate('servicios')}
                  className="px-8 py-4 rounded-full text-base font-bold text-white border-2 border-white/20 hover:border-white hover:bg-white/5 transition-all flex items-center justify-center gap-2"
                >
                  Explorar Servicios
                  <Building className="h-5 w-5" />
                </button>
              </div>

              {/* Badges de Confianza */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10 max-w-md text-white/80 text-xs font-semibold uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#e94e1b]" />
                  <span>Soporte RETIE</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-blue-400" />
                  <span>Desde 2014</span>
                </div>
                <div className="flex items-center gap-2">
                  <ThumbsUp className="h-5 w-5 text-emerald-400" />
                  <span>Cero Retrabajos</span>
                </div>
              </div>

            </div>

            {/* Hero Right Visual: Premium Placeholder with descriptive instructions */}
            <div className="mt-12 lg:mt-0 lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden bg-slate-800 border border-white/10 p-4 shadow-2xl">
                
                {/* Premium Design Element Placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg flex flex-col justify-between p-6 relative overflow-hidden border border-white/5">
                  <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]"></div>
                  
                  <div className="flex justify-between items-start z-10">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#e94e1b] bg-[#e94e1b]/10 px-2.5 py-1 rounded-full border border-[#e94e1b]/20">
                      Infraestructura Realizada
                    </span>
                    <span className="text-white/40 font-mono text-xs">Asistir Ing. v2026</span>
                  </div>

                  {/* Icon Graphic */}
                  <div className="my-auto py-4 flex flex-col items-center justify-center text-center z-10 space-y-3">
                    <div className="p-4 rounded-full bg-[#02668d]/10 text-blue-400 border border-[#02668d]/30">
                      <Building className="h-10 w-10 animate-pulse" />
                    </div>
                    <div className="px-4">
                      <p className="text-white font-semibold text-sm">PROYECTO LLAVE EN MANO</p>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                        Construcción e Ingeniería Estructural Certificada en Todo el Territorio Nacional.
                      </p>
                    </div>
                  </div>

                  {/* Descriptive label of what photograph should go here, as requested */}
                  <div className="bg-slate-950/80 backdrop-blur-md p-3.5 rounded border border-white/5 text-left">
                    <span className="text-[9px] uppercase font-bold text-gray-400 block tracking-wider">Especificación de Imagen Premium sugerida:</span>
                    <p className="text-[11px] text-gray-300 mt-1 italic leading-relaxed">
                      "Fotografía nítida en gran angular de una obra civil activa en Colombia, mostrando vaciado de concreto estructural por personal de Asistir Ingeniería con equipo de protección, iluminada por la luz dorada de la tarde."
                    </p>
                  </div>
                </div>

                {/* Floating Metric Card */}
                <div className="absolute -bottom-4 -left-4 bg-white text-gray-900 p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-3.5">
                  <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-2xl font-black block tracking-tight text-[#02668d]">100%</span>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 block">Habilitación Salud Garantizada</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: NUESTROS DIFERENCIADORES (BENTO GRID DESIGN) */}
      <section className="py-20 sm:py-28 bg-[#f8fafc]" id="strengths-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#02668d] block">¿Por qué Elegirnos?</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Ingeniería de Precisión Planificada para Minimizar la Fricción
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Operamos con metodologías de clase mundial que aseguran el estricto cumplimiento técnico, eliminando riesgos legales y sobrecostos presupuestales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Tarjeta 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between relative group hover:shadow-lg transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#e94e1b] flex items-center justify-center font-bold">
                  01
                </div>
                <h3 className="text-xl font-bold text-gray-900">Propuestas de Costo Exacto</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Evitamos las sorpresas de presupuesto en obra. Ofrecemos valoraciones técnicas detalladas analizando cada ítem material para dar el mejor precio desde el primer día.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-50 mt-6 flex justify-between items-center">
                <span className="text-xs uppercase tracking-widest font-extrabold text-gray-400">Honestidad Técnica</span>
                <span className="w-2 h-2 rounded-full bg-[#e94e1b]"></span>
              </div>
            </div>

            {/* Tarjeta 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between relative group hover:shadow-lg transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#02668d] flex items-center justify-center font-bold">
                  02
                </div>
                <h3 className="text-xl font-bold text-gray-900">Cumplimiento Normativo Total</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Diseñamos en perfecta sincronía con la ley colombiana. Su proyecto cumplirá RETIE y las Normas de Habilitación de Salud (Resolución 465 de 2025) de forma garantizada.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-50 mt-6 flex justify-between items-center">
                <span className="text-xs uppercase tracking-widest font-extrabold text-gray-400">Cero Multas / Cero Fallos</span>
                <span className="w-2 h-2 rounded-full bg-[#02668d]"></span>
              </div>
            </div>

            {/* Tarjeta 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between relative group hover:shadow-lg transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  03
                </div>
                <h3 className="text-xl font-bold text-gray-900">Soporte Multidisciplinario</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  No requiere coordinar múltiples proveedores. Cubrimos obra civil, redes eléctricas de potencia, sistemas de comunicación de datos estructurados y obra fina en un solo contrato.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-50 mt-6 flex justify-between items-center">
                <span className="text-xs uppercase tracking-widest font-extrabold text-gray-400">Llave en Mano</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: PORTAFOLIO DE SERVICIOS (INDEX VISUAL) */}
      <section className="py-20 sm:py-28 bg-white" id="services-index-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl text-left space-y-4">
              <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Nuestro Portafolio</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                Soluciones de Ingeniería de Nivel Corporativo
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                Cada servicio es gestionado por un director de proyectos dedicado, garantizando rigor técnico, materiales certificados y entrega oportuna.
              </p>
            </div>
            <button
              onClick={() => onNavigate('servicios')}
              className="px-6 py-3 rounded-full border-2 border-gray-200 hover:border-[#02668d] hover:text-[#02668d] font-bold text-sm transition-all flex items-center gap-2 group shrink-0"
            >
              Ver Todos los Servicios
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES_DATA.map((service, index) => {
              const icons = [Hammer, ShieldPlus, Zap, Wrench];
              const ServiceIcon = icons[index % icons.length];
              
              return (
                <div
                  key={service.slug}
                  className="bg-slate-50 rounded-2xl p-8 border border-gray-100 flex flex-col justify-between group hover:bg-white hover:shadow-xl hover:border-gray-200/65 transition-all duration-300"
                  id={`service-card-${service.slug}`}
                >
                  <div className="space-y-4 text-left">
                    <div className={`p-3.5 rounded-xl w-fit ${
                      index % 2 === 0 ? 'bg-blue-50 text-[#02668d] group-hover:bg-[#02668d] group-hover:text-white' : 'bg-orange-50 text-[#e94e1b] group-hover:bg-[#e94e1b] group-hover:text-white'
                    } transition-colors duration-300`}>
                      <ServiceIcon className="h-6 w-6" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#02668d] transition-colors">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                      {service.description}
                    </p>

                    {/* Highlights bullet previews */}
                    <div className="pt-4 space-y-2">
                      {service.highlights.slice(0, 2).map((hl, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#e94e1b]"></span>
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between">
                    <button
                      onClick={() => handleServiceClick(service.slug)}
                      className="text-sm font-extrabold text-[#02668d] group-hover:text-[#e94e1b] flex items-center gap-1 transition-colors"
                    >
                      Ver alcance detallado
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                      Servicio {index + 1}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 4: PANEL DE ESTADÍSTICAS E HITOS */}
      <section className="bg-slate-900 py-16 sm:py-24 relative overflow-hidden" id="stats-section">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#02668d]/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((st, i) => (
              <div key={i} className="space-y-2 border-r last:border-0 border-white/10 px-4">
                <span className="text-4xl sm:text-5xl font-black text-[#e94e1b] tracking-tight block">
                  {st.value}
                </span>
                <span className="text-sm font-bold text-white block">
                  {st.label}
                </span>
                <span className="text-xs text-gray-400 block max-w-xs mx-auto">
                  {st.desc}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 5: MARCAS QUE RESPALDAN Y ALIANZAS DE MATERIALES */}
      <section className="py-16 sm:py-24 bg-[#f8fafc]" id="brands-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Sub-sección 1: Clientes de Primer Nivel */}
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#02668d] block">Trayectoria</span>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
              Organizaciones de Primer Nivel que Han Confiado en Nosotros
            </h3>
            <p className="text-xs text-gray-500">
              Garantizamos la continuidad de sus operaciones a través de ingeniería de alto desempeño.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16" id="clients-logos-grid">
            {featuredClients.map((client, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-xl border border-gray-100 flex flex-col items-center justify-center text-center shadow-sm hover:border-[#02668d]/30 hover:shadow transition-all duration-200"
              >
                <span className="font-extrabold text-sm text-[#02668d] block tracking-tight">
                  {client.name}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 mt-1 block">
                  {client.segment}
                </span>
              </div>
            ))}
          </div>

          {/* Sub-sección 2: Aliados de Materiales Estratégicos */}
          <div className="pt-10 border-t border-gray-200/60">
            <p className="text-center text-xs uppercase font-extrabold tracking-widest text-gray-400 mb-8">
              Trabajamos Exclusivamente con Marcas Líderes del Mercado
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto" id="materials-badges">
              {STRATEGIC_PARTNERS.map((partner) => (
                <span
                  key={partner}
                  className="px-4 py-2 bg-white text-xs font-bold text-gray-600 rounded-lg border border-gray-100 shadow-sm"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 6: CONVERSION PREMIUM (CTA PRINCIPAL) */}
      <section className="bg-gradient-to-br from-[#02668d] to-[#014159] py-20 relative overflow-hidden text-white" id="conversion-section">
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#e94e1b] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            ¿Busca un Aliado en Infraestructura y Construcción?
          </h2>
          <p className="text-blue-100 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Nuestros directores de obra regionales están listos para visitar sus instalaciones, levantar requerimientos y estructurar una cotización sólida y ajustada a la ley.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6" id="conversion-actions">
            <button
              onClick={() => onNavigate('contacto')}
              className="px-8 py-4 bg-[#e94e1b] hover:bg-[#ec6906] font-bold rounded-full transition-all duration-300 shadow-lg hover:shadow-[#e94e1b]/30 flex items-center justify-center gap-2"
            >
              Solicitar Cotización Sin Costo
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('nosotros')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 font-bold rounded-full transition-all duration-300 flex items-center justify-center gap-2"
            >
              Conocer Nuestra Historia
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
