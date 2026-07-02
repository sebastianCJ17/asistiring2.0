import React, { useState } from 'react';
import { PageType } from '../types';
import { TEAM_DIRECTORY, SERVICES_DATA } from '../data';
import { Phone, Mail, MapPin, Send, HelpCircle, ShieldCheck, CheckCircle, ChevronDown, Award } from 'lucide-react';

interface ContactoProps {
  onNavigate: (path: PageType) => void;
}

export const Contacto: React.FC<ContactoProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'obras-civiles',
    message: ''
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!formData.name.trim()) {
      setError('Por favor ingrese su nombre completo.');
      return;
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Por favor ingrese un correo electrónico válido.');
      return;
    }
    if (!formData.phone.trim()) {
      setError('Por favor ingrese su número de teléfono.');
      return;
    }
    if (!formData.message.trim()) {
      setError('Por favor detalle brevemente los requerimientos de su obra.');
      return;
    }

    setIsSubmitting(true);

    // Simulate server delay and redirect to Gracias page
    setTimeout(() => {
      setIsSubmitting(false);
      onNavigate('gracias');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  };

  return (
    <div id="contacto-page" className="bg-slate-50 min-h-screen pb-24">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-[#01354a] to-slate-900 text-white py-16 sm:py-20 text-center relative overflow-hidden" id="contacto-banner">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e94e1b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Canales de Atención</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Hable con Nosotros
          </h1>
          <p className="text-gray-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            Estamos listos para agendar visitas técnicas presenciales de inspección, levantar requerimientos de obra y presentar cotizaciones formales estructuradas sin costo.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* COLUMNA IZQUIERDA: FORMULARIO DE CONTACTO PREMIUM (7 columnas) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-sm text-left space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Radicar Solicitud Técnica</h2>
              <p className="text-sm text-gray-500">
                Diligencie los datos de su organización. Un director de proyectos regional se pondrá en contacto para asesorarle.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6" id="contacto-form-element">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase text-gray-500 mb-1.5">Nombre Completo *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[#02668d] focus:outline-none"
                    placeholder="Ingrese su nombre y apellido"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-xs font-bold uppercase text-gray-500 mb-1.5">Razón Social / Empresa</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[#02668d] focus:outline-none"
                    placeholder="Nombre de la empresa u organización"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase text-gray-500 mb-1.5">Correo Electrónico *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[#02668d] focus:outline-none"
                    placeholder="correo@empresa.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-bold uppercase text-gray-500 mb-1.5">Número de Teléfono / WhatsApp *</label>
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
              </div>

              <div>
                <label htmlFor="service" className="block text-xs font-bold uppercase text-gray-500 mb-1.5">Servicio de Interés</label>
                <div className="relative">
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[#02668d] focus:outline-none appearance-none bg-white cursor-pointer"
                  >
                    {SERVICES_DATA.map(s => (
                      <option key={s.slug} value={s.slug}>
                        {s.title}
                      </option>
                    ))}
                    <option value="licitacion-obra">Licitaciones / Otros Proyectos</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase text-gray-500 mb-1.5">Mensaje / Especificaciones del Proyecto *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[#02668d] focus:outline-none"
                  placeholder="Por favor describa el alcance físico de su requerimiento, dirección aproximada y si requiere normativas específicas (RETIE, Resolución 465, etc.)."
                  required
                ></textarea>
              </div>

              {error && (
                <p className="text-xs text-red-500 font-semibold">{error}</p>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <span className="text-xs text-gray-500 flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#02668d]" />
                  Acepta el tratamiento de sus datos conforme a nuestra política.
                </span>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-4 bg-[#e94e1b] hover:bg-[#ec6906] text-white text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-md shadow-orange-500/10 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    'Procesando...'
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Enviar Solicitud
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* COLUMNA DERECHA: DIRECTORIO DE CONTACTOS REALES (5 columnas) */}
          <div className="lg:col-span-5 space-y-8" id="contacto-sidebar">
            
            {/* Box: Directorio Directo */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm text-left space-y-6">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest font-extrabold text-[#02668d] block">Atención Directa</span>
                <h3 className="text-xl font-bold text-gray-900">Directorio de Gestión</h3>
                <p className="text-xs text-gray-500">Contacte directamente a nuestros encargados comerciales y de obras regionales:</p>
              </div>

              <div className="space-y-5" id="directorio-contactos">
                {TEAM_DIRECTORY.map((member, i) => (
                  <div key={i} className="pb-4 border-b border-gray-100 last:border-0 last:pb-0 space-y-2.5">
                    <div>
                      <span className="font-extrabold text-sm text-gray-900 block">{member.name}</span>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block mt-0.5">{member.role}</span>
                      <span className="inline-block text-[9px] bg-[#02668d]/5 text-[#02668d] px-2 py-0.5 rounded font-bold mt-1">
                        Región: {member.region}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-x-4 gap-y-1.5 text-xs text-gray-600">
                      <a href={`tel:${member.phone}`} className="flex items-center gap-1.5 hover:text-[#e94e1b] font-medium">
                        <Phone className="h-3.5 w-3.5 text-[#e94e1b]" />
                        {member.phone}
                      </a>
                      <a href={`mailto:${member.email}`} className="flex items-center gap-1.5 hover:text-[#02668d] break-all font-medium">
                        <Mail className="h-3.5 w-3.5 text-[#02668d]" />
                        {member.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Box: Oficinas Físicas */}
            <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl text-left border border-white/5 space-y-6 shadow-xl">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Ubicaciones</span>
                <h3 className="text-lg font-bold">Oficinas y Cobertura</h3>
              </div>

              <div className="space-y-4 text-sm text-gray-300">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Regional Occidente (Sede Principal)</span>
                    <span className="text-xs text-gray-400 block mt-0.5">Cali, Valle del Cauca, Colombia</span>
                    <p className="text-xs text-gray-500 mt-1">Dirección de cobertura administrativa nacional y obras en el Valle, Cauca y Nariño.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white">Regional Eje Cafetero</span>
                    <span className="text-xs text-gray-400 block mt-0.5">Dosquebradas, Risaralda, Colombia</span>
                    <p className="text-xs text-gray-500 mt-1">Dirección de proyectos en Risaralda, Quindío, Caldas y norte del Valle.</p>
                  </div>
                </div>
              </div>

              {/* Vector visual map representation with placeholder label, as requested */}
              <div className="bg-slate-950 p-4 rounded-xl border border-white/10 space-y-2">
                <span className="text-[9px] uppercase font-bold text-gray-400 block">Esquema de Geo-localización:</span>
                <p className="text-[10px] text-gray-400 italic leading-relaxed">
                  "Mapa político ilustrativo de Colombia resaltando la Regional Occidente (Cali) y la Regional Eje Cafetero (Dosquebradas) con pines de color azul y naranja, indicando cobertura integral a nivel nacional."
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};
