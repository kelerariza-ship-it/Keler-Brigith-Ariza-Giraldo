import React, { useState, useEffect } from 'react';
import { UserProfile, Module } from './types';
import { MODULES, INITIAL_BADGES } from './data/learningData';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { DiagnosticQuiz } from './components/DiagnosticQuiz';
import { ModuleViewer } from './components/ModuleViewer';
import { DetergentSimulator } from './components/DetergentSimulator';
import { SupplyChainSimulator } from './components/SupplyChainSimulator';
import { AgileResourceSimulator } from './components/AgileResourceSimulator';
import { FinalEvaluation } from './components/FinalEvaluation';
import { CorporateAnalytics } from './components/CorporateAnalytics';
import { SGAMatrices } from './components/SGAMatrices';
import { GoogleSitesModal } from './components/GoogleSitesModal';
import { Layers } from 'lucide-react';

const STORAGE_KEY = 'vasanico_user_profile_v2';

export default function App() {
  // Initial Profile State
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return {
      name: 'Ing. Carlos Rodríguez',
      role: 'nuevo',
      engineering: 'quimica',
      plantArea: 'Línea de Detergentes Líquidos',
      diagnosticCompleted: false,
      assignedLevel: 'basico',
      diagnosticScores: {
        formulation: 50,
        safety: 60,
        leadership: 50,
        quality: 60,
        supplyChain: 40,
      },
      overallProgress: 0,
      completedModules: [],
      badges: INITIAL_BADGES,
      retentionIndex: 75,
      studyTimeMinutes: 45,
      satisfactionScore: 92,
      hasPassedFinalExam: false,
      finalExamScore: 0,
    };
  });

  // Active View State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'modules' | 'sga' | 'simulator' | 'evaluation' | 'survey'>('dashboard');
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [isGoogleSitesModalOpen, setIsGoogleSitesModalOpen] = useState(false);

  // Save profile state on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  }, [profile]);

  // Handlers
  const handleCompleteDiagnostic = (updatedProfile: UserProfile) => {
    setProfile(updatedProfile);
    setActiveTab('dashboard');
  };

  const handleResetDiagnostic = () => {
    setProfile((prev) => ({
      ...prev,
      diagnosticCompleted: false,
    }));
    setActiveTab('dashboard');
  };

  const handleCompleteModule = (moduleId: string) => {
    if (!profile.completedModules.includes(moduleId)) {
      const updatedModules = [...profile.completedModules, moduleId];
      const progressPercent = Math.round((updatedModules.length / MODULES.length) * 100);

      setProfile((prev) => ({
        ...prev,
        completedModules: updatedModules,
        overallProgress: progressPercent,
        retentionIndex: Math.min(100, prev.retentionIndex + 4),
      }));
    }
  };

  const handleUnlockBadge = (badgeId: string) => {
    setProfile((prev) => {
      const exists = prev.badges.find((b) => b.id === badgeId && b.unlocked);
      if (exists) return prev;

      const updatedBadges = prev.badges.map((b) =>
        b.id === badgeId ? { ...b, unlocked: true, unlockedAt: new Date().toLocaleDateString() } : b
      );

      return {
        ...prev,
        badges: updatedBadges,
      };
    });
  };

  const handlePassFinalExam = (score: number) => {
    handleUnlockBadge('jefe-master');
    setProfile((prev) => ({
      ...prev,
      hasPassedFinalExam: true,
      finalExamScore: score,
    }));
  };

  const handleUpdateSatisfaction = (score: number) => {
    setProfile((prev) => ({
      ...prev,
      satisfactionScore: score,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col selection:bg-blue-600 selection:text-white">
      
      {/* Header */}
      <Header
        profile={profile}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setSelectedModule(null);
          setActiveTab(tab);
        }}
        onOpenGoogleSitesModal={() => setIsGoogleSitesModalOpen(true)}
        onResetDiagnostic={handleResetDiagnostic}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* If Diagnostic is not complete, show Diagnostic Quiz first */}
        {!profile.diagnosticCompleted ? (
          <DiagnosticQuiz
            profile={profile}
            onCompleteDiagnostic={handleCompleteDiagnostic}
          />
        ) : (
          <>
            {/* VIEW 1: DASHBOARD */}
            {activeTab === 'dashboard' && !selectedModule && (
              <Dashboard
                profile={profile}
                modules={MODULES}
                onSelectModule={(module) => setSelectedModule(module)}
                onOpenDiagnostic={handleResetDiagnostic}
                onOpenSimulator={() => setActiveTab('simulator')}
                onOpenEvaluation={() => setActiveTab('evaluation')}
              />
            )}

            {/* VIEW 2: MODULE LIST / ROADMAP or ACTIVE MODULE VIEWER */}
            {activeTab === 'modules' && !selectedModule && (
              <div className="space-y-6">
                <div className="bg-slate-900 text-white p-6 rounded-2xl flex justify-between items-center shadow-lg">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold flex items-center space-x-2">
                      <Layers className="w-6 h-6 text-cyan-400" />
                      <span>Catálogo Completo de Módulos (3 Niveles / 10 Módulos)</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      Selecciona cualquier módulo para ver la teoría, video lección HD, flashcards, juego de memoria y mini-quiz evaluativo.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {MODULES.map((m) => {
                    const isDone = profile.completedModules.includes(m.id);
                    return (
                      <div
                        key={m.id}
                        onClick={() => setSelectedModule(m)}
                        className={`bg-white p-6 rounded-2xl border transition cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-md ${
                          isDone ? 'border-emerald-300 ring-1 ring-emerald-500/20' : 'border-slate-200 hover:border-blue-400'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex justify-between items-center text-xs font-mono">
                            <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold">{m.code}</span>
                            <span className="text-slate-500 font-semibold">{m.level.toUpperCase()}</span>
                          </div>
                          <h3 className="font-bold text-slate-900 text-base">{m.title}</h3>
                          <p className="text-xs text-slate-600 leading-relaxed">{m.subtitle}</p>
                        </div>

                        <div className="pt-6 flex justify-between items-center text-xs font-bold text-blue-600 border-t border-slate-100 mt-4">
                          <span>{m.estimatedTime}</span>
                          <span>{isDone ? '✓ Aprobado' : 'Estudiar Módulo →'}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* IF MODULE IS SELECTED (Inside Dashboard or Modules) */}
            {selectedModule && (
              <div className="space-y-4">
                <button
                  onClick={() => setSelectedModule(null)}
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 bg-white border border-slate-200 px-3 py-1.5 rounded-lg flex items-center space-x-1 transition cursor-pointer"
                >
                  <span>← Volver al Menú Principal</span>
                </button>

                <ModuleViewer
                  module={selectedModule}
                  profile={profile}
                  onCompleteModule={handleCompleteModule}
                  onUnlockBadge={handleUnlockBadge}
                />
              </div>
            )}

            {/* VIEW 3: SGA & COMPATIBILITY MATRIX */}
            {activeTab === 'sga' && !selectedModule && (
              <SGAMatrices />
            )}

            {/* VIEW 4: SIMULATORS TAB */}
            {activeTab === 'simulator' && !selectedModule && (
              <div className="space-y-8">
                {/* 1. Agile Decision & Resource Optimization Simulator */}
                <AgileResourceSimulator
                  onUnlockAgileBadge={() => handleUnlockBadge('sim-master')}
                />

                {/* 2. Chemical Formulation Simulator */}
                <DetergentSimulator
                  onUnlockSimBadge={() => handleUnlockBadge('sim-master')}
                />

                {/* 3. Supply Chain Simulator */}
                <SupplyChainSimulator
                  onUnlockSupplyBadge={() => handleUnlockBadge('cadena-sinergia')}
                />
              </div>
            )}

            {/* VIEW 5: FINAL EVALUATION */}
            {activeTab === 'evaluation' && !selectedModule && (
              <FinalEvaluation
                profile={profile}
                onPassFinalExam={handlePassFinalExam}
              />
            )}

            {/* VIEW 6: CORPORATE TRACKING DASHBOARD & SATISFACTION */}
            {activeTab === 'survey' && !selectedModule && (
              <CorporateAnalytics
                currentProfile={profile}
                onUpdateSatisfaction={handleUpdateSatisfaction}
              />
            )}
          </>
        )}

      </main>

      {/* Google Sites Modal */}
      <GoogleSitesModal
        isOpen={isGoogleSitesModalOpen}
        onClose={() => setIsGoogleSitesModalOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-6 border-t border-slate-800 mt-12 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div>
            <span className="text-white font-bold">VASANICO S.A.S. (www.vasanico.com.co)</span> • Planta de Productos Químicos, Detergencia e Higiene Industrial. Cumplimiento SGA (Decreto 1496 / Res. 773 Colombia).
          </div>
          <div className="flex space-x-4">
            <button onClick={() => setIsGoogleSitesModalOpen(true)} className="hover:text-white transition cursor-pointer">
              Incrustar en Google Sites
            </button>
            <button onClick={handleResetDiagnostic} className="hover:text-white transition cursor-pointer">
              Diagnóstico
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
