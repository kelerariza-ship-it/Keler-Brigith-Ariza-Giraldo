import React, { useState } from 'react';
import { 
  DollarSign, 
  Clock, 
  Trash2, 
  Kanban, 
  Zap, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  BarChart3, 
  RefreshCw, 
  Users, 
  Layers,
  ArrowRight,
  ShieldCheck,
  Award
} from 'lucide-react';

interface Scenario {
  id: string;
  title: string;
  subtitle: string;
  category: 'mermas' | 'tiempos' | 'dinero' | 'agile';
  context: string;
  options: {
    id: string;
    label: string;
    description: string;
    costImpactCOP: number; // Positive = savings, Negative = expense
    timeImpactHours: number; // Positive = time saved per week
    wasteReductionPercent: number; // Positive = % reduction in mermas
    agileFrameworkUsed: string; // e.g., "Kanban WIP Limits", "SMED Sprint", "Kaizen Gemba"
    isOptimal: boolean;
    feedback: string;
    roiMonths: number;
  }[];
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'scen-1',
    title: 'Escenario 1: Reducción de Mermas por Lavado de Reactores (Materia Prima $)',
    subtitle: 'Optimización de Cambio de Producto en Reactor de 10.000 Litros',
    category: 'mermas',
    context: 'En la planta Vasanico, al cambiar la producción de Detergente Líquido Concentrado X_X a Suavizante de Telas en el Reactor R-01, se pierde un promedio del 3.8% de la masa del lote en residuos del reactor que terminan en la planta de tratamiento de aguas (PTAR). Esto representa $8.500.000 COP mensuales en materia prima desperdiciada y $2.100.000 COP en costos de tratamiento efluente.',
    options: [
      {
        id: 'opt-1a',
        label: 'A. Lavado directo con manguera de agua a alta presión sin recuperación',
        description: 'Mantener la práctica tradicional de lavar el reactor con abundante agua hacia el drenaje.',
        costImpactCOP: -2100000,
        timeImpactHours: -5,
        wasteReductionPercent: 0,
        agileFrameworkUsed: 'Método Tradicional Empírico',
        isOptimal: false,
        feedback: '⚠️ Ineficiente: Genera un alto volumen de agua residual efluente (PTAR) y destruye $10M+ COP al mes en producto útil no recuperado.',
        roiMonths: 0,
      },
      {
        id: 'opt-1b',
        label: 'B. Sistema CIP (Clean-In-Place) con Boquillas Rotativas + Tanque de Recuperación Ágil',
        description: 'Instalar boquillas de lavado 360° y almacenar el primer enjuague concentrado como agua de formulación para el siguiente lote de detergente del mismo tipo.',
        costImpactCOP: 7200000,
        timeImpactHours: 8,
        wasteReductionPercent: 2.9,
        agileFrameworkUsed: 'Kaizen & Re-circulación en Cadena Cerrada',
        isOptimal: true,
        feedback: '🎯 ¡Excelente Decisión! Reduces la merma del 3.8% al 0.9%, recuperas $7.2M COP/mes en materia prima y reduces el tiempo de lavado de 90 a 25 minutos.',
        roiMonths: 2.5,
      },
      {
        id: 'opt-1c',
        label: 'C. Programar lotes solo por campañas masivas de 1 mes del mismo producto',
        description: 'Producir grandes volúmenes para no lavar el reactor seguido.',
        costImpactCOP: 1500000,
        timeImpactHours: 2,
        wasteReductionPercent: 1.5,
        agileFrameworkUsed: 'Batching Tradicional (Push)',
        isOptimal: false,
        feedback: '⚠️ Aumenta peligrosamente el costo de inventario estancado en bodega (WIP) y va en contra de la agilidad bajo demanda del cliente.',
        roiMonths: 12,
      },
    ],
  },
  {
    id: 'scen-2',
    title: 'Escenario 2: Tiempos Muertos en Envasado con Metodología SMED & Kanban',
    subtitle: 'Reducción de Tiempo de Cambio de Formato en Línea de Garrafones Vasanico',
    category: 'tiempos',
    context: 'El cambio de formato de envasado (de Garrafa 5 Litros a Frasco 1 Litro) en la Línea L-02 tarda actualmente 120 minutos. Durante este tiempo, 6 operarios permanecen improductivos esperando ajustes mecánicos. Esto genera un cuello de botella que retrasa las entregas a clientes institucionales de Vasanico.',
    options: [
      {
        id: 'opt-2a',
        label: 'A. Sprint SMED Ágil: Separar operaciones Internas vs. Externas y Acoples Rápidos',
        description: 'Pre-ajustar guías y boquillas fuera de línea mientras la máquina aún produce (Operaciones Externas), e instalar perillas de cambio rápido sin herramientas.',
        costImpactCOP: 12500000,
        timeImpactHours: 18,
        wasteReductionPercent: 1.2,
        agileFrameworkUsed: 'Metodología SMED (Single-Minute Exchange of Die)',
        isOptimal: true,
        feedback: '🚀 ¡Impacto Máximo! Reduce el tiempo de cambio de 120 min a sólo 18 min. Se ganan 18 horas de producción activa a la semana, aumentando el OEE en un 14%.',
        roiMonths: 1.8,
      },
      {
        id: 'opt-2b',
        label: 'B. Contratar más mecánicos de mantenimiento para que hagan el cambio más rápido',
        description: 'Aumentar la nómina asignando 2 técnicos adicionales fijos a la línea.',
        costImpactCOP: -4500000,
        timeImpactHours: 4,
        wasteReductionPercent: 0.2,
        agileFrameworkUsed: 'Aumento de Recursos Fijos',
        isOptimal: false,
        feedback: '❌ Costoso e innecesario: Aumenta los costos fijos de nómina sin resolver la causa raíz del desorden y falta de estandarización en la línea.',
        roiMonths: 0,
      },
    ],
  },
  {
    id: 'scen-3',
    title: 'Escenario 3: Implementación de Tablero Kanban y WIP Limits en Planta',
    subtitle: 'Flujo de Trabajo (Pull System) vs. Acumulación de Lotes Intermedios',
    category: 'agile',
    context: 'En el área de formulación y envasado de Vasanico hay 14 lotes de producto en tanques pulmonar esperando ser empacados, mientras la envasadora está parada por falta de cajas. Hay $45.000.000 COP en capital de trabajo bloqueado y riesgo de contaminación cruzada.',
    options: [
      {
        id: 'opt-3a',
        label: 'A. Establecer Tablero Kanban Físico/Digital con Límite de WIP (Máximo 3 Lotes)',
        description: 'Ningún reactor inicia un nuevo lote si hay más de 3 lotes esperando envasado. Se activa sistema PULL sincronizado con empaque.',
        costImpactCOP: 18000000,
        timeImpactHours: 12,
        wasteReductionPercent: 2.1,
        agileFrameworkUsed: 'Kanban WIP (Work In Progress) & Pull System',
        isOptimal: true,
        feedback: '🎉 ¡Sincronización Total! Elimina la saturación de tanques, reduce el lead time de fabricación de 36 horas a 8 horas y libera $30M+ COP de capital de trabajo.',
        roiMonths: 1.1,
      },
      {
        id: 'opt-3b',
        label: 'B. Comprar 5 tanques pulmonares adicionales para almacenar más producto en espera',
        description: 'Aumentar la capacidad de almacenamiento de mezclas no envasadas.',
        costImpactCOP: -28000000,
        timeImpactHours: -2,
        wasteReductionPercent: -0.8,
        agileFrameworkUsed: 'Aumento de Buffer / PUSH',
        isOptimal: false,
        feedback: '❌ Error Estratégico: Oculta el problema real de flujo, desperdicia dinero en tanques y aumenta la merma por producto asentado.',
        roiMonths: 0,
      },
    ],
  },
  {
    id: 'scen-4',
    title: 'Escenario 4: Daily Standups (Reunión Ágil de 10 min) & Sprints de Producción',
    subtitle: 'Gestión de Desviaciones de Calidad y Cumplimiento de Pedidos Críticos',
    category: 'dinero',
    context: 'Se detecta una desviación de viscosidad en la línea de Detergente Institucional. En el modelo antiguo, esto se reportaba al final de la semana, causando la pérdida de 3 lotes completos ($15.000.000 COP). Se requiere un marco ágil de respuesta inmediata.',
    options: [
      {
        id: 'opt-4a',
        label: 'A. Implementar Daily Standup de 10 min al pie de máquina + Sprint Retrospective semanal',
        description: 'Reunión rápida diaria entre Jefe de Producción, Operario, Mantenimiento y Calidad para detectar anomalías al instante.',
        costImpactCOP: 15000000,
        timeImpactHours: 10,
        wasteReductionPercent: 3.5,
        agileFrameworkUsed: 'Scrum Operational Framework & Gemba Walk',
        isOptimal: true,
        feedback: '⭐ ¡Respuesta en Tiempo Real! Al detectar variaciones de viscosidad en los primeros 10 minutos, se corrige la dosificación sin perder ningún lote.',
        roiMonths: 0.5,
      },
      {
        id: 'opt-4b',
        label: 'B. Enviar un informe en Excel semanal a la gerencia general',
        description: 'Esperar al cierre del mes para contabilizar las pérdidas e imputarlas a costos indirectos.',
        costImpactCOP: -15000000,
        timeImpactHours: -8,
        wasteReductionPercent: 0,
        agileFrameworkUsed: 'Gestión Burocrática Reactiva',
        isOptimal: false,
        feedback: '❌ Reactivo y destructivo para la rentabilidad: Los problemas no detectados a tiempo destruyen el margen operativo de la planta.',
        roiMonths: 0,
      },
    ],
  },
];

export const AgileResourceSimulator: React.FC<{
  onUnlockAgileBadge?: () => void;
}> = ({ onUnlockAgileBadge }) => {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const currentScenario = SCENARIOS[activeScenarioIdx];
  const currentSelectedOptionId = selectedOptions[currentScenario.id];

  // Calculate global cumulative impact
  let totalSavingsCOP = 0;
  let totalHoursSaved = 0;
  let totalWasteReducedPercent = 0;
  let optimalChoicesCount = 0;

  SCENARIOS.forEach((scen) => {
    const optId = selectedOptions[scen.id];
    if (optId) {
      const opt = scen.options.find((o) => o.id === optId);
      if (opt) {
        totalSavingsCOP += opt.costImpactCOP;
        totalHoursSaved += opt.timeImpactHours;
        totalWasteReducedPercent += opt.wasteReductionPercent;
        if (opt.isOptimal) optimalChoicesCount++;
      }
    }
  });

  const handleSelectOption = (optionId: string) => {
    setSelectedOptions({
      ...selectedOptions,
      [currentScenario.id]: optionId,
    });
  };

  const handleNextScenario = () => {
    if (activeScenarioIdx < SCENARIOS.length - 1) {
      setActiveScenarioIdx(activeScenarioIdx + 1);
    } else {
      setHasSubmitted(true);
      if (optimalChoicesCount >= 3 && onUnlockAgileBadge) {
        onUnlockAgileBadge();
      }
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 relative">
        <div className="inline-flex items-center space-x-2 bg-indigo-500/20 border border-indigo-400/30 px-3 py-1 rounded-full text-xs font-semibold text-cyan-300 mb-2">
          <Zap className="w-4 h-4 text-cyan-400" />
          <span>Simulador de Decisiones Estratégicas • Vasanico S.A.S.</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
          Optimización Ágil de Recursos (Dinero $, Tiempos ⏱️ y Mermas 📉)
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
          Aplica metodologías ágiles de ingeniería de planta (Scrum, Kanban, SMED y Kaizen) para tomar decisiones críticas que impactan directamente el P&L, eliminan pérdidas de materia prima y aceleran el tiempo de entrega.
        </p>

        {/* Live Metrics Dashboard Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-800">
          
          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-500/20 border border-emerald-400/30 rounded-xl flex items-center justify-center text-emerald-400 shrink-0">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Ahorro Mensual Estimado</span>
              <span className={`text-lg font-black font-mono ${totalSavingsCOP >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                ${totalSavingsCOP.toLocaleString('es-CO')} COP
              </span>
            </div>
          </div>

          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 flex items-center space-x-3">
            <div className="w-10 h-10 bg-cyan-500/20 border border-cyan-400/30 rounded-xl flex items-center justify-center text-cyan-400 shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Tiempo Ganado en Planta</span>
              <span className="text-lg font-black font-mono text-cyan-300">
                +{totalHoursSaved} Horas/Semana
              </span>
            </div>
          </div>

          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-500/20 border border-purple-400/30 rounded-xl flex items-center justify-center text-purple-400 shrink-0">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Reducción de Mermas</span>
              <span className="text-lg font-black font-mono text-purple-300">
                -{totalWasteReducedPercent.toFixed(1)}% de Pérdida
              </span>
            </div>
          </div>

        </div>

      </div>

      <div className="p-6 sm:p-8 space-y-8">
        
        {/* Scenario Progress Tabs */}
        <div className="flex space-x-2 overflow-x-auto pb-2 border-b border-slate-200">
          {SCENARIOS.map((scen, idx) => {
            const isAnswered = !!selectedOptions[scen.id];
            const isActive = idx === activeScenarioIdx;

            return (
              <button
                key={scen.id}
                onClick={() => setActiveScenarioIdx(idx)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs transition cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : isAnswered
                    ? 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                    : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                }`}
              >
                <span>Caso {idx + 1}</span>
                {isAnswered && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
              </button>
            );
          })}
        </div>

        {!hasSubmitted ? (
          <div className="space-y-6 max-w-4xl mx-auto">
            
            {/* Active Scenario Card */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-blue-800 uppercase">
                <Kanban className="w-4 h-4 text-blue-600" />
                <span>Metodología Ágil Vasanico • {currentScenario.subtitle}</span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900">
                {currentScenario.title}
              </h3>

              <p className="text-sm text-slate-700 leading-relaxed bg-white p-4 rounded-xl border border-slate-200">
                {currentScenario.context}
              </p>
            </div>

            {/* Decision Options */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Selecciona la Decisión Operativa / Ágil Apropiada:
              </h4>

              <div className="grid grid-cols-1 gap-4">
                {currentScenario.options.map((opt) => {
                  const isSelected = currentSelectedOptionId === opt.id;

                  return (
                    <div
                      key={opt.id}
                      onClick={() => handleSelectOption(opt.id)}
                      className={`p-5 rounded-2xl border-2 transition cursor-pointer space-y-3 ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/80 shadow-md ring-2 ring-blue-500/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-3">
                        <div className="font-bold text-slate-900 text-base sm:text-lg">
                          {opt.label}
                        </div>

                        <span className="bg-slate-100 text-slate-800 font-mono text-[10px] font-bold px-2.5 py-1 rounded-md shrink-0 border border-slate-200">
                          {opt.agileFrameworkUsed}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {opt.description}
                      </p>

                      {/* Projected Impact Pills */}
                      <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold font-mono">
                        <span className={`px-2.5 py-1 rounded-lg border ${
                          opt.costImpactCOP >= 0
                            ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                            : 'bg-red-100 text-red-900 border-red-300'
                        }`}>
                          Impacto $: {opt.costImpactCOP >= 0 ? '+' : ''}${opt.costImpactCOP.toLocaleString('es-CO')} COP/mes
                        </span>

                        <span className="bg-cyan-100 text-cyan-900 border border-cyan-300 px-2.5 py-1 rounded-lg">
                          Tiempo: {opt.timeImpactHours >= 0 ? '+' : ''}{opt.timeImpactHours} hr/sem
                        </span>

                        <span className="bg-purple-100 text-purple-900 border border-purple-300 px-2.5 py-1 rounded-lg">
                          Merma: -{opt.wasteReductionPercent}%
                        </span>
                      </div>

                      {/* Feedback Reveal if selected */}
                      {isSelected && (
                        <div className={`p-4 rounded-xl text-xs sm:text-sm font-medium space-y-1.5 mt-3 ${
                          opt.isOptimal
                            ? 'bg-emerald-50 text-emerald-950 border border-emerald-300'
                            : 'bg-amber-50 text-amber-950 border border-amber-300'
                        }`}>
                          <div className="font-bold">{opt.feedback}</div>
                          {opt.roiMonths > 0 && (
                            <div className="text-xs opacity-90">
                              ⏱️ Retorno de Inversión (ROI): {opt.roiMonths} meses.
                            </div>
                          )}
                        </div>
                      )}

                    </div>
                  );
                })}
              </div>
            </div>

            {/* Navigation Button */}
            <div className="flex justify-end pt-4">
              <button
                onClick={handleNextScenario}
                disabled={!currentSelectedOptionId}
                className={`px-8 py-3.5 rounded-xl font-bold text-sm shadow transition flex items-center space-x-2 ${
                  currentSelectedOptionId
                    ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>{activeScenarioIdx < SCENARIOS.length - 1 ? 'Siguiente Caso de Decisiones →' : 'Ver Informe de Resultados Ágiles'}</span>
              </button>
            </div>

          </div>
        ) : (
          /* Final Agile Decision Report */
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto space-y-6 text-center">
            
            <div className="w-16 h-16 bg-emerald-100 border-2 border-emerald-400 rounded-2xl flex items-center justify-center text-emerald-600 mx-auto shadow-md">
              <Award className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900">
                Informe de Impacto Financiero y Operativo Vasanico
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
                Evaluación estratégica de tus decisiones en la optimización de dinero, tiempos y mermas mediante metodologías ágiles.
              </p>
            </div>

            {/* Overall Score Box */}
            <div className="bg-white border-2 border-slate-200 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-6 shadow-sm">
              <div>
                <span className="text-xs text-slate-500 font-bold uppercase block">Ahorro Anual Proyectado</span>
                <span className="text-2xl font-black font-mono text-emerald-600">
                  ${(totalSavingsCOP * 12).toLocaleString('es-CO')} COP
                </span>
              </div>

              <div>
                <span className="text-xs text-slate-500 font-bold uppercase block">Horas Liberadas / Año</span>
                <span className="text-2xl font-black font-mono text-cyan-600">
                  {totalHoursSaved * 52} Horas
                </span>
              </div>

              <div>
                <span className="text-xs text-slate-500 font-bold uppercase block">Efectividad de Decisiones</span>
                <span className="text-2xl font-black font-mono text-indigo-600">
                  {Math.round((optimalChoicesCount / SCENARIOS.length) * 100)}%
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-2xl mx-auto bg-blue-50/80 p-4 rounded-2xl border border-blue-200 font-medium">
              {optimalChoicesCount >= 3
                ? '🏆 ¡Excelente Desempeño Gerencial! Has aplicado de forma impecable las metodologías ágiles (SMED, Kanban WIP y Scrum Daily) para maximizar la rentabilidad de Vasanico S.A.S.'
                : '⚠️ Buen intento. Revisa los casos con opciones de menor costo e implementa límites de WIP para optimizar aún más el capital de trabajo.'}
            </p>

            <button
              onClick={() => {
                setHasSubmitted(false);
                setActiveScenarioIdx(0);
              }}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-xl text-xs shadow transition cursor-pointer"
            >
              Reiniciar Simulador de Decisiones
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
