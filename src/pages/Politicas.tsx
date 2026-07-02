import React from 'react';
import { PageType } from '../types';
import { ShieldCheck, ArrowLeft, FileText, Lock } from 'lucide-react';

interface PoliticasProps {
  type: 'privacidad' | 'datos';
  onNavigate: (path: PageType) => void;
}

export const Politicas: React.FC<PoliticasProps> = ({ type, onNavigate }) => {
  return (
    <div id="politicas-page" className="bg-slate-50 min-h-screen pb-24 text-left">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e94e1b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
          <button
            onClick={() => onNavigate('inicio')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-200 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" /> Volver al Inicio
          </button>
          
          <div className="flex items-center gap-3 pt-2">
            <div className="p-2.5 bg-white/10 rounded-lg text-[#e94e1b]">
              {type === 'privacidad' ? <Lock className="h-6 w-6" /> : <ShieldCheck className="h-6 w-6" />}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {type === 'privacidad' ? 'Política de Privacidad' : 'Tratamiento de Datos Personales'}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-12">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-sm space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
          
          {type === 'privacidad' ? (
            <div className="space-y-6" id="privacy-policy-text">
              <div className="flex items-center gap-2.5 text-gray-900 font-extrabold text-lg border-b border-gray-100 pb-2">
                <FileText className="h-5 w-5 text-[#02668d]" />
                <span>1. Aspectos Generales</span>
              </div>
              <p>
                Asistir Ingeniería S.A.S. se encuentra plenamente comprometida con salvaguardar la intimidad de los visitantes de su sitio web corporativo. Esta política detalla la recopilación, almacenamiento y uso de información transmitida a través de formularios o herramientas de análisis de comportamiento del usuario.
              </p>

              <div className="flex items-center gap-2.5 text-gray-900 font-extrabold text-lg border-b border-gray-100 pb-2">
                <FileText className="h-5 w-5 text-[#02668d]" />
                <span>2. Recopilación de Información</span>
              </div>
              <p>
                Recopilamos información personal identificable únicamente cuando usted la suministra voluntariamente en nuestros formularios de contacto o cotización de servicios (por ejemplo, Nombre, Razón Social, Correo Electrónico y Teléfono Móvil). Adicionalmente, registramos datos estadísticos no identificables de navegación para optimizar la velocidad y visualización del sitio web corporativo.
              </p>

              <div className="flex items-center gap-2.5 text-gray-900 font-extrabold text-lg border-b border-gray-100 pb-2">
                <FileText className="h-5 w-5 text-[#02668d]" />
                <span>3. Uso de Datos</span>
              </div>
              <p>
                La información capturada se utiliza exclusivamente para:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                <li>Estructurar propuestas comerciales adaptadas a las necesidades específicas de su obra civil o eléctrica.</li>
                <li>Agendar inspecciones físicas a través de directores regionales de proyectos.</li>
                <li>Resolver inquietudes sobre el reglamento técnico RETIE o la Resolución 465 de 2025.</li>
                <li>Remitir alertas técnicas o de mantenimiento preventivo para activos inmobiliarios.</li>
              </ul>

              <div className="flex items-center gap-2.5 text-gray-900 font-extrabold text-lg border-b border-gray-100 pb-2">
                <FileText className="h-5 w-5 text-[#02668d]" />
                <span>4. Seguridad de los Datos</span>
              </div>
              <p>
                Implementamos protocolos modernos de seguridad digital y encriptación de datos para evitar la pérdida, alteración, divulgación indebida o acceso no autorizado de su información. Bajo ninguna circunstancia comercializamos, alquilamos o distribuimos sus bases de datos a terceros sin consentimiento expreso por escrito.
              </p>
            </div>
          ) : (
            <div className="space-y-6" id="data-treatment-text">
              <div className="flex items-center gap-2.5 text-gray-900 font-extrabold text-lg border-b border-gray-100 pb-2">
                <ShieldCheck className="h-5 w-5 text-[#e94e1b]" />
                <span>Cumplimiento Legal: Ley 1581 de 2012 (Colombia)</span>
              </div>
              <p>
                De conformidad con la **Ley 1581 de 2012** y el **Decreto 1377 de 2013**, reguladores del tratamiento de datos personales en Colombia, **Asistir Ingeniería S.A.S.**, identificada con sede principal en Cali, actúa como Responsable del Tratamiento de los Datos Personales obtenidos mediante sus canales digitales.
              </p>

              <div className="flex items-center gap-2.5 text-gray-900 font-extrabold text-lg border-b border-gray-100 pb-2">
                <FileText className="h-5 w-5 text-[#02668d]" />
                <span>Finalidades del Tratamiento</span>
              </div>
              <p>
                Sus datos de contacto corporativo e institucional se almacenarán de forma segura en nuestros repositorios y se tratarán para las siguientes finalidades:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                <li>Ejecución de actividades contractuales y de ingeniería civil, hospitalaria, eléctrica o de mantenimiento.</li>
                <li>Gestión administrativa de cobro, facturación y validación crediticia comercial.</li>
                <li>Elaboración de encuestas de calidad de servicio y conformidad de obra física entregada.</li>
                <li>Envío de invitaciones de licitaciones de obras públicas o privadas y pliegos.</li>
              </ul>

              <div className="flex items-center gap-2.5 text-gray-900 font-extrabold text-lg border-b border-gray-100 pb-2">
                <FileText className="h-5 w-5 text-[#02668d]" />
                <span>Derechos del Titular (Habeas Data)</span>
              </div>
              <p>
                Como titular de la información personal, usted cuenta con el derecho legal y constitucional de:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                <li>**Conocer, actualizar y rectificar** sus datos personales recopilados frente a la organización.</li>
                <li>**Solicitar prueba** de la autorización otorgada, salvo cuando la ley la exceptúe.</li>
                <li>**Revocar la autorización** o solicitar la supresión definitiva del dato en caso de no cumplirse con los principios constitucionales.</li>
                <li>**Acceder de forma gratuita** a sus datos personales tratados.</li>
              </ul>

              <div className="flex items-center gap-2.5 text-gray-900 font-extrabold text-lg border-b border-gray-100 pb-2">
                <FileText className="h-5 w-5 text-[#02668d]" />
                <span>Atención de Reclamaciones</span>
              </div>
              <p>
                Para ejercer sus derechos constitucionales de Habeas Data, usted puede radicar una comunicación oficial dirigida a nuestra Coordinadora Administrativa Nacional, Cristal Corrales Diaz, al correo electrónico **servicios@asistiringenieria.com** o comunicarse a la línea nacional **+57 321 452 7205**, detallando su requerimiento de consulta o reclamo.
              </p>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
