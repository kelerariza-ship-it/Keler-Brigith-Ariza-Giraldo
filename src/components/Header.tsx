import React from 'react';
import { UserProfile } from '../types';
import { 
  Sparkles, 
  Award, 
  BarChart3, 
  Globe, 
  Layers, 
  RotateCcw,
  CheckCircle2,
  FileSpreadsheet,
  Users
} from 'lucide-react';

interface HeaderProps {
  profile: UserProfile;
  activeTab: 'dashboard' | 'modules' | 'sga' | 'simulator' | 'evaluation' | 'survey';
  setActiveTab: (tab: 'dashboard' | 'modules' | 'sga' | 'simulator' | 'evaluation' | 'survey') => void;
  onOpenGoogleSitesModal: () => void;
  onResetDiagnostic: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  activeTab,
  setActiveTab,
  onOpenGoogleSitesModal,
  onResetDiagnostic,
}) => {
  const getLevelBadgeColor = (level: string) => {
    switch (level) {
      case 'basico':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'intermedio':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'avanzado':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between py-3 gap-3">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-600 to-indigo-500 p-0.5 flex items-center justify-center shadow-md">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                  <span className="text-cyan-300 font-black text-xs tracking-wider">VAS</span>
                </div>
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-lg font-black tracking-tight text-white">VASANICO S.A.S.</h1>
                  <span className="text-xs bg-emerald-950/80 text-emerald-300 px-2 py-0.5 rounded border border-emerald-700/50 font-mono font-bold">
                    SGA / GHS Colombia
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  Capacitación Adaptativa • Detergente Industrial Vasanico & Líneas Químicas
                </p>
              </div>
            </div>

            {/* Quick Mobile Info */}
            <div className="md:hidden flex items-center gap-2">
              <span className={`text-xs px-2 py-1 rounded-full font-semibold border ${getLevelBadgeColor(profile.assignedLevel)}`}>
                {profile.assignedLevel.toUpperCase()}
              </span>
            </div>
          </div>

          {/* User Profile Bar & Actions */}
          <div className="flex items-center flex-wrap gap-2 justify-center md:justify-end w-full md:w-auto">
            
            {/* User Level Indicator */}
            <div className="hidden sm:flex items-center bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 text-xs gap-2">
              <span className="text-slate-400">Nivel Asignado:</span>
              <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide border ${getLevelBadgeColor(profile.assignedLevel)}`}>
                {profile.assignedLevel}
              </span>
            </div>

            {/* Progress pill */}
            <div className="flex items-center bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 text-xs gap-2">
              <div className="w-16 bg-slate-700 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full transition-all duration-500"
                  style={{ width: `${profile.overallProgress}%` }}
                />
              </div>
              <span className="font-mono text-cyan-300 font-bold">{Math.round(profile.overallProgress)}%</span>
            </div>

            {/* Google Sites Export */}
            <button
              onClick={onOpenGoogleSitesModal}
              className="flex items-center space-x-1.5 bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer"
              title="Obtener código para incrustar en Google Sites"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>Google Sites</span>
            </button>

            {/* Diagnostic Reset Button */}
            <button
              onClick={onResetDiagnostic}
              className="flex items-center space-x-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer"
              title="Volver a realizar diagnóstico de nivel inicial"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden lg:inline">Re-diagnóstico</span>
            </button>
          </div>

        </div>

        {/* Primary Navigation Tabs */}
        <nav className="flex space-x-1 sm:space-x-2 border-t border-slate-800/80 pt-2 pb-1 overflow-x-auto text-xs sm:text-sm">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition cursor-pointer whitespace-nowrap ${
              activeTab === 'dashboard'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Panel General & Diagnóstico</span>
          </button>

          <button
            onClick={() => setActiveTab('modules')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition cursor-pointer whitespace-nowrap ${
              activeTab === 'modules'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Niveles de Curso (3 Niveles / 10 Módulos)</span>
          </button>

          <button
            onClick={() => setActiveTab('sga')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition cursor-pointer whitespace-nowrap ${
              activeTab === 'sga'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Matriz SGA & Etiquetado Vasanico</span>
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition cursor-pointer whitespace-nowrap ${
              activeTab === 'simulator'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>Simuladores de Planta</span>
          </button>

          <button
            onClick={() => setActiveTab('evaluation')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition cursor-pointer whitespace-nowrap ${
              activeTab === 'evaluation'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4 text-amber-400" />
            <span>Evaluación Final & Certificado</span>
          </button>

          <button
            onClick={() => setActiveTab('survey')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition cursor-pointer whitespace-nowrap ${
              activeTab === 'survey'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4 text-emerald-400" />
            <span>5. Seguimiento Corporativo Integral</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
