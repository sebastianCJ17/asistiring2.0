import React from 'react';
import { PageType } from '../types';
import { ShieldAlert, ArrowLeft, Search, Map } from 'lucide-react';

interface NotFoundProps {
  onNavigate: (path: PageType) => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onNavigate }) => {
  return (
    <div id="not-found-page" className="bg-slate-50 min-h-screen flex items-center justify-center py-16">
      <div className="max-w-md mx-auto px-4 text-center space-y-6">
        
        {/* Visual Badge */}
        <div className="mx-auto w-16 h-16 rounded-full bg-orange-50 text-[#e94e1b] border border-orange-200 flex items-center justify-center shadow-md">
          <ShieldAlert className="h-8 w-8" />
        </div>

        <div className="space-y-3">
          <span className="text-4xl font-black text-[#02668d] tracking-tight block">Error 404</span>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight leading-snug">
            Página No Encontrada
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            El enlace que ha seleccionado no existe o ha sido re-estructurado dentro de nuestro portafolio de ingeniería.
          </p>
        </div>

        {/* Dynamic Navigation Suggestion Box */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-left text-xs space-y-3">
          <span className="font-extrabold text-[#02668d] block uppercase tracking-wider">Enlaces Recomendados</span>
          <button
            onClick={() => onNavigate('inicio')}
            className="w-full text-left py-2 px-3 rounded-lg hover:bg-slate-50 text-gray-700 hover:text-[#e94e1b] font-medium flex items-center justify-between"
          >
            <span>• Volver a la Portada Principal</span>
            <ArrowLeft className="h-3.5 w-3.5 rotate-180 text-gray-400" />
          </button>
          <button
            onClick={() => onNavigate('mapa-sitio')}
            className="w-full text-left py-2 px-3 rounded-lg hover:bg-slate-50 text-gray-700 hover:text-[#e94e1b] font-medium flex items-center justify-between"
          >
            <span>• Ver el Mapa del Sitio Completo</span>
            <Map className="h-3.5 w-3.5 text-gray-400" />
          </button>
        </div>

        <div>
          <button
            onClick={() => onNavigate('inicio')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#02668d] hover:text-[#e94e1b] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Volver al Inicio
          </button>
        </div>

      </div>
    </div>
  );
};
