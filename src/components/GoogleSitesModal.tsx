import React, { useState } from 'react';
import { 
  Globe, 
  Copy, 
  Check, 
  X, 
  Layers, 
  ExternalLink,
  Code2,
  Info
} from 'lucide-react';

interface GoogleSitesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GoogleSitesModal: React.FC<GoogleSitesModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://mi-applet-detergente-x.run.app';

  const iframeSnippet = `<iframe
  src="${currentUrl}"
  width="100%"
  height="850px"
  style="border: none; border-radius: 16px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1);"
  allow="camera; microphone; autoplay; encrypted-media"
  title="Vasanico S.A.S. - Plataforma Adaptativa de Capacitación y SGA"
></iframe>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(iframeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600/40 border border-indigo-400/40 rounded-xl flex items-center justify-center">
              <Globe className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Instrucciones de Publicación en Google Sites</h3>
              <p className="text-xs text-slate-300">Incrusta esta plataforma de aprendizaje adaptativo en tu sitio corporativo</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-xs sm:text-sm text-blue-900 space-y-1">
            <strong className="font-bold flex items-center gap-1 text-blue-950">
              <Info className="w-4 h-4 text-blue-600" />
              ¿Cómo incrustar en Google Sites?
            </strong>
            <p>
              Google Sites permite insertar contenido web interactivo mediante el bloque <strong>Incrustar (Embed) &gt; Código HTML</strong>. Copia el siguiente fragmento listo con permisos y diseño adaptativo.
            </p>
          </div>

          {/* Snippet Code Box */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700">
              <span>Código HTML listo para copiar e incrustar:</span>
              {copied && <span className="text-emerald-600 flex items-center gap-1">✓ ¡Copiado al portapapeles!</span>}
            </div>

            <div className="relative">
              <pre className="bg-slate-900 text-cyan-300 p-4 rounded-2xl text-xs font-mono overflow-x-auto border border-slate-800 leading-relaxed">
                {iframeSnippet}
              </pre>

              <button
                onClick={handleCopy}
                className="absolute top-3 right-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-3 py-1.5 rounded-lg text-xs flex items-center space-x-1.5 shadow cursor-pointer transition"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado' : 'Copiar Código'}</span>
              </button>
            </div>
          </div>

          {/* Step-by-Step Instructions */}
          <div className="space-y-3 pt-2">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Pasos en Google Sites:
            </h4>

            <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-slate-700 font-medium bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <li>Abre tu sitio web corporativo en <strong>Google Sites</strong>.</li>
              <li>En el panel lateral derecho (Insertar), haz clic en el botón <strong>Incrustar (&lt;/&gt;)</strong>.</li>
              <li>Pestaña <strong>"Incorporar código" (Embed code)</strong>.</li>
              <li>Pega el código HTML copiado anteriormente y haz clic en <strong>Siguiente &gt; Insertar</strong>.</li>
              <li>Ajusta el ancho y alto del contenedor en el lienzo de Google Sites y haz clic en <strong>Publicar</strong>.</li>
            </ol>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 flex justify-end">
          <button
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-5 py-2 rounded-xl text-xs transition cursor-pointer"
          >
            Entendido, Cerrar Ventana
          </button>
        </div>

      </div>
    </div>
  );
};
