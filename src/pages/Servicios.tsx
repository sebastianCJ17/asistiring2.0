import React from 'react';
import { PageType } from '../types';
import { SERVICES_DATA } from '../data';
import { Hammer, ShieldPlus, Zap, Wrench, ArrowRight, ShieldCheck, FileText, Check } from 'lucide-react';

interface ServiciosProps {
  onNavigate: (path: PageType) => void;
}

export const Servicios: React.FC<ServiciosProps> = ({ onNavigate }) => {
  return (
    <div id="servicios-page" className="bg-slate-50 min-h-screen pb-24">
      
      {/* Banner Superior */}
      <div className="bg-gradient-to-r from-slate-900 via-[#01354a] to-slate-900 text-white py-16 sm:py-24 text-center relative overflow-hidden" id="servicios-banner">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e94e1b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Nuestro Portafolio</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Ingeniería Especializada de Alto Nivel
          </h1>
          <p className="text-gray-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            Explore nuestras líneas de servicios corporativos. Diseñamos e implementamos soluciones llave en mano adaptadas a la reglamentación colombiana con calidad inquebrantable.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        
        {/* Grilla Principal de Servicios */}
        <div className="grid grid-cols-1 gap-12" id="services-index-grid">
          {SERVICES_DATA.map((service, index) => {
            const icons = [Hammer, ShieldPlus, Zap, Wrench];
            const ServiceIcon = icons[index % icons.length];
            const isEven = index % 2 === 0;

            return (
              <div
                key={service.slug}
                className={`bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-sm flex flex-col lg:flex-row gap-8 lg:gap-12 items-center transition-all duration-300 hover:shadow-lg hover:border-gray-200 text-left ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
                id={`services-index-item-${service.slug}`}
              >
                {/* Lado 1: Textos del servicio */}
                <div className="flex-1 space-y-6">
                  <div className="inline-flex items-center gap-2 bg-slate-50 border border-gray-200/60 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#02668d]">
                    <ServiceIcon className="h-4 w-4" />
                    <span>Línea de Ingeniería {index + 1}</span>
                  </div>

                  <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
                    {service.title}
                  </h2>

                  <p className="text-gray-600 text-base leading-relaxed">
                    {service.description}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {service.highlights.map((hl, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
                        <Check className="h-4 w-4 text-[#e94e1b] shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => onNavigate(`servicios/${service.slug}` as PageType)}
                      className="inline-flex items-center gap-2 bg-[#02668d] hover:bg-[#e94e1b] text-white font-bold px-6 py-3 rounded-full text-sm transition-all shadow-md hover:shadow-lg active:scale-95 group"
                    >
                      Ver Alcance Completo e Items
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>

                {/* Lado 2: Visual Premium Box with specifications */}
                <div className="w-full lg:w-[420px] shrink-0">
                  <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white border border-white/5 shadow-xl relative overflow-hidden flex flex-col justify-between aspect-[4/3]">
                    <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px]"></div>
                    
                    <div className="flex justify-between items-start z-10">
                      <span className="text-[9px] uppercase tracking-wider font-extrabold text-blue-300 bg-blue-300/10 px-2.5 py-1 rounded-full border border-blue-300/20">
                        Norma Asegurada
                      </span>
                      <span className="text-[10px] text-gray-500 font-mono">ID: {service.slug}</span>
                    </div>

                    <div className="my-auto text-center py-4 z-10 space-y-3">
                      <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 mx-auto flex items-center justify-center text-[#e94e1b]">
                        <ServiceIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-400 block">Ingeniería Certificada</span>
                        <span className="text-sm font-semibold text-white mt-1 block">Trazabilidad de Obra Física</span>
                      </div>
                    </div>

                    <div className="bg-slate-950/80 backdrop-blur-sm p-3.5 rounded border border-white/5 text-left">
                      <span className="text-[8px] uppercase font-bold text-gray-400 block">Fotografía Sugerida:</span>
                      <p className="text-[10px] text-gray-300 mt-1 italic leading-relaxed">
                        "Fotografía profesional enfocada en {service.title.toLowerCase()}, mostrando detalles técnicos realistas, herramientas de medición e ingenieros trabajando con precisión."
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Sección de Compromiso Tecnológico */}
        <div className="bg-white border border-gray-100 rounded-3xl p-8 sm:p-12 mt-20 text-left shadow-sm flex flex-col md:flex-row items-center justify-between gap-8" id="materials-assurance-banner">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">
              <ShieldCheck className="h-4 w-4" />
              <span>Garantía de Materiales</span>
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">
              Cumplimiento Riguroso de la Ficha Técnica de Fabricante
            </h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Trabajamos únicamente con marcas homologadas como Sika, Argos, Corona y Schneider Electric. Respetamos los tiempos de fraguado de concretos, tolerancias mecánicas y calibración de instrumentación para garantizar obras libres de fallos de por vida.
            </p>
          </div>
          <button
            onClick={() => onNavigate('contacto')}
            className="shrink-0 bg-gradient-to-r from-[#e94e1b] to-[#ec6906] text-white font-bold px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/10 text-sm sm:text-base"
          >
            Hablar con Ingeniero Comercial
          </button>
        </div>

      </div>
    </div>
  );
};
