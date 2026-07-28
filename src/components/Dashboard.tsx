import React from 'react';
import { UserProfile, Module } from '../types';
import { 
  BarChart3, 
  BrainCircuit, 
  CheckCircle2, 
  Award, 
  Clock, 
  Users, 
  FlaskConical, 
  ShieldCheck, 
  Truck, 
  ChevronRight, 
  Sparkles,
  ArrowUpRight,
  Sliders,
  Layers
} from 'lucide-react';

interface DashboardProps {
  profile: UserProfile;
  modules: Module[];
  onSelectModule: (module: Module) => void;
  onOpenDiagnostic: () => void;
  onOpenSimulator: () => void;
  onOpenEvaluation: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  profile,
  modules,
  onSelectModule,
  onOpenDiagnostic,
  onOpenSimulator,
  onOpenEvaluation,
}) => {
  const level1Modules = modules.filter((m) => m.level === 'basico');
  const level2Modules = modules.filter((m) => m.level === 'intermedio');
  const level3Modules = modules.filter((m) => m.level === 'avanzado');

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-semibold text-emerald-300">
              <BrainCircuit className="w-4 h-4 text-emerald-300" />
              <span>Plataforma Vasanico S.A.S. (www.vasanico.com.co)</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Bienvenido, {profile.name || 'Ingeniero de Producción Vasanico'}
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Plan de capacitación adaptativo para <strong>{profile.role === 'nuevo' ? 'Personal de Nuevo Ingreso (Onboarding Vasanico)' : 'Personal Actual (Capacitación Continua Vasanico)'}</strong> en la planta de detergentes, desinfectantes, desengrasantes y productos de aseo.
              <br />
              <span className="text-emerald-300 font-semibold">• Cumplimiento estricto del Sistema Globalmente Armonizado (SGA / GHS - Decreto 1496 & Res. 773 Colombia)</span>
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
            <button
              onClick={onOpenSimulator}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition shadow cursor-pointer"
            >
              <Sliders className="w-4 h-4" />
              <span>Simuladores de Planta</span>
            </button>

            <button
              onClick={onOpenEvaluation}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition shadow cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Evaluación Final</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Retention Index */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-semibold">Retención Cognitiva</div>
            <div className="text-2xl font-black font-mono text-slate-900 mt-0.5">
              {profile.retentionIndex}%
            </div>
            <div className="text-[11px] text-emerald-600 font-bold">Verificación continua</div>
          </div>
        </div>

        {/* Completed Modules */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-semibold">Módulos Aprobados</div>
            <div className="text-2xl font-black font-mono text-slate-900 mt-0.5">
              {profile.completedModules.length} / {modules.length}
            </div>
            <div className="text-[11px] text-slate-500">
              {Math.round((profile.completedModules.length / modules.length) * 100)}% de avance
            </div>
          </div>
        </div>

        {/* Manager Satisfaction Target & OKR */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center shrink-0">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-semibold">Tasa Aprobación / Meta OKR</div>
            <div className="text-2xl font-black font-mono text-slate-900 mt-0.5">
              &gt; 70%
            </div>
            <div className="text-[11px] text-indigo-600 font-bold">Meta: 100% (Aprueba con &gt;70%)</div>
          </div>
        </div>

        {/* Assigned Level */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-semibold">Nivel Asignado</div>
            <div className="text-lg font-black font-mono text-slate-900 capitalize mt-0.5">
              {profile.assignedLevel}
            </div>
            <button onClick={onOpenDiagnostic} className="text-[11px] text-blue-600 font-bold hover:underline">
              Cambiar diagnóstico
            </button>
          </div>
        </div>

      </div>

      {/* Competencies Progress Bars */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <span>Radar de Competencias Operativas (Telemetría de Planta)</span>
          </h3>
          <span className="text-xs text-slate-500">Evaluación continua</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          
          <div className="space-y-1.5">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-700">Formulación y Química de Tensioactivos</span>
              <span className="font-mono text-blue-700">{profile.diagnosticScores.formulation}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div className="bg-blue-600 h-full rounded-full" style={{ width: `${profile.diagnosticScores.formulation}%` }} />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-700">Seguridad Química SGA/GHS e HDS</span>
              <span className="font-mono text-emerald-700">{profile.diagnosticScores.safety}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${profile.diagnosticScores.safety}%` }} />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-700">Control de Calidad y Solución de Fallas</span>
              <span className="font-mono text-amber-700">{profile.diagnosticScores.quality}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div className="bg-amber-600 h-full rounded-full" style={{ width: `${profile.diagnosticScores.quality}%` }} />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-700">Sinergia Producción 🔗 Logística 🔗 Compras</span>
              <span className="font-mono text-purple-700">{profile.diagnosticScores.supplyChain}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div className="bg-purple-600 h-full rounded-full" style={{ width: `${profile.diagnosticScores.supplyChain}%` }} />
            </div>
          </div>

        </div>
      </div>

      {/* ROADMAP: 3 COURSE LEVELS */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-extrabold text-slate-900 flex items-center space-x-2">
            <Layers className="w-6 h-6 text-blue-600" />
            <span>Ruta de Capacitación de 3 Niveles (Detergente X_X)</span>
          </h3>
        </div>

        {/* LEVEL 1: BÁSICO */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center space-x-3">
              <span className="w-8 h-8 bg-blue-600 text-white rounded-xl font-bold font-mono text-sm flex items-center justify-center">
                1
              </span>
              <div>
                <h4 className="font-bold text-slate-900 text-base">Nivel 1: Básico (Fundamentos)</h4>
                <p className="text-xs text-slate-500">¿Qué es un Jefe de Producción?, Materia Prima, Proceso Completo</p>
              </div>
            </div>
            <span className="text-xs bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-full">
              3 Módulos
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {level1Modules.map((m) => {
              const isDone = profile.completedModules.includes(m.id);
              return (
                <div
                  key={m.id}
                  onClick={() => onSelectModule(m)}
                  className={`bg-white p-5 rounded-xl border transition cursor-pointer flex flex-col justify-between hover:shadow-md ${
                    isDone ? 'border-emerald-300 ring-1 ring-emerald-500/20' : 'border-slate-200 hover:border-blue-400'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="font-bold text-blue-600">{m.code}</span>
                      {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                    </div>
                    <h5 className="font-bold text-slate-900 text-sm">{m.title}</h5>
                    <p className="text-xs text-slate-500 line-clamp-2">{m.subtitle}</p>
                  </div>

                  <div className="pt-4 flex justify-between items-center text-xs text-blue-600 font-bold">
                    <span>{m.estimatedTime}</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* LEVEL 2: INTERACTIVO Y SIMULACIÓN */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center space-x-3">
              <span className="w-8 h-8 bg-amber-600 text-white rounded-xl font-bold font-mono text-sm flex items-center justify-center">
                2
              </span>
              <div>
                <h4 className="font-bold text-slate-900 text-base">Nivel 2: Interactivo & Práctico</h4>
                <p className="text-xs text-slate-500">Simuladores Reológicos, Seguridad SGA/GHS, Control de Calidad</p>
              </div>
            </div>
            <span className="text-xs bg-amber-100 text-amber-800 font-bold px-3 py-1 rounded-full">
              3 Módulos Prácticos
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {level2Modules.map((m) => {
              const isDone = profile.completedModules.includes(m.id);
              return (
                <div
                  key={m.id}
                  onClick={() => onSelectModule(m)}
                  className={`bg-white p-5 rounded-xl border transition cursor-pointer flex flex-col justify-between hover:shadow-md ${
                    isDone ? 'border-emerald-300 ring-1 ring-emerald-500/20' : 'border-slate-200 hover:border-amber-400'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="font-bold text-amber-600">{m.code}</span>
                      {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                    </div>
                    <h5 className="font-bold text-slate-900 text-sm">{m.title}</h5>
                    <p className="text-xs text-slate-500 line-clamp-2">{m.subtitle}</p>
                  </div>

                  <div className="pt-4 flex justify-between items-center text-xs text-amber-600 font-bold">
                    <span>{m.hasSimulator ? '⚡ Incluye Simulador' : m.estimatedTime}</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* LEVEL 3: AVANZADO Y CADENA DE VALOR */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center space-x-3">
              <span className="w-8 h-8 bg-emerald-600 text-white rounded-xl font-bold font-mono text-sm flex items-center justify-center">
                3
              </span>
              <div>
                <h4 className="font-bold text-slate-900 text-base">Nivel 3: Avanzado & Cadena de Valor</h4>
                <p className="text-xs text-slate-500">Capacitación de Equipos, Sinergia Producción-Logística-Compras, OEE</p>
              </div>
            </div>
            <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full">
              {level3Modules.length} Módulos Avanzados
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {level3Modules.map((m) => {
              const isDone = profile.completedModules.includes(m.id);
              return (
                <div
                  key={m.id}
                  onClick={() => onSelectModule(m)}
                  className={`bg-white p-5 rounded-xl border transition cursor-pointer flex flex-col justify-between hover:shadow-md ${
                    isDone ? 'border-emerald-300 ring-1 ring-emerald-500/20' : 'border-slate-200 hover:border-emerald-400'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="font-bold text-emerald-600">{m.code}</span>
                      {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                    </div>
                    <h5 className="font-bold text-slate-900 text-sm">{m.title}</h5>
                    <p className="text-xs text-slate-500 line-clamp-2">{m.subtitle}</p>
                  </div>

                  <div className="pt-4 flex justify-between items-center text-xs text-emerald-600 font-bold">
                    <span>{m.estimatedTime}</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Badges Showcase */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
          <Award className="w-5 h-5 text-amber-500" />
          <span>Insignias de Desempeño y Dominio de Planta</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {profile.badges.map((b) => (
            <div
              key={b.id}
              className={`p-3 rounded-xl border text-center transition ${
                b.unlocked
                  ? 'bg-amber-50/80 border-amber-300 text-amber-950 shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'
              }`}
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 bg-amber-100 text-amber-700 font-bold">
                <Award className="w-5 h-5" />
              </div>
              <div className="font-bold text-xs line-clamp-1">{b.title}</div>
              <div className="text-[10px] text-slate-500 mt-1 line-clamp-2">{b.description}</div>
              {b.unlocked && <div className="text-[9px] text-emerald-700 font-bold mt-1">✓ Desbloqueada</div>}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
