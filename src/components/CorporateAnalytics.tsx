import React, { useState } from 'react';
import { UserProfile } from '../types';
import { 
  Users, 
  CheckCircle2, 
  XCircle, 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Award, 
  DollarSign, 
  ShieldCheck, 
  Download, 
  Search, 
  Filter, 
  Star, 
  Sparkles, 
  ChevronRight,
  Activity,
  Zap,
  Building2
} from 'lucide-react';

interface CorporateAnalyticsProps {
  currentProfile: UserProfile;
  onUpdateSatisfaction?: (score: number) => void;
}

interface SimulatedUser {
  id: string;
  name: string;
  role: string;
  group: string;
  status: 'online' | 'active_today' | 'offline';
  progressPercent: number;
  diagnosticScore: number;
  finalExamScore: number;
  isPassed: boolean; // >= 70%
  assignedLevel: string;
  lastActive: string;
}

const INITIAL_USERS_DATA: SimulatedUser[] = [
  { id: 'u-1', name: 'Ing. Carlos Rodríguez', role: 'Jefe de Planta', group: 'Línea Detergentes Líquidos', status: 'online', progressPercent: 100, diagnosticScore: 88, finalExamScore: 92, isPassed: true, assignedLevel: 'Avanzado', lastActive: 'Ahora mismo' },
  { id: 'u-2', name: 'Dra. María Fernanda Gómez', role: 'Analista de Calidad', group: 'Gestión de Calidad & Lab', status: 'online', progressPercent: 100, diagnosticScore: 95, finalExamScore: 98, isPassed: true, assignedLevel: 'Avanzado', lastActive: 'Ahora mismo' },
  { id: 'u-3', name: 'Téc. Jorge Eliécer Parra', role: 'Operario de Reactor R-01', group: 'Línea Detergentes Líquidos', status: 'online', progressPercent: 85, diagnosticScore: 65, finalExamScore: 80, isPassed: true, assignedLevel: 'Intermedio', lastActive: 'Hace 5 min' },
  { id: 'u-4', name: 'Ing. Andrea Restrepo', role: 'Supervisora de Seguridad SGA', group: 'Línea Desengrasantes e Higiene', status: 'online', progressPercent: 90, diagnosticScore: 90, finalExamScore: 94, isPassed: true, assignedLevel: 'Avanzado', lastActive: 'Ahora mismo' },
  { id: 'u-5', name: 'Sr. Alexander Morales', role: 'Operario de Soplado y Embotellado', group: 'Línea Desengrasantes e Higiene', status: 'active_today', progressPercent: 70, diagnosticScore: 50, finalExamScore: 74, isPassed: true, assignedLevel: 'Básico', lastActive: 'Hace 1 hora' },
  { id: 'u-6', name: 'Ing. Gabriel Torres', role: 'Logística y Bodega Insumos', group: 'Onboarding / Nuevo Ingreso', status: 'active_today', progressPercent: 60, diagnosticScore: 40, finalExamScore: 68, isPassed: false, assignedLevel: 'Básico', lastActive: 'Hace 2 horas' },
  { id: 'u-7', name: 'Dra. Patricia Silva', role: 'Supervisora de Formulaciones', group: 'Gestión de Calidad & Lab', status: 'online', progressPercent: 100, diagnosticScore: 92, finalExamScore: 96, isPassed: true, assignedLevel: 'Avanzado', lastActive: 'Ahora mismo' },
  { id: 'u-8', name: 'Téc. Luis Eduardo Castro', role: 'Mantenimiento de Reactores', group: 'Línea Detergentes Líquidos', status: 'offline', progressPercent: 45, diagnosticScore: 55, finalExamScore: 0, isPassed: false, assignedLevel: 'Intermedio', lastActive: 'Ayer' },
];

export const CorporateAnalytics: React.FC<CorporateAnalyticsProps> = ({
  currentProfile,
  onUpdateSatisfaction,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroupFilter, setSelectedGroupFilter] = useState('todos');
  const [satisfactionRating, setSatisfactionRating] = useState(5);
  const [comments, setComments] = useState('');
  const [surveySubmitted, setSurveySubmitted] = useState(false);

  // Filtered users
  const filteredUsers = INITIAL_USERS_DATA.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup = selectedGroupFilter === 'todos' || user.group === selectedGroupFilter;
    return matchesSearch && matchesGroup;
  });

  // Calculate aggregated stats
  const totalUsers = INITIAL_USERS_DATA.length;
  const onlineUsersCount = INITIAL_USERS_DATA.filter(u => u.status === 'online').length;
  const passedUsersCount = INITIAL_USERS_DATA.filter(u => u.isPassed).length;
  const approvalRatePercent = Math.round((passedUsersCount / totalUsers) * 100);
  const avgProgressPercent = Math.round(INITIAL_USERS_DATA.reduce((acc, u) => acc + u.progressPercent, 0) / totalUsers);

  const handleExportPDF = () => {
    alert('📄 Descargando Informe Gerencial de Capacitación Corporativa Vasanico S.A.S. (Formato PDF/Excel)...');
  };

  return (
    <div className="space-y-8">
      
      {/* Top Banner Dashboard */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
        
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/20 border border-emerald-400/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-emerald-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Panel de Seguimiento Integral • Vasanico S.A.S. (www.vasanico.com.co)</span>
            </div>

            <button
              onClick={handleExportPDF}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center space-x-2 transition shadow cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Exportar Reporte Gerencial</span>
            </button>
          </div>

          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Dashboard Corporativo de Capacitación y Desempeño
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Monitoreo en tiempo real de participación, tasa de aprobación (criterio ≥ 70%), avance por grupo de planta e impacto económico en la reducción de mermas y OEE de Vasanico S.A.S.
            </p>
          </div>

          {/* Key KPI Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
            
            {/* KPI 1: Users Online */}
            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 flex items-center space-x-3">
              <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-400/30 rounded-2xl flex items-center justify-center text-emerald-400 shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Usuarios Activos Hoy</span>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-black font-mono text-emerald-400">{onlineUsersCount}</span>
                  <span className="text-xs text-slate-400">/ {totalUsers} Conectados</span>
                </div>
              </div>
            </div>

            {/* KPI 2: Approval Rate */}
            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-500/20 border border-blue-400/30 rounded-2xl flex items-center justify-center text-blue-400 shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Tasa Aprobación (≥70%)</span>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-black font-mono text-cyan-300">{approvalRatePercent}%</span>
                  <span className="text-xs text-emerald-400 font-bold">(Meta: 100%)</span>
                </div>
              </div>
            </div>

            {/* KPI 3: General Progress */}
            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-500/20 border border-purple-400/30 rounded-2xl flex items-center justify-center text-purple-400 shrink-0">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Avance Promedio Programa</span>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-black font-mono text-purple-300">{avgProgressPercent}%</span>
                  <span className="text-xs text-slate-400">Completado</span>
                </div>
              </div>
            </div>

            {/* KPI 4: Financial & OEE Impact */}
            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 flex items-center space-x-3">
              <div className="w-12 h-12 bg-amber-500/20 border border-amber-400/30 rounded-2xl flex items-center justify-center text-amber-400 shrink-0">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Impacto en Mermas ($)</span>
                <div className="text-lg font-black font-mono text-amber-300">
                  +$18.5M COP/mes
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Group Progress Breakdown Cards */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-xl font-black text-slate-900 flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              <span>Avance General del Programa por Grupo y Línea de Planta</span>
            </h3>
            <p className="text-xs text-slate-500">
              Desglose de participación y tasa de graduación por departamentos operativos Vasanico.
            </p>
          </div>
          <span className="text-xs font-bold font-mono text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full w-fit">
            4 Grupos Monitoreados
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-800">
              <span>Línea Detergentes Líquidos</span>
              <span className="text-emerald-600 font-mono">100% Aprobado</span>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">91% Avance</div>
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
              <div className="bg-emerald-500 h-full w-[91%]" />
            </div>
            <p className="text-[10px] text-slate-500">3 Ingenieros / Operarios activos</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-800">
              <span>Gestión de Calidad & Lab</span>
              <span className="text-emerald-600 font-mono">100% Aprobado</span>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">100% Avance</div>
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
              <div className="bg-blue-600 h-full w-[100%]" />
            </div>
            <p className="text-[10px] text-slate-500">2 Analistas capacitadas</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-800">
              <span>Línea Desengrasantes e Higiene</span>
              <span className="text-emerald-600 font-mono">100% Aprobado</span>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">80% Avance</div>
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
              <div className="bg-cyan-500 h-full w-[80%]" />
            </div>
            <p className="text-[10px] text-slate-500">2 Operarios de empaque</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-800">
              <span>Onboarding / Nuevo Ingreso</span>
              <span className="text-amber-600 font-mono">68% En Proceso</span>
            </div>
            <div className="text-2xl font-black text-slate-900 font-mono">60% Avance</div>
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
              <div className="bg-amber-500 h-full w-[60%]" />
            </div>
            <p className="text-[10px] text-slate-500">1 Profesional en nivel básico</p>
          </div>

        </div>

      </div>

      {/* Individual User Tracking Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-xl font-black text-slate-900 flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-600" />
              <span>Seguimiento Individual de Colaboradores (Planta Vasanico)</span>
            </h3>
            <p className="text-xs text-slate-500">
              Detalle en vivo de estado de conexión, diagnósticos y calificación del examen final (≥ 70%).
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Buscar colaborador..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <select
              value={selectedGroupFilter}
              onChange={(e) => setSelectedGroupFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="todos">Todos los Grupos</option>
              <option value="Línea Detergentes Líquidos">Línea Detergentes Líquidos</option>
              <option value="Gestión de Calidad & Lab">Gestión de Calidad & Lab</option>
              <option value="Línea Desengrasantes e Higiene">Línea Desengrasantes e Higiene</option>
              <option value="Onboarding / Nuevo Ingreso">Onboarding / Nuevo Ingreso</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-600 uppercase text-[10px] font-bold border-b border-slate-200">
                <th className="p-3.5">Estado</th>
                <th className="p-3.5">Colaborador / Rol</th>
                <th className="p-3.5">Grupo / Línea</th>
                <th className="p-3.5 text-center">Nivel</th>
                <th className="p-3.5 text-center">Avance</th>
                <th className="p-3.5 text-center">Examen Final</th>
                <th className="p-3.5 text-center">Aprobación (≥70%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-medium">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 transition">
                  
                  {/* Status Indicator */}
                  <td className="p-3.5">
                    <span className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      u.status === 'online'
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : u.status === 'active_today'
                        ? 'bg-cyan-100 text-cyan-900 border border-cyan-300'
                        : 'bg-slate-100 text-slate-600 border border-slate-300'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${
                        u.status === 'online' ? 'bg-emerald-500 animate-pulse' : u.status === 'active_today' ? 'bg-cyan-500' : 'bg-slate-400'
                      }`} />
                      <span>{u.status === 'online' ? 'Conectado' : u.status === 'active_today' ? 'Hoy' : 'Inactivo'}</span>
                    </span>
                  </td>

                  {/* User Name & Role */}
                  <td className="p-3.5">
                    <div className="font-bold text-slate-900 text-sm">{u.name}</div>
                    <div className="text-slate-500 text-[11px]">{u.role}</div>
                  </td>

                  {/* Group */}
                  <td className="p-3.5 text-slate-700">
                    {u.group}
                  </td>

                  {/* Level */}
                  <td className="p-3.5 text-center font-mono font-bold text-indigo-700">
                    {u.assignedLevel}
                  </td>

                  {/* Progress */}
                  <td className="p-3.5 text-center">
                    <div className="font-mono font-bold text-slate-900">{u.progressPercent}%</div>
                    <div className="w-16 bg-slate-200 rounded-full h-1.5 mx-auto overflow-hidden mt-1">
                      <div className="bg-blue-600 h-full" style={{ width: `${u.progressPercent}%` }} />
                    </div>
                  </td>

                  {/* Final Exam */}
                  <td className="p-3.5 text-center font-mono font-bold text-slate-900 text-sm">
                    {u.finalExamScore > 0 ? `${u.finalExamScore}%` : 'Pendiente'}
                  </td>

                  {/* Passed Status */}
                  <td className="p-3.5 text-center">
                    {u.isPassed ? (
                      <span className="inline-flex items-center space-x-1 text-emerald-700 bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded-lg font-bold text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Aprobado (≥70%)</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-lg font-bold text-[11px]">
                        <XCircle className="w-3.5 h-3.5 text-amber-600" />
                        <span>En Proceso</span>
                      </span>
                    )}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* Corporate Satisfaction Rating Section */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-3xl mx-auto space-y-4">
        <h3 className="text-lg font-black text-slate-900 flex items-center space-x-2">
          <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
          <span>Retroalimentación Corporativa de Satisfacción de Planta</span>
        </h3>
        <p className="text-xs text-slate-600">
          Esta métrica retroalimenta directamente el indicador de satisfacción general reportado a la Gerencia de Vasanico.
        </p>

        {!surveySubmitted ? (
          <div className="space-y-4 pt-2">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-700">Tu Calificación del Programa:</span>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setSatisfactionRating(star)}
                    className={`p-1 transition cursor-pointer ${
                      star <= satisfactionRating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'
                    }`}
                  >
                    <Star className="w-6 h-6" />
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={2}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Sugerencias u observaciones corporativas..."
              className="w-full p-3 rounded-xl border border-slate-300 text-xs bg-white"
            />

            <button
              onClick={() => {
                setSurveySubmitted(true);
                if (onUpdateSatisfaction) onUpdateSatisfaction(satisfactionRating * 20);
              }}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow transition cursor-pointer"
            >
              Registrar en Tablero Corporativo
            </button>
          </div>
        ) : (
          <div className="bg-emerald-100 border border-emerald-300 text-emerald-950 p-4 rounded-2xl text-xs font-bold">
            ✓ ¡Retroalimentación registrada exitosamente! Gracias por contribuir al programa de excelencia Vasanico.
          </div>
        )}
      </div>

    </div>
  );
};
