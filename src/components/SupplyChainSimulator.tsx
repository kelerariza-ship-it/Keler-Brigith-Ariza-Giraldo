import React, { useState } from 'react';
import { 
  Truck, 
  Building2, 
  ShoppingBag, 
  AlertTriangle, 
  CheckCircle2, 
  RotateCcw, 
  Info, 
  Award,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

interface SupplyChainSimulatorProps {
  onUnlockSupplyBadge?: () => void;
}

export const SupplyChainSimulator: React.FC<SupplyChainSimulatorProps> = ({
  onUnlockSupplyBadge,
}) => {
  // Inputs
  const [dailyDemandKg, setDailyDemandKg] = useState<number>(2500); // kg/day SLES demand
  const [leadTimeDays, setLeadTimeDays] = useState<number>(6);      // Lead time from overseas/local supplier
  const [safetyStockKg, setSafetyStockKg] = useState<number>(4000); // Safety Stock in warehouse
  const [currentStockKg, setCurrentStockKg] = useState<number>(18000); // Current Physical Stock in plant tanks
  const [changeoverHours, setChangeoverHours] = useState<number>(2.5); // CIP Washing & changeover time

  // Calculations
  // Reorder Point = (Demand/day * LeadTime) + SafetyStock
  const reorderPointKg = (dailyDemandKg * leadTimeDays) + safetyStockKg;

  // Days of Inventory Remaining = CurrentStock / DailyDemand
  const daysOfCoverage = Number((currentStockKg / dailyDemandKg).toFixed(1));

  // Risk of Stoppage Logic
  // If currentStock <= reorderPointKg and leadTimeDays > daysOfCoverage => HIGH RISK OF PLANT STOPPAGE!
  const isBelowReorderPoint = currentStockKg <= reorderPointKg;
  const isStoppageImminent = daysOfCoverage < leadTimeDays;

  let riskLevel: 'BAJO' | 'MODERADO' | 'CRÍTICO' = 'BAJO';
  if (isStoppageImminent) {
    riskLevel = 'CRÍTICO';
  } else if (isBelowReorderPoint) {
    riskLevel = 'MODERADO';
  } else {
    riskLevel = 'BAJO';
  }

  // Cost Efficiency of CIP Changeovers
  const changeoverLossCost = Number((changeoverHours * 350).toFixed(0)); // $350 USD per hour of idle line + wash water

  const isOptimalSupplySynergy = riskLevel === 'BAJO' && safetyStockKg >= (dailyDemandKg * 1.5) && changeoverHours <= 2.0;

  const handleReset = () => {
    setDailyDemandKg(2500);
    setLeadTimeDays(6);
    setSafetyStockKg(4000);
    setCurrentStockKg(18000);
    setChangeoverHours(2.5);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 border-b border-slate-800">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-indigo-500/20 border border-indigo-400/30 px-3 py-1 rounded-full text-xs font-semibold text-indigo-300 mb-2">
              <Truck className="w-3.5 h-3.5" />
              <span>Sinergia Tripartita Detergente X_X</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Simulador de Integración: Producción 🔗 Logística 🔗 Compras
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Garantiza la continuidad operativa calculando Puntos de Reorden (ROP), Cobertura de Stock de Seguridad y tiempos de tránsito (Lead Time).
            </p>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restablecer Parámetros</span>
          </button>
        </div>
      </div>

      {/* Visual Synergy Triad Diagram */}
      <div className="p-6 bg-slate-50 border-b border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          
          <div className="bg-white p-4 rounded-xl border border-blue-200 shadow-sm relative">
            <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mx-auto mb-2 font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">1. PRODUCCIÓN</h4>
            <p className="text-xs text-slate-500 mt-1">
              Demanda diaria de insumo: <strong className="text-blue-700">{dailyDemandKg} kg/día</strong>
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-indigo-200 shadow-sm relative">
            <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center mx-auto mb-2 font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">2. LOGÍSTICA</h4>
            <p className="text-xs text-slate-500 mt-1">
              Stock Físico en Tanques: <strong className="text-indigo-700">{currentStockKg.toLocaleString()} kg</strong>
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-purple-200 shadow-sm relative">
            <div className="w-10 h-10 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center mx-auto mb-2 font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">3. COMPRAS</h4>
            <p className="text-xs text-slate-500 mt-1">
              Lead Time del Proveedor: <strong className="text-purple-700">{leadTimeDays} días</strong>
            </p>
          </div>

        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-5">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b pb-2">
            Ajuste de Variables Operativas y de Suministro
          </h3>

          {/* Daily Demand */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-800">
              <span>Consumo Diario de Tensioactivo (kg/día)</span>
              <span className="font-mono text-blue-700">{dailyDemandKg.toLocaleString()} kg</span>
            </div>
            <input
              type="range"
              min="1000"
              max="6000"
              step="250"
              value={dailyDemandKg}
              onChange={(e) => setDailyDemandKg(parseInt(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          {/* Lead Time */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-800">
              <span>Lead Time de Tránsito del Proveedor (Días)</span>
              <span className="font-mono text-purple-700">{leadTimeDays} días</span>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              step="1"
              value={leadTimeDays}
              onChange={(e) => setLeadTimeDays(parseInt(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          {/* Current Stock */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-800">
              <span>Stock Actual Físico en Silos (kg)</span>
              <span className="font-mono text-indigo-700">{currentStockKg.toLocaleString()} kg</span>
            </div>
            <input
              type="range"
              min="2000"
              max="35000"
              step="1000"
              value={currentStockKg}
              onChange={(e) => setCurrentStockKg(parseInt(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          {/* Safety Stock */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-800">
              <span>Stock de Seguridad Requerido (kg)</span>
              <span className="font-mono text-emerald-700">{safetyStockKg.toLocaleString()} kg</span>
            </div>
            <input
              type="range"
              min="1000"
              max="10000"
              step="500"
              value={safetyStockKg}
              onChange={(e) => setSafetyStockKg(parseInt(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          {/* Changeover Time */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-800">
              <span>Tiempo de Lavado CIP y Cambio de Formato (Horas)</span>
              <span className="font-mono text-slate-700">{changeoverHours} hrs</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="6.0"
              step="0.5"
              value={changeoverHours}
              onChange={(e) => setChangeoverHours(parseFloat(e.target.value))}
              className="w-full accent-slate-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Dashboard Results Column */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b pb-2">
            Indicadores Clave de Suministro (MRP)
          </h3>

          <div className="grid grid-cols-2 gap-3">
            
            {/* ROP Card */}
            <div className="bg-slate-900 text-white p-4 rounded-xl">
              <div className="text-xs text-slate-400 font-semibold">Punto de Reorden (ROP)</div>
              <div className="text-xl sm:text-2xl font-black font-mono text-cyan-300 mt-1">
                {reorderPointKg.toLocaleString()} kg
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                Trigger automático para Compras
              </div>
            </div>

            {/* Coverage Days */}
            <div className={`p-4 rounded-xl border ${
              daysOfCoverage >= leadTimeDays ? 'bg-emerald-50 border-emerald-300' : 'bg-red-50 border-red-300'
            }`}>
              <div className="text-xs text-slate-600 font-semibold">Días de Cobertura</div>
              <div className="text-2xl font-black font-mono text-slate-900 mt-1">
                {daysOfCoverage} días
              </div>
              <div className="text-[11px] font-medium mt-1">
                {daysOfCoverage >= leadTimeDays ? (
                  <span className="text-emerald-700 font-bold">✓ Cobertura suficiente</span>
                ) : (
                  <span className="text-red-700 font-bold">⚠️ Menor que Lead Time</span>
                )}
              </div>
            </div>

            {/* Changeover Cost */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-600 font-semibold">Costo Parada Lavado CIP</div>
              <div className="text-xl font-bold font-mono text-slate-900 mt-1">
                ${changeoverLossCost} USD
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {changeoverHours <= 2.0 ? 'Optimizado (SMED)' : 'Oportunidad de mejora SMED'}
              </div>
            </div>

            {/* Stoppage Risk Status */}
            <div className={`p-4 rounded-xl border ${
              riskLevel === 'BAJO'
                ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                : riskLevel === 'MODERADO'
                ? 'bg-amber-100 border-amber-400 text-amber-950'
                : 'bg-red-100 border-red-400 text-red-950'
            }`}>
              <div className="text-xs font-semibold">Riesgo Parada de Planta</div>
              <div className="text-xl font-extrabold font-mono mt-1">
                {riskLevel}
              </div>
              <div className="text-[11px] mt-1 font-medium">
                {riskLevel === 'CRÍTICO' && '🚨 Desabastecimiento inminente.'}
                {riskLevel === 'MODERADO' && '⚡ Emitir orden de compra hoy.'}
                {riskLevel === 'BAJO' && '✅ Cadena de valor alineada.'}
              </div>
            </div>

          </div>

          {/* Decision Advice */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs space-y-2">
            <div className="font-bold text-slate-800 flex items-center space-x-1">
              <Info className="w-4 h-4 text-indigo-600" />
              <span>Decisión de Jefatura de Producción:</span>
            </div>
            <p className="text-slate-600">
              {isBelowReorderPoint ? (
                <>El stock físico actual ({currentStockKg.toLocaleString()} kg) es menor o igual al Punto de Reorden ({reorderPointKg.toLocaleString()} kg). <strong className="text-indigo-900">Debes convocar reunión S&OP con Compras para solicitar despacho urgente.</strong></>
              ) : (
                <>El nivel de inventario está dentro de los márgenes de seguridad. Las órdenes de envasado pueden programarse normalmente sin riesgo de parada.</>
              )}
            </p>

            {isOptimalSupplySynergy && onUnlockSupplyBadge && (
              <button
                onClick={onUnlockSupplyBadge}
                className="mt-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-lg text-xs flex items-center justify-center space-x-2 transition cursor-pointer"
              >
                <Award className="w-4 h-4 text-amber-300" />
                <span>Desbloquear Insignia "Sinergia Producción-Logística"</span>
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
