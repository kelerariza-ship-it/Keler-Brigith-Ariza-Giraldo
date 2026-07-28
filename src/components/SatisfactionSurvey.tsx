import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Star, 
  MessageSquare, 
  BarChart3, 
  Sparkles,
  Award
} from 'lucide-react';

interface SatisfactionSurveyProps {
  currentScore: number;
  onUpdateSatisfaction: (score: number) => void;
}

export const SatisfactionSurvey: React.FC<SatisfactionSurveyProps> = ({
  currentScore,
  onUpdateSatisfaction,
}) => {
  const [clarity, setClarity] = useState(5);
  const [relevance, setRelevance] = useState(5);
  const [simulatorsRating, setSimulatorsRating] = useState(5);
  const [practicalValue, setPracticalValue] = useState(5);
  const [comments, setComments] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Calculated satisfaction percentage
  const avgStars = (clarity + relevance + simulatorsRating + practicalValue) / 4;
  const calculatedPercentage = Math.round((avgStars / 5) * 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSatisfaction(calculatedPercentage);
    setSubmitted(true);
  };

  const renderStars = (value: number, setter: (val: number) => void) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setter(star)}
            className={`p-1 rounded-md transition cursor-pointer ${
              star <= value ? 'text-amber-400 fill-amber-400' : 'text-slate-300'
            }`}
          >
            <Star className="w-6 h-6" />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden max-w-3xl mx-auto">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-8">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-semibold text-emerald-300 mb-2">
          <BarChart3 className="w-4 h-4 text-emerald-400" />
          <span>Métrica Gerencial de Calidad (&gt;70%)</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          Encuesta de Satisfacción del Colaborador
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          Las evaluaciones de estos colaboradores permiten superar el 70% de efectividad exigido por la dirección de planta de Detergente X_X.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        
        {/* KPI Display */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <div className="text-xs text-emerald-800 font-bold uppercase tracking-wider">
              Índice de Satisfacción Calculado
            </div>
            <div className="text-3xl font-black font-mono text-emerald-950 mt-1">
              {calculatedPercentage}%
            </div>
            <div className="text-xs text-emerald-700 font-medium mt-1">
              {calculatedPercentage >= 70
                ? '✓ Cumple holgadamente la meta gerencial (>70%)'
                : '⚠️ Por debajo del estándar esperado'}
            </div>
          </div>

          <div className="w-16 h-16 bg-white rounded-2xl border border-emerald-300 flex items-center justify-center text-emerald-600 font-black text-2xl shadow-sm">
            {avgStars.toFixed(1)}★
          </div>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Rating 1 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 gap-2">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">1. Claridad de Explicación Teórica</h4>
                <p className="text-xs text-slate-500">¿El material sobre materias primas y reactores fue claro?</p>
              </div>
              {renderStars(clarity, setClarity)}
            </div>

            {/* Rating 2 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 gap-2">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">2. Relevancia para el Trabajo Diario</h4>
                <p className="text-xs text-slate-500">¿Las situaciones de planta reflejan tu realidad operativa?</p>
              </div>
              {renderStars(relevance, setRelevance)}
            </div>

            {/* Rating 3 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 gap-2">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">3. Utilidad de Simuladores y Videos</h4>
                <p className="text-xs text-slate-500">¿El simulador reológico y de cadena de valor facilitaron tu aprendizaje?</p>
              </div>
              {renderStars(simulatorsRating, setSimulatorsRating)}
            </div>

            {/* Rating 4 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 gap-2">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">4. Valor Práctico General</h4>
                <p className="text-xs text-slate-500">¿Recomendarías este curso a otros ingenieros químicos/industriales?</p>
              </div>
              {renderStars(practicalValue, setPracticalValue)}
            </div>

            {/* Comments */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Comentarios adicionales o sugerencias para la gerencia:
              </label>
              <textarea
                rows={3}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Ej. 'Me sirvió mucho el simulador de mezcla para entender el punto de sal...'"
                className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow transition cursor-pointer text-sm"
            >
              Registrar Evaluación de Satisfacción
            </button>
          </form>
        ) : (
          <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-xl font-bold text-emerald-950">
              ¡Muchas gracias por tu retroalimentación!
            </h3>
            <p className="text-xs sm:text-sm text-emerald-900 max-w-md mx-auto">
              Tu respuesta del <strong>{calculatedPercentage}%</strong> se ha registrado en el panel de Recursos Humanos para certificar el estándar de satisfacción mayor al 70%.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
