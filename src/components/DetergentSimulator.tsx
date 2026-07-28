import React, { useState } from 'react';
import { 
  Sliders, 
  FlaskConical, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle, 
  DollarSign, 
  Activity, 
  Award,
  Sparkles,
  Info
} from 'lucide-react';

interface DetergentSimulatorProps {
  onUnlockSimBadge?: () => void;
}

export const DetergentSimulator: React.FC<DetergentSimulatorProps> = ({
  onUnlockSimBadge,
}) => {
  // Raw Material Percentages
  const [sles, setSles] = useState<number>(10.0); // SLES %
  const [las, setLas] = useState<number>(4.0);   // LAS %
  const [nacl, setNacl] = useState<number>(1.2);  // NaCl %
  const [phAdjuster, setPhAdjuster] = useState<number>(0.5); // NaOH %
  const [edta, setEdta] = useState<number>(0.2);  // EDTA %
  const [fragrance, setFragrance] = useState<number>(0.3);

  // Derived Water %
  const totalActives = sles + las + nacl + phAdjuster + edta + fragrance;
  const water = Math.max(0, Number((100 - totalActives).toFixed(1)));

  // Fisicochemical Calculations
  // Total Active Matter
  const activeMatter = Number((sles * 0.7 + las * 0.9).toFixed(1)); // SLES is ~70% active, LAS ~90% active

  // Viscosity Model (Salt Curve Bell Shape)
  // Optimal NaCl ratio for SLES is around 1.2% - 1.6%
  const saltRatio = nacl;
  let calculatedViscosity = 300; // Base water viscosity cPs
  if (saltRatio <= 1.5) {
    // Viscosity increases with salt
    calculatedViscosity = 300 + Math.pow(saltRatio * 20, 2) * (sles / 10);
  } else if (saltRatio <= 2.0) {
    // Viscosity peaks around 1.5 - 1.6%
    calculatedViscosity = 1750 - (saltRatio - 1.5) * 1200;
  } else {
    // Salting out - micellar collapse
    calculatedViscosity = Math.max(150, 600 - (saltRatio - 2.0) * 400);
  }
  calculatedViscosity = Math.round(calculatedViscosity);

  // pH Model
  // LAS is acidic (pH ~2), NaOH is alkaline (pH 14).
  let calculatedPh = 7.0;
  const netAlkalinity = phAdjuster * 3.5 - las * 0.4;
  calculatedPh = Number((7.0 + netAlkalinity).toFixed(1));
  calculatedPh = Math.max(2.0, Math.min(13.0, calculatedPh));

  // Cost Model ($ USD / Liter)
  // Costs per kg: SLES $1.8, LAS $2.2, NaCl $0.15, NaOH $1.2, EDTA $3.0, Fragrance $12.0
  const costPerLiter = Number((
    (sles / 100) * 1.8 +
    (las / 100) * 2.2 +
    (nacl / 100) * 0.15 +
    (phAdjuster / 100) * 1.2 +
    (edta / 100) * 3.0 +
    (fragrance / 100) * 12.0 +
    (water / 100) * 0.01
  ).toFixed(3));

  // Status Check
  const isViscosityOk = calculatedViscosity >= 1300 && calculatedViscosity <= 1800;
  const isPhOk = calculatedPh >= 7.5 && calculatedPh <= 8.5;
  const isCostOk = costPerLiter <= 0.48;
  const isSaltingOut = nacl > 2.0;

  const isOptimalBatch = isViscosityOk && isPhOk && isCostOk && !isSaltingOut;

  const handleReset = () => {
    setSles(10.0);
    setLas(4.0);
    setNacl(1.2);
    setPhAdjuster(0.5);
    setEdta(0.2);
    setFragrance(0.3);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
      
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 border-b border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-cyan-900/60 border border-cyan-700/50 px-2.5 py-0.5 rounded text-xs font-mono text-cyan-300 mb-2">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Simulador Reológico Detergente X_X</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Simulador Fisicoquímico de Formulación en Tanque
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Ajusta los parámetros de materia prima y observa la respuesta reológica (viscosidad Brookfield) y costo unitario.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Restablecer Receta</span>
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Sliders */}
        <div className="lg:col-span-7 space-y-5">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2 border-b pb-2">
            <Sliders className="w-4 h-4 text-blue-600" />
            <span>Dosificación de Insumos (Porcentaje en Peso % w/w)</span>
          </h3>

          {/* SLES Slider */}
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-slate-800">
              <span>SLES (Lauril Éter Sulfato de Sodio)</span>
              <span className="font-mono text-blue-700">{sles}%</span>
            </div>
            <input
              type="range"
              min="5.0"
              max="18.0"
              step="0.5"
              value={sles}
              onChange={(e) => setSles(parseFloat(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="text-[11px] text-slate-500">Agente espumante base y generador de micelas.</div>
          </div>

          {/* LAS Slider */}
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-slate-800">
              <span>LAS (Ácido Dodecilbenceno Sulfónico)</span>
              <span className="font-mono text-blue-700">{las}%</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="10.0"
              step="0.5"
              value={las}
              onChange={(e) => setLas(parseFloat(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="text-[11px] text-slate-500">Surfactante aniónico desengrasante fuerte (ácido).</div>
          </div>

          {/* NaCl (Salt) Slider */}
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-slate-800">
              <span>Sal NaCl (Ajuste Reológico / Curva de Sal)</span>
              <span className="font-mono text-amber-700">{nacl}%</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="3.0"
              step="0.1"
              value={nacl}
              onChange={(e) => setNacl(parseFloat(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
            <div className="text-[11px] text-slate-500">
              {nacl > 2.0 ? '⚠️ Alerta: Salting out micelar (pérdida de viscosidad por exceso de sal)' : 'Incrementa la viscosidad entrelazando las micelas.'}
            </div>
          </div>

          {/* pH Adjuster (NaOH) */}
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-slate-800">
              <span>Ajustador de pH (Soda Cáustica 50%)</span>
              <span className="font-mono text-indigo-700">{phAdjuster}%</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="2.0"
              step="0.1"
              value={phAdjuster}
              onChange={(e) => setPhAdjuster(parseFloat(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <div className="text-[11px] text-slate-500">Neutraliza el LAS y alcaliniza la mezcla.</div>
          </div>

          {/* EDTA and Fragrance in 2 columns */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="flex justify-between text-xs font-bold text-slate-800 mb-1">
                <span>EDTA Quelante</span>
                <span className="font-mono">{edta}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.1"
                value={edta}
                onChange={(e) => setEdta(parseFloat(e.target.value))}
                className="w-full accent-slate-600 cursor-pointer"
              />
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="flex justify-between text-xs font-bold text-slate-800 mb-1">
                <span>Fragancia</span>
                <span className="font-mono">{fragrance}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.1"
                value={fragrance}
                onChange={(e) => setFragrance(parseFloat(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Water balance readout */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3 flex justify-between items-center text-xs font-medium text-blue-900">
            <span>Agua Tratada de Balance:</span>
            <span className="font-mono font-bold text-blue-800">{water}% w/w</span>
          </div>
        </div>

        {/* Right Column: Physicochemical Dashboard & Visual Gauge */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2 border-b pb-2">
            <Activity className="w-4 h-4 text-emerald-600" />
            <span>Respuesta en Tiempo Real (Fisicoquímica)</span>
          </h3>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-3">
            
            {/* Viscosity Card */}
            <div className={`p-4 rounded-xl border ${
              isViscosityOk ? 'bg-emerald-50 border-emerald-300' : 'bg-amber-50 border-amber-300'
            }`}>
              <div className="text-xs text-slate-600 font-semibold">Viscosidad (cPs)</div>
              <div className="text-2xl font-black font-mono text-slate-900 mt-1">
                {calculatedViscosity}
              </div>
              <div className="text-[11px] font-medium mt-1">
                {isViscosityOk ? (
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Rango Óptimo (1.3k-1.8k)
                  </span>
                ) : (
                  <span className="text-amber-800 font-bold flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> {calculatedViscosity < 1300 ? 'Baja Viscosidad' : 'Exceso Viscosidad'}
                  </span>
                )}
              </div>
            </div>

            {/* pH Card */}
            <div className={`p-4 rounded-xl border ${
              isPhOk ? 'bg-emerald-50 border-emerald-300' : 'bg-red-50 border-red-300'
            }`}>
              <div className="text-xs text-slate-600 font-semibold">pH en Solución</div>
              <div className="text-2xl font-black font-mono text-slate-900 mt-1">
                {calculatedPh}
              </div>
              <div className="text-[11px] font-medium mt-1">
                {isPhOk ? (
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Rango Óptimo (7.5-8.5)
                  </span>
                ) : (
                  <span className="text-red-700 font-bold flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> {calculatedPh < 7.5 ? 'Muy Ácido' : 'Muy Alcalino'}
                  </span>
                )}
              </div>
            </div>

            {/* Active Matter Card */}
            <div className="p-4 rounded-xl border bg-slate-50 border-slate-200">
              <div className="text-xs text-slate-600 font-semibold">Materia Activa Total</div>
              <div className="text-2xl font-black font-mono text-slate-900 mt-1">
                {activeMatter}%
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Meta comercial Detergente X_X: 10% - 12%
              </div>
            </div>

            {/* Cost per Liter Card */}
            <div className={`p-4 rounded-xl border ${
              isCostOk ? 'bg-blue-50 border-blue-300' : 'bg-amber-50 border-amber-300'
            }`}>
              <div className="text-xs text-slate-600 font-semibold">Costo por Litro</div>
              <div className="text-2xl font-black font-mono text-slate-900 mt-1">
                ${costPerLiter}
              </div>
              <div className="text-[11px] text-slate-600 mt-1 font-medium">
                Target Financiero: ≤ $0.48 / L
              </div>
            </div>

          </div>

          {/* Batch Status Banner */}
          <div className={`p-4 rounded-2xl border ${
            isOptimalBatch
              ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
              : 'bg-slate-100 border-slate-300 text-slate-900'
          }`}>
            <div className="flex items-start space-x-3">
              {isOptimalBatch ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="font-bold text-sm">
                  {isOptimalBatch
                    ? '¡LOTE PERFECTO LIBERADO PARA ENVASADO!'
                    : 'Ajuste Reológico Requerido'}
                </h4>
                <p className="text-xs mt-1">
                  {isOptimalBatch
                    ? 'Has alcanzado el balance de costo, viscosidad Brookfield y estabilidad de pH exigidos en la ficha técnica oficial de Detergente X_X.'
                    : isSaltingOut
                    ? '⚠️ ATENCIÓN: Exceso de sal (NaCl > 2.0%). Las micelas se han desestructurado provocando turbidez. Reduce el % de NaCl.'
                    : !isViscosityOk
                    ? 'La viscosidad está fuera del estándar de envasado (1.300 - 1.800 cPs). Modifica SLES o NaCl.'
                    : !isPhOk
                    ? 'El pH no está neutralizado a rango textil/dermatológico seguro. Ajusta el % de Soda Cáustica.'
                    : 'Costo por litro excede el presupuesto meta de $0.48 USD.'}
                </p>

                {isOptimalBatch && onUnlockSimBadge && (
                  <button
                    onClick={onUnlockSimBadge}
                    className="mt-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg flex items-center space-x-1 transition cursor-pointer"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>Desbloquear Insignia "Ingeniero de Mezclado"</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Technical Note */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-600 space-y-1">
            <div className="font-semibold text-slate-800 flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-blue-600" />
              <span>Criterio de Ingeniería Química:</span>
            </div>
            <p>
              La viscosidad Brookfield a 25°C depende de la temperatura y cizallamiento del agilador. Recuerda purgar la tubería antes de tomar la muestra de laboratorio.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
