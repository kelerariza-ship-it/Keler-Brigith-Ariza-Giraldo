import React, { useState } from 'react';
import { UserProfile } from '../types';
import { FINAL_EVALUATION_QUESTIONS } from '../data/learningData';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  Printer, 
  RotateCcw, 
  Sparkles, 
  ShieldCheck, 
  HelpCircle,
  FileText,
  Layers,
  Edit3,
  Check,
  AlertTriangle
} from 'lucide-react';

interface FinalEvaluationProps {
  profile: UserProfile;
  onPassFinalExam: (score: number) => void;
}

// Matching Pairs for Section 2
const MATCHING_ITEMS = [
  { id: 'm1', concept: 'Ácido Sulfónico LABSA 96%', matchId: 'target-1', matchText: 'Surfactante Aniónico Principal de Limpieza' },
  { id: 'm2', concept: 'GHS05 Corrosivo (Rombo Rojo)', matchId: 'target-2', matchText: 'Aplica a Soda 50% y Desengrasante Heavy Duty' },
  { id: 'm3', concept: 'OKR OEE > 85%', matchId: 'target-3', matchText: 'Meta de Eficiencia Global en Línea de Envasado' },
  { id: 'm4', concept: 'SMED < 20 min', matchId: 'target-4', matchText: 'Cambio Rápido de Formato de Garrafas Vasanico' },
];

export const FinalEvaluation: React.FC<FinalEvaluationProps> = ({
  profile,
  onPassFinalExam,
}) => {
  // Multiple Choice Answers
  const [mcAnswers, setMcAnswers] = useState<Record<number, number>>({});
  
  // Matching Section Answers
  const [matchingSelections, setMatchingSelections] = useState<Record<string, string>>({});

  // Open-ended Essay Answer State
  const [openAnswerText, setOpenAnswerText] = useState('');
  const [rubricResult, setRubricResult] = useState<{
    score: number;
    passedPoints: string[];
    missingPoints: string[];
  } | null>(null);

  // Overall Submission State
  const [submitted, setSubmitted] = useState(false);
  const [finalScorePercent, setFinalScorePercent] = useState(0);

  const handleSelectMc = (questionId: number, optionIdx: number) => {
    setMcAnswers({ ...mcAnswers, [questionId]: optionIdx });
  };

  const handleSelectMatching = (conceptId: string, targetId: string) => {
    setMatchingSelections({
      ...matchingSelections,
      [conceptId]: targetId,
    });
  };

  // Rubric Evaluation for Open Answer
  const evaluateOpenAnswer = () => {
    const text = openAnswerText.toLowerCase();
    const passedPoints: string[] = [];
    const missingPoints: string[] = [];

    // Rubric criteria
    if (text.includes('sga') || text.includes('fds') || text.includes('hds') || text.includes('etiqueta')) {
      passedPoints.push('✓ Verificación de FDS/HDS y marcado SGA');
    } else {
      missingPoints.push('x Mencionar consulta de FDS/HDS y etiquetado SGA');
    }

    if (text.includes('epp') || text.includes('guantes') || text.includes('gafas') || text.includes('proteccion')) {
      passedPoints.push('✓ Uso obligatorio de EPP para químicos corrosivos');
    } else {
      missingPoints.push('x Especificar equipo de protección personal (EPP)');
    }

    if (text.includes('neutraliz') || text.includes('contenc') || text.includes('kit') || text.includes('absorb')) {
      passedPoints.push('✓ Protocolo de neutralización y contención física');
    } else {
      missingPoints.push('x Incluir kit antiderrames y proceso de neutralización');
    }

    if (text.includes('merma') || text.includes('costo') || text.includes('recupera') || text.includes('okr')) {
      passedPoints.push('✓ Enfoque de reducción de mermas e impacto financiero ($)');
    } else {
      missingPoints.push('x Considerar la cuantificación del impacto en mermas ($)');
    }

    const pointsCount = passedPoints.length;
    const score = Math.round((pointsCount / 4) * 100);

    setRubricResult({
      score,
      passedPoints,
      missingPoints,
    });
  };

  const handleSubmitEvaluation = () => {
    // 1. Multiple Choice Score (50% weight)
    let mcCorrect = 0;
    FINAL_EVALUATION_QUESTIONS.slice(0, 5).forEach((q) => {
      if (mcAnswers[q.id] === q.correctAnswer) mcCorrect++;
    });
    const mcPercent = (mcCorrect / 5) * 100;

    // 2. Matching Score (25% weight)
    let matchingCorrect = 0;
    MATCHING_ITEMS.forEach((item) => {
      if (matchingSelections[item.id] === item.matchId) matchingCorrect++;
    });
    const matchingPercent = (matchingCorrect / MATCHING_ITEMS.length) * 100;

    // 3. Open Essay Rubric Score (25% weight)
    const openPercent = rubricResult ? rubricResult.score : 70;

    // Combined Weighted Final Score
    const totalPercent = Math.round(mcPercent * 0.5 + matchingPercent * 0.25 + openPercent * 0.25);
    setFinalScorePercent(totalPercent);
    setSubmitted(true);

    if (totalPercent >= 70) {
      onPassFinalExam(totalPercent);
    }
  };

  const handlePrintCertificate = () => {
    window.print();
  };

  const isPassed = finalScorePercent >= 70;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-amber-500/20 border border-amber-400/30 px-3 py-1 rounded-full text-xs font-semibold text-amber-300 mb-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Evaluación Multiformato de Salida • Vasanico S.A.S.</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Examen Interactivo Final de Capacitación
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Combina casos de opción múltiple, relación de criterios técnicos y resolución de un caso práctico abierto. Criterio mínimo de aprobación: <strong>≥ 70%</strong>.
            </p>
          </div>

          {submitted && isPassed && (
            <button
              onClick={handlePrintCertificate}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition shadow cursor-pointer print:hidden"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir Certificado Oficial</span>
            </button>
          )}
        </div>
      </div>

      {!submitted ? (
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8 space-y-8">
          
          {/* SECTION 1: Multiple Choice Questions */}
          <div className="space-y-6">
            <h3 className="text-lg font-black text-slate-900 flex items-center space-x-2 border-b border-slate-200 pb-3">
              <FileText className="w-5 h-5 text-blue-600" />
              <span>Sección 1 de 3: Casos Prácticos de Opción Múltiple (50% del Puntaje)</span>
            </h3>

            {FINAL_EVALUATION_QUESTIONS.slice(0, 5).map((q, idx) => (
              <div key={q.id} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
                <div className="flex justify-between items-center text-xs text-slate-500 font-semibold">
                  <span>Pregunta {idx + 1} de 5</span>
                  <span className="bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-md font-bold">{q.category}</span>
                </div>

                <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                  {q.question}
                </h4>
                <p className="text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200">
                  Escenario: "{q.scenario}"
                </p>

                <div className="space-y-2 pt-1">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = mcAnswers[q.id] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectMc(q.id, optIdx)}
                        className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition cursor-pointer flex items-start space-x-3 ${
                          isSelected
                            ? 'border-blue-600 bg-blue-50 text-blue-950 font-bold ring-2 ring-blue-500/20'
                            : 'border-slate-200 hover:border-slate-300 bg-white text-slate-800'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border ${
                          isSelected ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* SECTION 2: Relación de Criterios (Matching Pairs) */}
          <div className="space-y-6 pt-4 border-t border-slate-200">
            <h3 className="text-lg font-black text-slate-900 flex items-center space-x-2 border-b border-slate-200 pb-3">
              <Layers className="w-5 h-5 text-purple-600" />
              <span>Sección 2 de 3: Relación de Criterios Técnicos y SGA (25% del Puntaje)</span>
            </h3>

            <p className="text-xs text-slate-600 bg-purple-50 p-3 rounded-xl border border-purple-200">
              Conecta cada concepto de la columna izquierda con la función o norma correcta en Vasanico S.A.S.:
            </p>

            <div className="grid grid-cols-1 gap-4">
              {MATCHING_ITEMS.map((item) => (
                <div key={item.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="font-bold text-slate-900 text-sm">
                    {item.concept}
                  </div>

                  <select
                    value={matchingSelections[item.id] || ''}
                    onChange={(e) => handleSelectMatching(item.id, e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-purple-500 max-w-md"
                  >
                    <option value="">-- Selecciona el Pareo Técnico --</option>
                    {MATCHING_ITEMS.map((target) => (
                      <option key={target.matchId} value={target.matchId}>
                        {target.matchText}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 3: Open-Ended Case Study with Live Rubric */}
          <div className="space-y-6 pt-4 border-t border-slate-200">
            <h3 className="text-lg font-black text-slate-900 flex items-center space-x-2 border-b border-slate-200 pb-3">
              <Edit3 className="w-5 h-5 text-emerald-600" />
              <span>Sección 3 de 3: Resolución Abierta de Caso Práctico con Rúbrica en Vivo (25% del Puntaje)</span>
            </h3>

            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-2">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-100 px-2.5 py-0.5 rounded-md">
                Caso de Contingencia Vasanico
              </span>
              <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                "Ocurre un derrame no controlado de 200 litros de Desengrasante Industrial Heavy Duty (Ácido/Corrosivo) en el área de mezclado. Redacta la secuencia técnica de respuesta obligatoria incluyendo seguridad SGA, uso de EPP, contención física y cuantificación de mermas ($)."
              </p>
            </div>

            <textarea
              rows={4}
              value={openAnswerText}
              onChange={(e) => setOpenAnswerText(e.target.value)}
              placeholder="Escribe tu propuesta técnica detallando EPP, neutralización, consulta de FDS/HDS y control de mermas..."
              className="w-full p-4 rounded-2xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500"
            />

            <div className="flex justify-between items-center">
              <button
                type="button"
                onClick={evaluateOpenAnswer}
                disabled={openAnswerText.length < 15}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-2 ${
                  openAnswerText.length >= 15
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Evaluar Propuesta con Rúbrica en Vivo</span>
              </button>
            </div>

            {/* Rubric Feedback Output */}
            {rubricResult && (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-300 space-y-2 text-xs">
                <div className="font-bold text-slate-900 flex justify-between items-center">
                  <span>Resultado de Rúbrica Evaluativa:</span>
                  <span className="font-mono text-emerald-600 font-black text-sm">{rubricResult.score}% Cumplimiento</span>
                </div>
                
                <div className="space-y-1 pt-1">
                  {rubricResult.passedPoints.map((p, idx) => (
                    <div key={idx} className="text-emerald-700 font-semibold">{p}</div>
                  ))}
                  {rubricResult.missingPoints.map((m, idx) => (
                    <div key={idx} className="text-amber-700 font-semibold">{m}</div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Submit Button */}
          <div className="pt-6 border-t border-slate-200">
            <button
              onClick={handleSubmitEvaluation}
              disabled={Object.keys(mcAnswers).length < 5}
              className={`w-full py-4 rounded-2xl font-black text-sm sm:text-base shadow-xl transition ${
                Object.keys(mcAnswers).length >= 5
                  ? 'bg-blue-600 hover:bg-blue-500 text-white cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Calcular Nota Final y Generar Certificación Corporativa Vasanico
            </button>
          </div>

        </div>
      ) : (
        /* Final Score & Diploma View */
        <div className="space-y-8">
          
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-xl text-center space-y-3 ${
            isPassed ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}>
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto bg-white shadow-inner">
              {isPassed ? <Award className="w-10 h-10 text-emerald-600" /> : <XCircle className="w-10 h-10 text-amber-600" />}
            </div>

            <h3 className="text-2xl sm:text-3xl font-black">
              {isPassed ? '¡CERTIFICACIÓN APROBADA EN VASANICO S.A.S.!' : 'Examen Completado - Requiere Refuerzo (≥70%)'}
            </h3>

            <div className="text-4xl font-black font-mono my-2">
              Calificación Final Obtenida: {finalScorePercent}%
            </div>

            <p className="text-xs sm:text-sm max-w-xl mx-auto font-medium leading-relaxed">
              {isPassed
                ? '¡Felicitaciones! Has superado el requerimiento corporativo del ≥ 70% de efectividad operativa, garantizando competencias en formulación, SGA y metodologías ágiles.'
                : 'Tu puntaje final es inferior al 70%. Repasa los módulos de seguridad y simuladores e intenta nuevamente.'}
            </p>

            {!isPassed && (
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 bg-amber-600 hover:bg-amber-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow cursor-pointer"
              >
                Reintentar Examen
              </button>
            )}
          </div>

          {/* PRINTABLE DIPLOMA */}
          {isPassed && (
            <div className="bg-white p-8 sm:p-12 rounded-3xl border-4 border-amber-400 shadow-2xl space-y-8 relative overflow-hidden print:border-2 print:m-0">
              
              <div className="text-center space-y-2 border-b-2 border-slate-200 pb-6">
                <div className="text-xs uppercase tracking-widest text-slate-500 font-extrabold">
                  VASANICO S.A.S. (www.vasanico.com.co) • DEPARTAMENTO DE GERENCIA DE PLANTA
                </div>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight">
                  CERTIFICADO DE COMPETENCIA OPERATIVA Y AGILIDAD
                </h2>
                <p className="text-xs text-amber-700 font-bold uppercase tracking-wider">
                  Cumplimiento del Sistema Globalmente Armonizado SGA/GHS & OKRs de Planta
                </p>
              </div>

              <div className="text-center space-y-4 max-w-2xl mx-auto py-4">
                <p className="text-slate-600 text-sm">Se otorga el presente reconocimiento oficial a:</p>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-serif border-b-2 border-slate-900 inline-block px-8 py-1">
                  {profile.name || 'Ingeniero Colaborador Vasanico'}
                </h3>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed pt-3">
                  Por haber superado el programa corporativo con una calificación del <strong>{finalScorePercent}%</strong> (Requerimiento mínimo ≥ 70%), demostrando dominio en la producción de detergentes, seguridad química SGA (Decreto 1496 / Res 773) y optimización ágil de recursos.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-200 text-center text-xs">
                <div>
                  <div className="font-serif font-bold text-slate-900 text-sm border-b border-slate-400 pb-1 max-w-[200px] mx-auto">
                    Gerencia General
                  </div>
                  <div className="text-slate-500 mt-1">Vasanico S.A.S.</div>
                </div>

                <div>
                  <div className="font-serif font-bold text-slate-900 text-sm border-b border-slate-400 pb-1 max-w-[200px] mx-auto">
                    Dirección HSEQ & Calidad
                  </div>
                  <div className="text-slate-500 mt-1">Planta de Productos Químicos</div>
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-400 border-t pt-4 font-mono">
                <span>Código de Certificación: VAS-CERT-{Math.floor(100000 + Math.random() * 900000)}</span>
                <span>Fecha de Emisión: {new Date().toLocaleDateString()}</span>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
};
