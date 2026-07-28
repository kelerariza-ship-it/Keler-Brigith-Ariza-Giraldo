import React, { useState } from 'react';
import { UserProfile, UserRole, UserEngineering, LearningLevel } from '../types';
import { DIAGNOSTIC_QUESTIONS } from '../data/learningData';
import { 
  BrainCircuit, 
  CheckCircle2, 
  ArrowRight, 
  ChevronRight, 
  Sparkles, 
  AlertCircle,
  FlaskConical,
  Building2,
  Users,
  Award,
  Sliders,
  Check,
  XCircle
} from 'lucide-react';

interface DiagnosticQuizProps {
  profile: UserProfile;
  onCompleteDiagnostic: (updatedProfile: UserProfile) => void;
}

export const DiagnosticQuiz: React.FC<DiagnosticQuizProps> = ({
  profile,
  onCompleteDiagnostic,
}) => {
  const [step, setStep] = useState<'profile' | 'quiz' | 'result'>('profile');
  
  // Profile Form State
  const [name, setName] = useState(profile.name || 'Ing. Colaborador Vasanico');
  const [role, setRole] = useState<UserRole>(profile.role || 'nuevo');
  const [engineering, setEngineering] = useState<UserEngineering>(profile.engineering || 'quimica');
  const [plantArea, setPlantArea] = useState(profile.plantArea || 'Línea de Detergentes Líquidos');
  const [learningPathMode, setLearningPathMode] = useState<'adaptive' | 'fixed'>('adaptive');

  // Diagnostic Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);

  // Result state
  const [calculatedLevel, setCalculatedLevel] = useState<LearningLevel>('intermedio');
  const [scores, setScores] = useState({
    formulation: 0,
    safety: 0,
    leadership: 0,
    quality: 0,
    supplyChain: 0,
  });

  const handleOptionSelect = (optionIndex: number) => {
    // Only allow selecting once per question so answer cannot be changed
    if (selectedAnswers[currentQuestionIndex] !== undefined) return;

    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: optionIndex,
    });
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    setShowExplanation(false);
    if (currentQuestionIndex < DIAGNOSTIC_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateDiagnosticResults();
    }
  };

  const calculateDiagnosticResults = () => {
    let formulationScore = 0;
    let safetyScore = 0;
    let qualityScore = 0;
    let leadershipScore = 0;
    let supplyChainScore = 0;

    DIAGNOSTIC_QUESTIONS.forEach((q, idx) => {
      const selectedIndex = selectedAnswers[idx];
      const isCorrect = q.options[selectedIndex]?.isCorrect ?? false;
      const scoreIncrement = isCorrect ? 100 : 30;

      if (q.category === 'formulation') formulationScore += scoreIncrement;
      if (q.category === 'safety') safetyScore += scoreIncrement;
      if (q.category === 'quality') qualityScore += scoreIncrement;
      if (q.category === 'leadership') leadershipScore += scoreIncrement;
      if (q.category === 'supplyChain') supplyChainScore += scoreIncrement;
    });

    const totalScore = (formulationScore + safetyScore + qualityScore + leadershipScore + supplyChainScore) / 5;

    let level: LearningLevel = 'basico';
    if (totalScore >= 75) {
      level = 'avanzado';
    } else if (totalScore >= 45) {
      level = 'intermedio';
    } else {
      level = 'basico';
    }

    const calculatedScores = {
      formulation: Math.min(100, Math.round(formulationScore)),
      safety: Math.min(100, Math.round(safetyScore)),
      quality: Math.min(100, Math.round(qualityScore)),
      leadership: Math.min(100, Math.round(leadershipScore)),
      supplyChain: Math.min(100, Math.round(supplyChainScore)),
    };

    setScores(calculatedScores);
    setCalculatedLevel(level);
    setStep('result');
  };

  const handleFinishDiagnostic = () => {
    const updatedBadges = profile.badges.map((b) =>
      b.id === 'diag-starter' ? { ...b, unlocked: true, unlockedAt: new Date().toLocaleDateString() } : b
    );

    const updated: UserProfile = {
      ...profile,
      name,
      role,
      engineering,
      plantArea,
      diagnosticCompleted: true,
      learningPathMode,
      assignedLevel: calculatedLevel,
      diagnosticScores: scores,
      badges: updatedBadges,
      retentionIndex: Math.round((scores.formulation + scores.safety + scores.quality + scores.supplyChain) / 4),
    };

    onCompleteDiagnostic(updated);
  };

  const currentQ = DIAGNOSTIC_QUESTIONS[currentQuestionIndex];
  const currentSelection = selectedAnswers[currentQuestionIndex];
  const isQuestionAnswered = currentSelection !== undefined;

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white p-6 sm:p-8 relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-400/30 px-3 py-1 rounded-full text-xs font-semibold text-cyan-300 mb-3">
            <BrainCircuit className="w-4 h-4" />
            <span>Plataforma Vasanico S.A.S. (www.vasanico.com.co)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Diagnóstico Inicial de Competencias Vasanico
          </h2>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-2xl">
            Evaluación técnica neutra sin pistas previas para Ingenieros Químicos e Industriales de Vasanico. Cumplimiento SGA (Decreto 1496/2018 & Res. 773/2021).
          </p>
        </div>
      </div>

      {/* STEP 1: Profile Configuration & Path Mode Selection */}
      {step === 'profile' && (
        <div className="p-6 sm:p-8 space-y-6">
          <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-200 pb-3">
            <Users className="w-5 h-5 text-blue-600" />
            <span>Paso 1 de 2: Perfil del Colaborador y Modo de Ruta</span>
          </h3>

          {/* Learning Path Mode Option */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
            <label className="block text-sm font-bold text-slate-900 flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-blue-600" />
              <span>Modalidad de la Ruta de Formación:</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setLearningPathMode('adaptive')}
                className={`p-4 rounded-xl border text-left transition cursor-pointer ${
                  learningPathMode === 'adaptive'
                    ? 'border-blue-600 bg-blue-50 text-blue-950 ring-2 ring-blue-500/20 font-bold'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                <div className="text-sm font-black text-blue-900">Ruta Adaptativa por Diagnóstico (Recomendado)</div>
                <div className="text-xs text-slate-500 mt-1">
                  Ajusta la secuencia de módulos y simuladores según las fortalezas y debilidades detectadas en la prueba inicial.
                </div>
              </button>

              <button
                type="button"
                onClick={() => setLearningPathMode('fixed')}
                className={`p-4 rounded-xl border text-left transition cursor-pointer ${
                  learningPathMode === 'fixed'
                    ? 'border-blue-600 bg-blue-50 text-blue-950 ring-2 ring-blue-500/20 font-bold'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                <div className="text-sm font-black text-slate-900">Ruta Fija Prowess (Secuencial Completa)</div>
                <div className="text-xs text-slate-500 mt-1">
                  Todos los colaboradores cursan los 10 módulos obligatorios en orden estricto de Nivel 1 a Nivel 3.
                </div>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Nombre y Apellidos:
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="Ej. Ing. Carlos Rodríguez"
              />
            </div>

            {/* Area */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Área de Planta / Línea:
              </label>
              <select
                value={plantArea}
                onChange={(e) => setPlantArea(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 text-sm bg-white"
              >
                <option value="Línea de Detergentes Líquidos">Línea de Detergentes Líquidos y Suavizantes</option>
                <option value="Línea de Desengrasantes Industriales">Línea de Desengrasantes y Limpiadores Fuertes</option>
                <option value="Línea de Envasado Rápido">Línea de Envasado Rápido y Soplado</option>
                <option value="Gestión de Calidad e Insumos">Gestión de Calidad y Laboratorio</option>
              </select>
            </div>

            {/* Role Type */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Tipo de Personal:
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('nuevo')}
                  className={`p-3 rounded-xl border text-left transition text-xs sm:text-sm font-medium ${
                    role === 'nuevo'
                      ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div className="font-bold">Nuevo Ingreso</div>
                  <div className="text-xs text-slate-500">Onboarding de Planta</div>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('actual')}
                  className={`p-3 rounded-xl border text-left transition text-xs sm:text-sm font-medium ${
                    role === 'actual'
                      ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div className="font-bold">Personal Actual</div>
                  <div className="text-xs text-slate-500">Capacitación Continua</div>
                </button>
              </div>
            </div>

            {/* Engineering Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Formación Universitaria:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setEngineering('quimica')}
                  className={`p-2.5 rounded-xl border text-center transition text-xs font-semibold ${
                    engineering === 'quimica'
                      ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  Ing. Química
                </button>

                <button
                  type="button"
                  onClick={() => setEngineering('industrial')}
                  className={`p-2.5 rounded-xl border text-center transition text-xs font-semibold ${
                    engineering === 'industrial'
                      ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  Ing. Industrial
                </button>

                <button
                  type="button"
                  onClick={() => setEngineering('operativa')}
                  className={`p-2.5 rounded-xl border text-center transition text-xs font-semibold ${
                    engineering === 'operativa'
                      ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  Gestión Operativa
                </button>
              </div>
            </div>

          </div>

          <div className="pt-4 border-t border-slate-200 flex justify-end">
            <button
              onClick={() => setStep('quiz')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl flex items-center space-x-2 transition shadow-lg cursor-pointer"
            >
              <span>Comenzar Evaluación de Diagnóstico (6 preguntas)</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Diagnostic Questions (No Answers Revealed Before Selection) */}
      {step === 'quiz' && (
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-600">
              <span>Pregunta {currentQuestionIndex + 1} de {DIAGNOSTIC_QUESTIONS.length}</span>
              <span>Categoría: <strong className="text-blue-700">{currentQ.categoryLabel}</strong></span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div 
                className="bg-blue-600 h-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / DIAGNOSTIC_QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-100 px-2.5 py-1 rounded-md">
              {currentQ.categoryLabel}
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-3">
              {currentQ.question}
            </h3>
          </div>

          {/* Options: NEUTRAL BEFORE ANSWER, REVEALS ONLY AFTER SELECTION */}
          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = currentSelection === idx;

              let styleClasses = 'border-slate-200 hover:border-blue-300 hover:bg-slate-50 text-slate-800 bg-white';

              if (isQuestionAnswered) {
                if (opt.isCorrect) {
                  styleClasses = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-500/20';
                } else if (isSelected && !opt.isCorrect) {
                  styleClasses = 'border-amber-500 bg-amber-50 text-amber-950 font-bold';
                } else {
                  styleClasses = 'border-slate-200 bg-slate-50 opacity-60 text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isQuestionAnswered}
                  onClick={() => handleOptionSelect(idx)}
                  className={`w-full text-left p-4 rounded-xl border text-sm sm:text-base font-medium transition cursor-pointer flex items-start space-x-3 ${styleClasses}`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold border ${
                    isSelected
                      ? opt.isCorrect
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-amber-600 text-white border-amber-600'
                      : isQuestionAnswered && opt.isCorrect
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-100 text-slate-600 border-slate-300'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </div>

                  <div className="flex-1 flex justify-between items-center">
                    <span>{opt.text}</span>
                    {isQuestionAnswered && opt.isCorrect && (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md flex items-center space-x-1 shrink-0 ml-2">
                        <Check className="w-3.5 h-3.5" />
                        <span>Respuesta Correcta</span>
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Real-time Technical Feedback AFTER Selection */}
          {showExplanation && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs sm:text-sm text-blue-900 space-y-1">
              <div className="font-bold flex items-center space-x-2 text-blue-800">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Explicación Técnica y Retroalimentación:</span>
              </div>
              <p>{currentQ.options[currentSelection]?.explanation}</p>
            </div>
          )}

          {/* Next Button */}
          <div className="flex justify-end pt-4 border-t border-slate-200">
            <button
              onClick={handleNextQuestion}
              disabled={!isQuestionAnswered}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm flex items-center space-x-2 transition ${
                isQuestionAnswered
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>{currentQuestionIndex < DIAGNOSTIC_QUESTIONS.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultado del Diagnóstico'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

      {/* STEP 3: Diagnostic Results & Adaptive Recommendation */}
      {step === 'result' && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <Sparkles className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">
              ¡Diagnóstico Adaptativo Finalizado!
            </h3>
            <p className="text-slate-600 text-sm">
              El motor ha analizado tus respuestas en las 5 áreas clave de la planta de Vasanico S.A.S.
            </p>
          </div>

          {/* Recommended Path Card */}
          <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-2xl p-6 shadow-xl border border-blue-700">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-extrabold text-cyan-300 tracking-wider">
                  Ruta Recomendada Personalizada
                </span>
                <h4 className="text-2xl font-black text-white capitalize mt-1">
                  Nivel Asignado: <span className="text-cyan-300 font-mono">{calculatedLevel}</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-200 mt-2">
                  {calculatedLevel === 'basico' && 'Comenzarás consolidando las bases de materias primas (LAS/SLES), secuencia de reactores y fundamentos de jefe de producción.'}
                  {calculatedLevel === 'intermedio' && 'Tu perfil muestra buenas bases teóricas. Te asignamos la ruta interactiva enfocada en simuladores reológicos, seguridad SGA y solución de problemas.'}
                  {calculatedLevel === 'avanzado' && '¡Excelente nivel previo! Te priorizamos los módulos avanzados de integración con Logística, Compras y Liderazgo TWI de equipos de planta.'}
                </p>
              </div>

              <div className="text-center sm:text-right shrink-0 bg-white/10 px-5 py-3 rounded-xl border border-white/20">
                <div className="text-xs text-slate-300">Nivel de Entrada</div>
                <div className="text-xl font-bold text-cyan-300 font-mono uppercase">{calculatedLevel}</div>
              </div>
            </div>
          </div>

          {/* Scores breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="bg-slate-50 p-3 rounded-xl border text-center">
              <div className="text-xs text-slate-500 font-medium">Formulación</div>
              <div className="text-lg font-bold text-slate-900">{scores.formulation}%</div>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border text-center">
              <div className="text-xs text-slate-500 font-medium">Seguridad SGA</div>
              <div className="text-lg font-bold text-slate-900">{scores.safety}%</div>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border text-center">
              <div className="text-xs text-slate-500 font-medium">Control Calidad</div>
              <div className="text-lg font-bold text-slate-900">{scores.quality}%</div>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border text-center">
              <div className="text-xs text-slate-500 font-medium">Liderazgo</div>
              <div className="text-lg font-bold text-slate-900">{scores.leadership}%</div>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border text-center col-span-2 sm:col-span-1">
              <div className="text-xs text-slate-500 font-medium">Cadena Valor</div>
              <div className="text-lg font-bold text-slate-900">{scores.supplyChain}%</div>
            </div>
          </div>

          {/* Confirm Button */}
          <div className="flex justify-center pt-4 border-t border-slate-200">
            <button
              onClick={handleFinishDiagnostic}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg flex items-center space-x-2 transition cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Confirmar y Entrar a la Ruta Adaptativa Vasanico</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
