import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Flame, 
  AlertTriangle, 
  Skull, 
  Biohazard, 
  Droplet, 
  CheckCircle2, 
  XCircle, 
  Info, 
  BookOpen, 
  Search, 
  Building2, 
  Printer,
  Sparkles,
  FileText
} from 'lucide-react';
import { VasanicoChemicalProduct, StorageCompatibilityRule } from '../types';

export const VASANICO_PRODUCTS: VasanicoChemicalProduct[] = [
  {
    id: 'det-x',
    name: 'Detergente Industrial Concentrado X_X Vasanico',
    line: 'Detergentes',
    casNumber: 'Mezcla Industrial Vasanico (LABSA + SLES)',
    signalWord: 'ATENCIÓN',
    pictograms: ['GHS07'],
    hazardStatements: [
      'H315: Provoca irritación cutánea.',
      'H319: Provoca irritación ocular grave.',
      'H412: Nocivo para los organismos acuáticos con efectos nocivos duraderos.'
    ],
    precautionaryStatements: [
      'P264: Lavarse las manos concienzudamente tras la manipulación.',
      'P280: Usar guantes de nitrilo y protección ocular.',
      'P305+P351+P338: EN CASO DE CONTACTO CON LOS OJOS: Enjuagar cuidadosamente con agua durante varios minutos.'
    ],
    compatibilityClass: 'Inerte/Tensioactivo',
    hdsSections: [
      { sectionNumber: 1, title: 'Identificación del producto y la compañía', keyInformation: 'Vasanico S.A.S. - Colombia (www.vasanico.com.co). Emergencias Cisproquim 24/7.' },
      { sectionNumber: 2, title: 'Identificación de peligros', keyInformation: 'Irritante Cutáneo Cat 2, Irritante Ocular Cat 2A.' },
      { sectionNumber: 8, title: 'Controles de exposición / EPP', keyInformation: 'Gafas de seguridad con protección lateral, guantes de nitrilo, botas impermeables.' },
      { sectionNumber: 9, title: 'Propiedades físicas y químicas', keyInformation: 'Líquido viscoso azul/transparente, pH 7.0 - 8.5, Viscosidad 1200-1800 cP.' }
    ]
  },
  {
    id: 'labsa',
    name: 'Ácido Sulfónico Lineal (LABSA 96%) - Materia Prima',
    line: 'Materias Primas',
    casNumber: '27176-87-0',
    signalWord: 'PELIGRO',
    pictograms: ['GHS05', 'GHS07'],
    hazardStatements: [
      'H314: Provoca quemaduras graves en la piel y lesiones oculares graves.',
      'H302: Nocivo en caso de ingestión.'
    ],
    precautionaryStatements: [
      'P260: No respirar los vapores/aerosoles.',
      'P280: Llevar guantes de neopreno, ropa de protección y equipo de protección para los ojos/la cara.',
      'P301+P330+P331: EN CASO DE INGESTIÓN: Enjuagar la boca. NO provocar el vómito.'
    ],
    compatibilityClass: 'Ácido',
    hdsSections: [
      { sectionNumber: 1, title: 'Identificación de la sustancia', keyInformation: 'Materia prima ácida clave para saponificación en Vasanico.' },
      { sectionNumber: 7, title: 'Manipulación y almacenamiento', keyInformation: 'Almacenar separado de álcalis concentrados e hipoclorito de sodio.' },
      { sectionNumber: 10, title: 'Estabilidad y reactividad', keyInformation: 'Reacción fuertemente exotérmica en contacto con bases fuertes como Soda Cáustica.' }
    ]
  },
  {
    id: 'soda-liq',
    name: 'Soda Cáustica Líquida 50% (Hidróxido de Sodio) - Vasanico',
    line: 'Materias Primas',
    casNumber: '1310-73-2',
    signalWord: 'PELIGRO',
    pictograms: ['GHS05'],
    hazardStatements: [
      'H290: Puede ser corrosivo para los metales.',
      'H314: Provoca quemaduras graves en la piel y lesiones oculares graves.'
    ],
    precautionaryStatements: [
      'P234: Conservar únicamente en el embalaje original.',
      'P280: Usar careta facial de policarbonato, guantes de nitrilo/neopreno de caña larga y peto PVC.',
      'P303+P361+P353: EN CASO DE CONTACTO CON LA PIEL: Quitar inmediatamente toda la ropa contaminada. Enjuagar con abundante agua.'
    ],
    compatibilityClass: 'Alcalí/Base',
    hdsSections: [
      { sectionNumber: 1, title: 'Identificación', keyInformation: 'Base alcalina fuerte para ajuste de pH y saponificación en planta Vasanico.' },
      { sectionNumber: 6, title: 'Medidas en caso de vertido accidental', keyInformation: 'Neutralizar con soluciones ácidas diluidas previa contención con diques de arena/tierra.' },
      { sectionNumber: 8, title: 'EPP Obligatorio', keyInformation: 'Traje de PVC anticorrosivo, botas de caucho con puntera de acero, pantalla facial integral.' }
    ]
  },
  {
    id: 'deseng-ind',
    name: 'Desengrasante Heavy Duty Vasanico',
    line: 'Desengrasantes',
    casNumber: 'Mezcla Tensoactivos + Silicatos + Alcoholes',
    signalWord: 'PELIGRO',
    pictograms: ['GHS05', 'GHS07'],
    hazardStatements: [
      'H314: Provoca quemaduras graves en la piel y lesiones oculares.',
      'H335: Puede irritar las vías respiratorias.'
    ],
    precautionaryStatements: [
      'P261: Evitar respirar polvos/humos/gases/nieblas/vapores/aerosoles.',
      'P280: Usar guantes impermeables y protección ocular.',
      'P310: Llamar inmediatamente a un CENTRO DE TOXICOLOGÍA o a un médico.'
    ],
    compatibilityClass: 'Alcalí/Base',
    hdsSections: [
      { sectionNumber: 2, title: 'Peligros SGA', keyInformation: 'Corrosivo cutáneo Categoría 1B.' },
      { sectionNumber: 5, title: 'Medidas contra incendios', keyInformation: 'No inflamable directa. Usar polvo químico seco (PQS) o CO2 para fuegos circundantes.' }
    ]
  },
  {
    id: 'sanit-hipo',
    name: 'Sanitizante Clorado Vasanico (Hipoclorito de Sodio 13%)',
    line: 'Desinfectantes',
    casNumber: '7681-52-9',
    signalWord: 'PELIGRO',
    pictograms: ['GHS05', 'GHS09'],
    hazardStatements: [
      'H314: Provoca quemaduras graves en la piel y lesiones oculares graves.',
      'H400: Muy tóxico para los organismos acuáticos.',
      'EUH031: En contacto con ácidos libera gases tóxicos (Gas Cloro Cl2).'
    ],
    precautionaryStatements: [
      'P273: Evitar su liberación al medio ambiente.',
      'P280: Usar guantes de caucho y pantalla facial.',
      'P501: Eliminar el contenido/recipiente conforme a la reglamentación ambiental colombiana.'
    ],
    compatibilityClass: 'Oxidante',
    hdsSections: [
      { sectionNumber: 7, title: 'Incompatibilidades', keyInformation: 'ESTRICTAMENTE PROHIBIDO MEZCLAR CON ÁCIDOS. Genera desprendimiento violento de cloro gaseoso tóxico.' },
      { sectionNumber: 12, title: 'Información ecológica', keyInformation: 'Ecotóxico agudo para peces y organismos acuáticos.' }
    ]
  },
  {
    id: 'amonio-quat',
    name: 'Desinfectante Hospitalario Amonio Cuaternario 5ta Gen Vasanico',
    line: 'Desinfectantes',
    casNumber: '68424-85-1',
    signalWord: 'PELIGRO',
    pictograms: ['GHS05', 'GHS07', 'GHS09'],
    hazardStatements: [
      'H302: Nocivo en caso de ingestión.',
      'H314: Provoca quemaduras graves en la piel y lesiones oculares.',
      'H410: Muy tóxico para los organismos acuáticos, con efectos nocivos duraderos.'
    ],
    precautionaryStatements: [
      'P270: No comer, beber ni fumar durante su utilización.',
      'P280: Usar guantes de protección y equipo de protección para los ojos.',
      'P301+P312: EN CASO DE INGESTIÓN: Llamar a Cisproquim si la persona se siente mal.'
    ],
    compatibilityClass: 'Ammonio Cuaternario',
    hdsSections: [
      { sectionNumber: 10, title: 'Reactividad', keyInformation: 'Incompatible con detergentes aniónicos (los aniónicos neutralizan el poder bactericida del amonio cuaternario).' }
    ]
  }
];

export const COMPATIBILITY_RULES: StorageCompatibilityRule[] = [
  { classA: 'Ácido', classB: 'Alcalí/Base', status: 'Incompatible', reason: 'Reacción neutralizante altamente exotérmica con riesgo de salpicaduras y proyección de vapores calientes.' },
  { classA: 'Ácido', classB: 'Oxidante', status: 'Incompatible', reason: 'Reacción violenta que libera GAS CLORO (Cl2) tóxico y asfixiante.' },
  { classA: 'Ácido', classB: 'Solvente Inflamable', status: 'Precaución', reason: 'Almacenar en bodegas separadas por diques anticorrosivos para evitar ignición ante derrames.' },
  { classA: 'Ácido', classB: 'Inerte/Tensioactivo', status: 'Compatible', reason: 'Sin reacción peligrosa. Mantener en contenedores plásticos herméticos etiquetados.' },
  { classA: 'Alcalí/Base', classB: 'Oxidante', status: 'Precaución', reason: 'Verificar estabilidad térmica. En solución acuosa son compatibles pero requieren ventilación.' },
  { classA: 'Alcalí/Base', classB: 'Ammonio Cuaternario', status: 'Precaución', reason: 'Bases concentradas pueden degradar las sales de amonio cuaternario.' },
  { classA: 'Ammonio Cuaternario', classB: 'Inerte/Tensioactivo', status: 'Incompatible', reason: 'Incompatibilidad química y funcional: los tensoactivos aniónicos inactivan la eficacia desinfectante.' },
  { classA: 'Solvente Inflamable', classB: 'Oxidante', status: 'Incompatible', reason: 'RIESGO EXTREMO DE INCENDIO Y EXPLOSIÓN. Incompatibles bajo cualquier norma SGA/GHS.' }
];

export const SGAMatrices: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'labeler' | 'matrix' | 'pictograms' | 'hds'>('labeler');
  const [selectedProductId, setSelectedProductId] = useState<string>('det-x');
  const [classA, setClassA] = useState<string>('Ácido');
  const [classB, setClassB] = useState<string>('Oxidante');

  const currentProduct = VASANICO_PRODUCTS.find((p) => p.id === selectedProductId) || VASANICO_PRODUCTS[0];

  // Matrix calculation
  const getCompatibility = (cA: string, cB: string): StorageCompatibilityRule => {
    if (cA === cB) {
      return { classA: cA, classB: cB, status: 'Compatible', reason: 'Misma clase química de almacenamiento. Asegurar ventilación y rotulación SGA.' };
    }
    const found = COMPATIBILITY_RULES.find(
      (r) => (r.classA === cA && r.classB === cB) || (r.classA === cB && r.classB === cA)
    );
    if (found) return found;
    return { classA: cA, classB: cB, status: 'Compatible', reason: 'Compatible con medidas estándar de aislamiento de estibas según Decreto 1496/2018.' };
  };

  const currentCompat = getCompatibility(classA, classB);

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-semibold text-emerald-300">
            <Building2 className="w-4 h-4 text-emerald-400" />
            <span>Vasanico S.A.S. • Cumplimiento Decreto 1496 & Res. 773 Colombia</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Modulo Interactivo SGA / GHS & Matriz de Incompatibilidad Química
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-3xl leading-relaxed">
            Asegura el etiquetado reglamentario, la segregación en bodegas de materia prima y el manejo de Fichas de Datos de Seguridad (FDS/HDS) para todas las líneas de aseo, desinfección y detergencia de <strong>Vasanico S.A.S.</strong>
          </p>

          {/* Navigation Tabs */}
          <div className="pt-4 flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('labeler')}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs transition cursor-pointer flex items-center space-x-2 ${
                activeTab === 'labeler'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-slate-200'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Generador de Etiquetas SGA Vasanico</span>
            </button>

            <button
              onClick={() => setActiveTab('matrix')}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs transition cursor-pointer flex items-center space-x-2 ${
                activeTab === 'matrix'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-slate-200'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Matriz de Incompatibilidad Química</span>
            </button>

            <button
              onClick={() => setActiveTab('pictograms')}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs transition cursor-pointer flex items-center space-x-2 ${
                activeTab === 'pictograms'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-slate-200'
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Guía de Pictogramas GHS</span>
            </button>

            <button
              onClick={() => setActiveTab('hds')}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs transition cursor-pointer flex items-center space-x-2 ${
                activeTab === 'hds'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-slate-200'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Lector FDS (16 Secciones)</span>
            </button>
          </div>

        </div>
      </div>

      <div className="p-6 sm:p-8">

        {/* TAB 1: ETIQUETADO SGA VASANICO */}
        {activeTab === 'labeler' && (
          <div className="space-y-6">
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Selecciona el Producto Química / Lote de Vasanico:
                </label>
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="bg-white border border-slate-300 font-bold text-slate-900 text-sm rounded-xl p-2.5 focus:ring-2 focus:ring-blue-500 w-full sm:w-80 cursor-pointer"
                >
                  {VASANICO_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      [{p.line}] {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-right hidden sm:block">
                <span className="text-xs text-slate-500 block">Formato Oficial</span>
                <span className="text-xs font-mono font-bold bg-blue-100 text-blue-900 px-2.5 py-1 rounded-md inline-block mt-1">
                  Res. 773 / Decreto 1496 Colombia
                </span>
              </div>
            </div>

            {/* LIVE SGA LABEL VISUALIZER */}
            <div className="border-4 border-slate-900 rounded-3xl p-6 sm:p-8 bg-white shadow-2xl relative space-y-6 max-w-4xl mx-auto">
              
              {/* Header Label */}
              <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Fabricado e Inspeccionado por:</div>
                  <h3 className="text-xl font-extrabold text-slate-950">VASANICO S.A.S.</h3>
                  <p className="text-xs text-slate-600">Líneas de Aseo e Higiene Industrial • Colombia • www.vasanico.com.co</p>
                </div>
                <div className="text-right">
                  <span className="bg-slate-900 text-white font-mono text-xs px-3 py-1 rounded-md font-bold">
                    CAS / Identificador: {currentProduct.casNumber}
                  </span>
                </div>
              </div>

              {/* Product Title */}
              <div className="bg-slate-950 text-white p-4 rounded-xl text-center">
                <h2 className="text-2xl font-black tracking-tight uppercase text-cyan-400">
                  {currentProduct.name}
                </h2>
                <span className="text-xs text-slate-300 font-mono">
                  Categoría Vasanico: {currentProduct.line} • Almacenamiento: Class [{currentProduct.compatibilityClass}]
                </span>
              </div>

              {/* Signal Word + Pictograms Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center bg-slate-50 p-6 rounded-2xl border-2 border-slate-200">
                
                {/* Pictograms */}
                <div className="col-span-2 flex flex-wrap gap-4 justify-center sm:justify-start">
                  {currentProduct.pictograms.map((pic) => (
                    <div key={pic} className="w-24 h-24 bg-white border-4 border-red-600 rounded-xl flex flex-col items-center justify-center p-2 shadow-md transform rotate-45 my-2 mx-3">
                      <div className="transform -rotate-45 flex flex-col items-center">
                        {pic === 'GHS05' && <Droplet className="w-8 h-8 text-slate-900" />}
                        {pic === 'GHS07' && <AlertTriangle className="w-8 h-8 text-amber-600" />}
                        {pic === 'GHS08' && <ShieldAlert className="w-8 h-8 text-slate-900" />}
                        {pic === 'GHS09' && <Biohazard className="w-8 h-8 text-emerald-700" />}
                        {pic === 'GHS02' && <Flame className="w-8 h-8 text-amber-600" />}
                        <span className="text-[10px] font-mono font-bold text-red-700 mt-1">{pic}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Signal Word Box */}
                <div className="text-center p-4 bg-red-50 border-2 border-red-500 rounded-2xl">
                  <span className="text-xs font-bold uppercase text-red-700 block">Palabra de Advertencia</span>
                  <span className={`text-2xl sm:text-3xl font-black uppercase tracking-wider block mt-1 ${
                    currentProduct.signalWord === 'PELIGRO' ? 'text-red-700 animate-pulse' : 'text-amber-700'
                  }`}>
                    {currentProduct.signalWord}
                  </span>
                </div>

              </div>

              {/* Hazard Statements (Indicaciones H) & Precautionary Statements (Consejos P) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
                
                <div className="bg-red-50/60 p-4 rounded-xl border border-red-200 space-y-2">
                  <h4 className="font-bold text-red-950 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    Indicaciones de Peligro (Frases H)
                  </h4>
                  <ul className="space-y-1 text-red-900 font-medium">
                    {currentProduct.hazardStatements.map((h, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-red-600 font-bold">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-200 space-y-2">
                  <h4 className="font-bold text-blue-950 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-blue-600" />
                    Consejos de Prudencia (Frases P)
                  </h4>
                  <ul className="space-y-1 text-blue-900 font-medium">
                    {currentProduct.precautionaryStatements.map((p, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Footer Emergency info */}
              <div className="border-t-2 border-slate-200 pt-4 flex flex-col sm:flex-row justify-between text-xs text-slate-600 gap-2">
                <div>
                  <strong>Teléfono de Emergencia Química Cisproquim Colombia:</strong> 01-8000-916012 / (1) 2886012
                </div>
                <div>
                  <strong>Atención Planta Vasanico:</strong> Bogotá D.C., Colombia • Tel: (601) Vasanico
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: MATRIZ DE INCOMPATIBILIDAD */}
        {activeTab === 'matrix' && (
          <div className="space-y-6">
            
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-2xl text-xs sm:text-sm text-blue-900 leading-relaxed">
              <strong>Regla de Segregación en Planta Vasanico:</strong> Compara la compatibilidad química entre dos familias de materias primas o productos terminados para evitar mezclas peligrosas, explosiones, generación de gases tóxicos o neutralizaciones accidentales.
            </div>

            {/* Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
              
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Clase de Almacenamiento A:
                </label>
                <select
                  value={classA}
                  onChange={(e) => setClassA(e.target.value)}
                  className="w-full bg-white border border-slate-300 font-bold text-slate-900 text-sm rounded-xl p-3 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="Ácido">Ácido (ej. LABSA, Ácido Clorhídrico, Fosfórico)</option>
                  <option value="Alcalí/Base">Alcalí/Base (ej. Soda Cáustica, Potasa, Silicato)</option>
                  <option value="Oxidante">Oxidante (ej. Hipoclorito de Sodio, Peróxido)</option>
                  <option value="Inerte/Tensioactivo">Inerte/Tensioactivo (ej. SLES, Betaína, Glicerina)</option>
                  <option value="Solvente Inflamable">Solvente Inflamable (ej. Isopropanol, Terpenos)</option>
                  <option value="Ammonio Cuaternario">Ammonio Cuaternario (ej. Benzalconio 5ta Gen)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Clase de Almacenamiento B:
                </label>
                <select
                  value={classB}
                  onChange={(e) => setClassB(e.target.value)}
                  className="w-full bg-white border border-slate-300 font-bold text-slate-900 text-sm rounded-xl p-3 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="Ácido">Ácido (ej. LABSA, Ácido Clorhídrico, Fosfórico)</option>
                  <option value="Alcalí/Base">Alcalí/Base (ej. Soda Cáustica, Potasa, Silicato)</option>
                  <option value="Oxidante">Oxidante (ej. Hipoclorito de Sodio, Peróxido)</option>
                  <option value="Inerte/Tensioactivo">Inerte/Tensioactivo (ej. SLES, Betaína, Glicerina)</option>
                  <option value="Solvente Inflamable">Solvente Inflamable (ej. Isopropanol, Terpenos)</option>
                  <option value="Ammonio Cuaternario">Ammonio Cuaternario (ej. Benzalconio 5ta Gen)</option>
                </select>
              </div>

            </div>

            {/* Result Box */}
            <div className={`p-6 sm:p-8 rounded-3xl border-2 transition-all space-y-4 ${
              currentCompat.status === 'Incompatible'
                ? 'bg-red-50 border-red-500 text-red-950'
                : currentCompat.status === 'Precaución'
                ? 'bg-amber-50 border-amber-500 text-amber-950'
                : 'bg-emerald-50 border-emerald-500 text-emerald-950'
            }`}>
              <div className="flex items-center space-x-3">
                {currentCompat.status === 'Incompatible' && <XCircle className="w-10 h-10 text-red-600 flex-shrink-0" />}
                {currentCompat.status === 'Precaución' && <AlertTriangle className="w-10 h-10 text-amber-600 flex-shrink-0" />}
                {currentCompat.status === 'Compatible' && <CheckCircle2 className="w-10 h-10 text-emerald-600 flex-shrink-0" />}

                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest block opacity-75">
                    Dictamen de Almacenamiento Conjunto
                  </span>
                  <h3 className="text-2xl font-black">
                    {currentCompat.status === 'Incompatible' && '⛔ INCOMPATIBLES - PROHIBIDO ALMACENAR O MEZCLAR'}
                    {currentCompat.status === 'Precaución' && '⚠️ PRECAUCIÓN - SEPARACIÓN CON MEDIDAS ESPECIALES'}
                    {currentCompat.status === 'Compatible' && '✅ COMPATIBLES - ALMACENAMIENTO PERMITIDO'}
                  </h3>
                </div>
              </div>

              <div className="text-sm font-medium leading-relaxed bg-white/80 p-4 rounded-xl border border-current/20">
                <strong>Fundamento Técnico Vasanico:</strong> {currentCompat.reason}
              </div>
            </div>

            {/* Quick Storage Matrix Grid Table */}
            <div className="overflow-x-auto border border-slate-200 rounded-2xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-white font-bold uppercase">
                  <tr>
                    <th className="p-3">SGA Matrix</th>
                    <th className="p-3">Ácido</th>
                    <th className="p-3">Alcalí/Base</th>
                    <th className="p-3">Oxidante</th>
                    <th className="p-3">Solvente</th>
                    <th className="p-3">Inerte</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
                  <tr className="bg-slate-50">
                    <td className="p-3 font-bold bg-slate-200">Ácido</td>
                    <td className="p-3 bg-emerald-100 text-emerald-900 font-bold">🟢 OK</td>
                    <td className="p-3 bg-red-100 text-red-900 font-bold">🔴 INCOMP.</td>
                    <td className="p-3 bg-red-100 text-red-900 font-bold">🔴 GAS Cl2!</td>
                    <td className="p-3 bg-amber-100 text-amber-900 font-bold">🟡 PRECAU.</td>
                    <td className="p-3 bg-emerald-100 text-emerald-900 font-bold">🟢 OK</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold bg-slate-200">Alcalí/Base</td>
                    <td className="p-3 bg-red-100 text-red-900 font-bold">🔴 INCOMP.</td>
                    <td className="p-3 bg-emerald-100 text-emerald-900 font-bold">🟢 OK</td>
                    <td className="p-3 bg-amber-100 text-amber-900 font-bold">🟡 PRECAU.</td>
                    <td className="p-3 bg-amber-100 text-amber-900 font-bold">🟡 PRECAU.</td>
                    <td className="p-3 bg-emerald-100 text-emerald-900 font-bold">🟢 OK</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="p-3 font-bold bg-slate-200">Oxidante</td>
                    <td className="p-3 bg-red-100 text-red-900 font-bold">🔴 GAS Cl2!</td>
                    <td className="p-3 bg-amber-100 text-amber-900 font-bold">🟡 PRECAU.</td>
                    <td className="p-3 bg-emerald-100 text-emerald-900 font-bold">🟢 OK</td>
                    <td className="p-3 bg-red-100 text-red-900 font-bold">🔴 EXPLOSIVO</td>
                    <td className="p-3 bg-emerald-100 text-emerald-900 font-bold">🟢 OK</td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* TAB 3: PICTOGRAMAS GHS */}
        {activeTab === 'pictograms' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-16 h-16 bg-white border-4 border-red-600 rounded-xl flex items-center justify-center transform rotate-45 mx-auto my-3 shadow">
                <Droplet className="w-8 h-8 text-slate-900 transform -rotate-45" />
              </div>
              <h3 className="font-bold text-center text-slate-900 text-base">GHS05 - Corrosivo</h3>
              <p className="text-xs text-slate-600 leading-relaxed text-center">
                Sustancias que causan quemaduras irreversibles en la piel y corroen metales.
              </p>
              <div className="bg-white p-3 rounded-xl border text-xs font-mono text-slate-800">
                <strong>En Vasanico:</strong> Soda Cáustica 50%, LABSA 96%, Desengrasante Heavy Duty, Hipoclorito 13%.
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-16 h-16 bg-white border-4 border-red-600 rounded-xl flex items-center justify-center transform rotate-45 mx-auto my-3 shadow">
                <AlertTriangle className="w-8 h-8 text-amber-600 transform -rotate-45" />
              </div>
              <h3 className="font-bold text-center text-slate-900 text-base">GHS07 - Signo de Exclamación / Nocivo</h3>
              <p className="text-xs text-slate-600 leading-relaxed text-center">
                Irritación cutánea, ocular o respiratoria, toxicidad aguda leve.
              </p>
              <div className="bg-white p-3 rounded-xl border text-xs font-mono text-slate-800">
                <strong>En Vasanico:</strong> Detergente Concentrado X_X, Suavizante textil, Limpiadores multiusos.
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-16 h-16 bg-white border-4 border-red-600 rounded-xl flex items-center justify-center transform rotate-45 mx-auto my-3 shadow">
                <Biohazard className="w-8 h-8 text-emerald-700 transform -rotate-45" />
              </div>
              <h3 className="font-bold text-center text-slate-900 text-base">GHS09 - Medio Ambiente</h3>
              <p className="text-xs text-slate-600 leading-relaxed text-center">
                Tóxico para la vida acuática con efectos duraderos. Requiere tratamiento de efluentes.
              </p>
              <div className="bg-white p-3 rounded-xl border text-xs font-mono text-slate-800">
                <strong>En Vasanico:</strong> Amonio Cuaternario concentrado, Sanitizante Clorado, Fragancias puras.
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: LECTOR FDS 16 SECCIONES */}
        {activeTab === 'hds' && (
          <div className="space-y-6">
            <div className="bg-slate-900 text-white p-6 rounded-2xl space-y-2">
              <h3 className="text-lg font-extrabold text-cyan-400">
                Estructura Normativa FDS / HDS (16 Secciones - Decreto 1496 Colombia)
              </h3>
              <p className="text-xs text-slate-300">
                Todo producto e insumo en las plantas de Vasanico debe contar con Ficha de Datos de Seguridad actualizada en español.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium text-slate-700">
              {[
                { num: 1, name: 'Identificación del producto y empresa (Vasanico S.A.S.)' },
                { num: 2, name: 'Identificación de los peligros (Pictogramas y Frases H/P)' },
                { num: 3, name: 'Composición / Información sobre componentes' },
                { num: 4, name: 'Primeros auxilios (Lavaojos, Ingestión, Inhalación)' },
                { num: 5, name: 'Medidas de lucha contra incendios' },
                { num: 6, name: 'Medidas en caso de vertido accidental (Diques, neutralización)' },
                { num: 7, name: 'Manipulación y almacenamiento (Matriz de incompatibilidad)' },
                { num: 8, name: 'Controles de exposición / Protección personal (EPP)' },
                { num: 9, name: 'Propiedades físicas y químicas (pH, Viscosidad, Densidad)' },
                { num: 10, name: 'Estabilidad y reactividad' },
                { num: 11, name: 'Información toxicológica' },
                { num: 12, name: 'Información ecotoxicológica' },
                { num: 13, name: 'Consideraciones relativas a la eliminación' },
                { num: 14, name: 'Información relativa al transporte (UN Code)' },
                { num: 15, name: 'Información reglamentaria (Decreto 1496/2018)' },
                { num: 16, name: 'Otras informaciones y revisiones' },
              ].map((s) => (
                <div key={s.num} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center space-x-3">
                  <span className="w-7 h-7 bg-blue-600 text-white font-bold rounded-lg flex items-center justify-center text-xs flex-shrink-0">
                    {s.num}
                  </span>
                  <span>{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
