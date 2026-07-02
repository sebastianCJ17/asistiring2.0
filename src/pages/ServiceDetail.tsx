import React, { useState } from 'react';
import { PageType } from '../types';
import { SERVICES_DATA, STRATEGIC_PARTNERS } from '../data';
import { Hammer, ShieldPlus, Zap, Wrench, ArrowLeft, CheckCircle2, ChevronRight, FileText, Send, Building2, ShieldAlert } from 'lucide-react';

interface ServiceDetailProps {
  slug: string;
  onNavigate: (path: PageType) => void;
}

export const ServiceDetail: React.FC<ServiceDetailProps> = ({ slug, onNavigate }) => {
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    notes: ''
  });
  const [error, setError] = useState('');

  if (!service) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">Servicio no encontrado</h2>
        <button
          onClick={() => onNavigate('servicios')}
          className="text-[#02668d] hover:underline flex items-center justify-center gap-1 mx-auto"
        >
          <ArrowLeft className="h-4 w-4" /> Volver al índice de servicios
        </button>
      </div>
    );
  }

  // Choose appropriate icon
  const icons: { [key: string]: React.ComponentType<any> } = {
    'obras-civiles': Hammer,
    'obras-civiles-hospitalarias': ShieldPlus,
    'obras-electricas': Zap,
    'mantenimiento': Wrench
  };
  const ServiceIcon = icons[slug] || Building2;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      setError('Por favor complete los campos obligatorios: Nombre, Correo y Teléfono.');
      return;
    }
    // Redirect to Gracias page
    onNavigate('gracias');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id={`service-detail-page-${slug}`} className="bg-slate-50 min-h-screen pb-24">
      
      {/* Banner de Servicio */}
      <div className="bg-gradient-to-r from-slate-900 via-[#02668d]/90 to-slate-900 text-white py-16 sm:py-20 relative overflow-hidden" id="service-detail-banner">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e94e1b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          
          <button
            onClick={() => onNavigate('servicios')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-200 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4.5 w-4.5" /> Volver a Servicios
          </button>

          <div className="flex items-center gap-4 pt-2">
            <div className="p-3 bg-white/10 rounded-xl text-[#e94e1b]">
              <ServiceIcon className="h-7 w-7" />
            </div>
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Servicio Especializado</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            {service.title}
          </h1>

          <p className="text-gray-300 text-sm sm:text-base max-w-4xl leading-relaxed">
            {service.bannerDescription}
          </p>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LADO IZQUIERDO: DETALLE DE LOS ITEMS DE OBRA (8 columnas) */}
          <div className="lg:col-span-8 space-y-10 text-left">
            
            {/* Introducción */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Descripción General del Servicio</h2>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                {service.description}
              </p>
            </div>

            {/* Listado de Items Específicos */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-3 uppercase tracking-wider">
                Alcance y Actividades de Obra
              </h3>
              
              <div className="grid grid-cols-1 gap-4" id="service-items-list">
                {service.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 items-start hover:border-slate-200 transition-colors"
                  >
                    <div className="p-1 rounded-full bg-blue-100 text-[#02668d] shrink-0 mt-0.5">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-sm text-gray-800 font-semibold leading-relaxed">
                        {item}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* REGULACIONES Y NORMAS EN COLOMBIA */}
            {slug === 'obras-civiles-hospitalarias' && (
              <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 p-8 rounded-2xl border border-orange-200 text-left space-y-4" id="hospital-compliance-box">
                <div className="flex items-center gap-2.5 text-[#e94e1b]">
                  <ShieldAlert className="h-6 w-6 shrink-0 animate-bounce" />
                  <h4 className="text-lg font-black tracking-tight">Marco Legal: Resolución 465 de 2025</h4>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Las remodelaciones en centros médicos en Colombia están supeditadas al estricto cumplimiento de la **Resolución 465 de 2025** para la habilitación de servicios de salud. En Asistir Ingeniería garantizamos:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                  <li className="flex items-center gap-1.5">— Zócalos de media caña reglamentarios</li>
                  <li className="flex items-center gap-1.5">— Pinturas y acabados epóxicos asépticos</li>
                  <li className="flex items-center gap-1.5">— Aislamiento y blindaje radiológico de plomo</li>
                  <li className="flex items-center gap-1.5">— Cuartos temporales de residuos PMR</li>
                </ul>
              </div>
            )}

            {slug === 'obras-electricas' && (
              <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 p-8 rounded-2xl border border-blue-200 text-left space-y-4" id="retie-compliance-box">
                <div className="flex items-center gap-2.5 text-[#02668d]">
                  <ShieldAlert className="h-6 w-6 shrink-0" />
                  <h4 className="text-lg font-black tracking-tight">Certificación Obligatoria RETIE</h4>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Todas las instalaciones eléctricas de Asistir Ingeniería se rigen bajo el **Reglamento Técnico de Instalaciones Eléctricas (RETIE)**. Entregamos memorias completas y gestionamos el agendamiento y sustentación con inspectores de entes acreditados en Colombia.
                </p>
              </div>
            )}

            {/* General material confidence block for Civil and Maintenance */}
            {(slug === 'obras-civiles' || slug === 'mantenimiento') && (
              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4 text-left">
                <h4 className="font-bold text-gray-900 uppercase tracking-wider text-sm">Garantía de Materiales Homologados</h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Para asegurar la longevidad estructural de cada obra o mantenimiento, compramos insumos directamente a fabricantes líderes y respetamos estrictamente las fichas de fraguado e instalación:
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {STRATEGIC_PARTNERS.slice(0, 6).map(p => (
                    <span key={p} className="px-3 py-1 bg-slate-100 rounded text-xs font-bold text-gray-600">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Image Placeholder with specifications, as requested */}
            <div className="bg-slate-900 p-6 rounded-2xl text-white relative overflow-hidden aspect-[16/9] flex flex-col justify-end">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
              <div className="z-10 bg-slate-950/80 p-4 rounded border border-white/10 max-w-xl">
                <span className="text-[10px] uppercase font-bold text-[#e94e1b] block">Especificación de Fotografía Corporativa:</span>
                <p className="text-xs text-gray-300 mt-1 italic leading-relaxed">
                  "Fotografía a color real con nitidez absoluta mostrando el resultado final de un proyecto de {service.title.toLowerCase()} entregado por Asistir Ingeniería, destacando acabados limpios, iluminación y geometría estructural."
                </p>
              </div>
            </div>

          </div>

          {/* LADO DERECHO: SIDEBAR CON FORMULARIO DE COTIZACIÓN RÁPIDA (4 columnas) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Formulario de Cotización Integrado */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm text-left space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Conversión de Negocio</span>
                <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">
                  Cotizar este Servicio
                </h3>
                <p className="text-xs text-gray-500">
                  Respuesta técnica garantizada en menos de 24 horas hábiles.
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4" id="service-quote-form">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase text-gray-500 mb-1">Nombre Completo *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[#02668d] focus:outline-none"
                    placeholder="Escriba su nombre"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase text-gray-500 mb-1">Correo Electrónico *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[#02668d] focus:outline-none"
                    placeholder="ejemplo@empresa.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-bold uppercase text-gray-500 mb-1">Teléfono Móvil *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[#02668d] focus:outline-none"
                    placeholder="+57 300 000 0000"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-xs font-bold uppercase text-gray-500 mb-1">Empresa (Opcional)</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[#02668d] focus:outline-none"
                    placeholder="Nombre de su organización"
                  />
                </div>

                <div>
                  <label htmlFor="notes" className="block text-xs font-bold uppercase text-gray-500 mb-1">Requerimientos o Alcance Inicial</label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    value={formData.notes}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[#02668d] focus:outline-none"
                    placeholder="Describa brevemente las especificaciones físicas o locación de la obra..."
                  ></textarea>
                </div>

                {error && (
                  <p className="text-xs text-red-500 font-semibold">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-[#e94e1b] hover:bg-[#ec6906] text-white text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-md shadow-orange-500/10"
                >
                  <Send className="h-4 w-4" />
                  Enviar Requerimiento
                </button>
              </form>
            </div>

            {/* List of other services link */}
            <div className="bg-slate-900 p-6 rounded-2xl text-left space-y-4">
              <span className="text-[10px] uppercase font-bold text-[#e94e1b] tracking-wider block">Otras Especialidades</span>
              <div className="space-y-2 text-xs">
                {SERVICES_DATA.filter(s => s.slug !== slug).map(s => (
                  <button
                    key={s.slug}
                    onClick={() => {
                      onNavigate(`servicios/${s.slug}` as PageType);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full text-left py-2.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all flex items-center justify-between"
                  >
                    <span>{s.title}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};
