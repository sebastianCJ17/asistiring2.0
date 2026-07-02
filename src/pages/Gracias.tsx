import React from 'react';
import { PageType } from '../types';
import { CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck, Mail, Phone } from 'lucide-react';

interface GraciasProps {
  onNavigate: (path: PageType) => void;
}

export const Gracias: React.FC<GraciasProps> = ({ onNavigate }) => {
  return (
    <div id="gracias-page" className="bg-slate-50 min-h-screen py-16 sm:py-24 flex items-center justify-center">
      <div className="max-w-xl mx-auto px-4 text-center space-y-8">
        
        {/* Animated Check Circle */}
        <div className="mx-auto w-20 h-20 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/10">
          <CheckCircle2 className="h-10 w-10 animate-bounce" />
        </div>

        {/* Messaging content */}
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#e94e1b] block">Radicación Exitosa</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            ¡Hemos Recibido su Mensaje con Éxito!
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Su requerimiento de ingeniería ha sido ingresado en nuestro sistema nacional de atención y asignado a nuestro director de proyectos de la regional correspondiente.
          </p>
        </div>

        {/* Expectation setting box */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-left space-y-3 max-w-md mx-auto">
          <span className="text-[10px] uppercase font-bold text-[#02668d] tracking-wider block">Tiempos de Respuesta Estimados</span>
          <p className="text-xs text-gray-600 leading-relaxed">
            Un especialista técnico estructurará un análisis preliminar del alcance de su obra y se pondrá en contacto con usted en un lapso de **menos de 24 horas hábiles** para coordinar una llamada o visita técnica presencial.
          </p>
          <div className="flex gap-4 items-center text-xs text-gray-500 border-t border-slate-50 pt-3">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Soporte Seguro
            </span>
            <span>•</span>
            <span className="font-semibold text-gray-700">Asistir Ingeniería</span>
          </div>
        </div>

        {/* Redirection Links */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button
            onClick={() => onNavigate('inicio')}
            className="px-6 py-3 bg-[#02668d] hover:bg-[#e94e1b] text-white text-xs font-bold rounded-full transition-all flex items-center justify-center gap-1.5 shadow"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a la Portada
          </button>
          
          <button
            onClick={() => onNavigate('servicios')}
            className="px-6 py-3 bg-white hover:bg-slate-100 text-gray-700 border border-gray-200 text-xs font-bold rounded-full transition-all flex items-center justify-center gap-1.5"
          >
            Explorar Servicios
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
