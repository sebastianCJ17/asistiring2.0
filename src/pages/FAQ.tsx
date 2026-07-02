import React, { useState } from 'react';
import { PageType } from '../types';
import { FAQ_DATA } from '../data';
import { ChevronDown, ChevronUp, Mail, Phone, HelpCircle } from 'lucide-react';

interface FAQProps {
  onNavigate: (path: PageType) => void;
}

export const FAQ: React.FC<FAQProps> = ({ onNavigate }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const categories = ['Todos', 'General', 'Habilitación Hospitalaria', 'Seguridad Eléctrica', 'Mantenimiento', 'Cotizaciones'];

  const filteredFaqs = selectedCategory === 'Todos'
    ? FAQ_DATA
    : FAQ_DATA.filter(item => item.category === selectedCategory);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="faq-page" className="bg-slate-50 min-h-screen pb-24">
      
      {/* Visual Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16 sm:py-20 text-center relative overflow-hidden" id="faq-banner">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e94e1b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Preguntas Frecuentes</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Resolución de Dudas Técnicas
          </h1>
          <p className="text-gray-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            Consulte de manera inmediata las dudas más comunes sobre reglamentos técnicos, certificaciones, alcance geográfico de obras y metodologías contractuales.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-8">
        
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 justify-center py-2" id="faq-category-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setOpenIndex(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#02668d] text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-slate-100 border border-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion Questions List */}
        <div className="space-y-4 text-left" id="faq-accordion-list">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-200 hover:border-gray-200"
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full flex items-center justify-between p-6 text-left font-bold text-gray-900 hover:text-[#02668d] transition-colors"
                  >
                    <span className="text-sm sm:text-base flex items-center gap-3">
                      <HelpCircle className="h-5 w-5 text-[#e94e1b] shrink-0" />
                      {item.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-[#02668d] shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm text-gray-600 border-t border-slate-50 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <p className="text-center text-gray-500 py-12">No se encontraron preguntas en esta categoría.</p>
          )}
        </div>

        {/* Support Call-to-action */}
        <div className="bg-[#111827] text-white p-8 rounded-2xl text-left border border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 mt-16" id="faq-support-banner">
          <div className="space-y-2">
            <h4 className="text-lg font-black tracking-tight">¿Tiene alguna otra consulta específica?</h4>
            <p className="text-xs text-gray-400 leading-relaxed max-w-lg">
              Si su requerimiento involucra una licitación corporativa, un pliego de condiciones o consideraciones de diseño únicas, contáctenos directamente.
            </p>
          </div>
          <button
            onClick={() => {
              onNavigate('contacto');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 bg-[#e94e1b] hover:bg-[#ec6906] font-bold px-6 py-3 rounded-full text-xs tracking-wide transition-all shadow-lg text-white"
          >
            Preguntar a un Especialista
          </button>
        </div>

      </div>

    </div>
  );
};
