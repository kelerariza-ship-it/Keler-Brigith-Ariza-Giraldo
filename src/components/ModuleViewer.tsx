import React, { useState } from 'react';
import { Module, UserProfile } from '../types';
import { DetergentSimulator } from './DetergentSimulator';
import { SupplyChainSimulator } from './SupplyChainSimulator';
import { AgileResourceSimulator } from './AgileResourceSimulator';
import { MemoryGame } from './MemoryGame';
import { 
  BookOpen, 
  Video, 
  CreditCard, 
  HelpCircle, 
  Sliders, 
  CheckCircle2, 
  Play, 
  Award, 
  ChevronRight, 
  RotateCcw,
  Sparkles,
  Bookmark,
  Clock,
  BrainCircuit
} from 'lucide-react';

interface ModuleViewerProps {
  module: Module;
  profile: UserProfile;
  onCompleteModule: (moduleId: string) => void;
  onUnlockBadge: (badgeId: string) => void;
}

export const ModuleViewer: React.FC<ModuleViewerProps> = ({
  module,
  profile,
  onCompleteModule,
  onUnlockBadge,
}) => {
  const [activeTab, setActiveTab] = useState<'theory' | 'video' | 'flashcards' | 'memory' | 'simulator' | 'quiz'>('theory');

  // Video State
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [videoTimestamp, setVideoTimestamp] = useState('0:00');
  const [videoQuestionAnswered, setVideoQuestionAnswered] = useState<number | null>(null);
  const [activeVideoYoutubeId, setActiveVideoYoutubeId] = useState<string | null>(null);

  // Flashcards State
  const [currentFcIndex, setCurrentFcIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const isCompleted = profile.completedModules.includes(module.id);

  const handleQuizAnswer = (questionIdx: number, optionIdx: number) => {
    setQuizAnswers({
      ...quizAnswers,
      [questionIdx]: optionIdx,
    });
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    module.quiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });

    const percentage = Math.round((correctCount / module.quiz.length) * 100);
    setQuizScore(percentage);
    setQuizSubmitted(true);

    if (percentage >= 70) {
      onCompleteModule(module.id);
      if (module.level === 'basico') onUnlockBadge('quimica-base');
      if (module.level === 'intermedio') onUnlockBadge('seguridad-pro');
      if (module.level === 'avanzado') onUnlockBadge('cadena-sinergia');
    }
  };

  const flashcards = module.flashcards || [];
  const currentFc = flashcards[currentFcIndex];

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      
      {/* Module Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-8 relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono mb-2">
              <span className="bg-blue-600 text-white px-2.5 py-0.5 rounded font-bold">{module.code}</span>
              <span className="text-cyan-300 font-semibold">{module.competency}</span>
              <span className="text-slate-400">• {module.estimatedTime}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {module.title}
            </h2>
            <p className="text-slate-300 text-sm mt-1">{module.subtitle}</p>
          </div>

          <div className="shrink-0 flex items-center space-x-2">
            {isCompleted ? (
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Módulo Completado</span>
              </span>
            ) : (
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3 py-1.5 rounded-xl text-xs font-bold">
                En Progreso
              </span>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-2 mt-6 overflow-x-auto border-t border-slate-800 pt-3 text-xs sm:text-sm">
          <button
            onClick={() => setActiveTab('theory')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl font-semibold transition cursor-pointer whitespace-nowrap ${
              activeTab === 'theory' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>1. Teórico</span>
          </button>

          {module.videoLesson && (
            <button
              onClick={() => setActiveTab('video')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl font-semibold transition cursor-pointer whitespace-nowrap ${
                activeTab === 'video' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Video className="w-4 h-4 text-cyan-300" />
              <span>2. Video HD</span>
            </button>
          )}

          {flashcards.length > 0 && (
            <button
              onClick={() => setActiveTab('flashcards')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl font-semibold transition cursor-pointer whitespace-nowrap ${
                activeTab === 'flashcards' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <CreditCard className="w-4 h-4 text-purple-300" />
              <span>3. Flashcards</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab('memory')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl font-semibold transition cursor-pointer whitespace-nowrap ${
              activeTab === 'memory' ? 'bg-purple-600 text-white shadow' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <BrainCircuit className="w-4 h-4 text-purple-300" />
            <span>4. Juego Memoria (Card Match)</span>
          </button>

          {module.hasSimulator && (
            <button
              onClick={() => setActiveTab('simulator')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl font-semibold transition cursor-pointer whitespace-nowrap ${
                activeTab === 'simulator' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Sliders className="w-4 h-4 text-amber-300" />
              <span>5. Simulador</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl font-semibold transition cursor-pointer whitespace-nowrap ${
              activeTab === 'quiz' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            <span>6. Quiz Evaluativo</span>
          </button>
        </div>
      </div>

      {/* TAB CONTENT */}
      <div className="p-6 sm:p-8">
        
        {/* TAB 1: THEORY */}
        {activeTab === 'theory' && (
          <div className="space-y-8 max-w-4xl">
            <p className="text-slate-700 text-base leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
              {module.description}
            </p>

            {module.topics.map((topic, idx) => (
              <div key={idx} className="space-y-3">
                <h3 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
                  {topic.title}
                </h3>

                <div className="space-y-2 text-slate-700 text-sm sm:text-base leading-relaxed">
                  {topic.content.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {topic.highlights && topic.highlights.length > 0 && (
                  <div className="bg-blue-50/80 border border-blue-200 rounded-xl p-4 space-y-1.5 my-3">
                    <span className="text-xs uppercase font-extrabold text-blue-900 tracking-wider">
                      Aspectos Clave para la Planta Vasanico:
                    </span>
                    <ul className="list-disc list-inside text-xs sm:text-sm text-blue-950 space-y-1 font-medium">
                      {topic.highlights.map((h, hIdx) => (
                        <li key={hIdx}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {topic.industrialKeyPoint && (
                  <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-xs sm:text-sm text-amber-950 font-medium flex items-start space-x-3">
                    <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-900 font-bold block">Punto Crítico de Planta:</strong>
                      {topic.industrialKeyPoint}
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div className="pt-6 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setActiveTab(module.videoLesson ? 'video' : 'quiz')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl flex items-center space-x-2 text-sm shadow cursor-pointer"
              >
                <span>Continuar a la siguiente sección</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: VIDEO LESSON */}
        {activeTab === 'video' && module.videoLesson && (() => {
          const activeYoutubeId = activeVideoYoutubeId || module.videoLesson.youtubeId;
          const isMainVideo = !activeVideoYoutubeId || activeVideoYoutubeId === module.videoLesson.youtubeId;
          const compVideo = module.videoLesson.complementaryVideos?.find(c => c.youtubeId === activeYoutubeId);

          const currentTitle = isMainVideo ? module.videoLesson.title : (compVideo?.title || module.videoLesson.title);
          const currentDuration = isMainVideo ? module.videoLesson.duration : (compVideo?.duration || 'Video Complementario');
          const currentSummary = isMainVideo ? module.videoLesson.summary : (compVideo?.summary || compVideo?.title || '');
          const currentNote = isMainVideo ? module.videoLesson.note : compVideo?.note;

          return (
            <div className="space-y-6 max-w-4xl">
              {/* Complementary Videos Selector Header if present */}
              {module.videoLesson.complementaryVideos && module.videoLesson.complementaryVideos.length > 0 && (
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-extrabold uppercase text-amber-400 tracking-wider">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Videos del Módulo (Video Principal + Material Complementario):</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        setActiveVideoYoutubeId(module.videoLesson!.youtubeId);
                        setIsPlayingVideo(false);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
                        isMainVideo
                          ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-400'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                      }`}
                    >
                      <Video className="w-4 h-4 text-cyan-300" />
                      <span>Video Principal</span>
                    </button>

                    {module.videoLesson.complementaryVideos.map((comp, idx) => (
                      <button
                        key={comp.id || idx}
                        onClick={() => {
                          setActiveVideoYoutubeId(comp.youtubeId);
                          setIsPlayingVideo(false);
                        }}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
                          activeVideoYoutubeId === comp.youtubeId
                            ? 'bg-purple-600 text-white shadow-md ring-2 ring-purple-400'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5 text-purple-300" />
                        <span>Complementario {idx + 1}: {comp.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl relative">
                
                {/* Video Header Controls */}
                <div className="bg-slate-950 p-4 border-b border-slate-800 flex flex-wrap justify-between items-center gap-2 text-xs">
                  <div className="flex items-center space-x-2 text-cyan-300 font-bold">
                    <Video className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="line-clamp-1">{currentTitle}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 rounded font-mono font-bold">
                      ✓ Reproducción Garantizada YouTube HD
                    </span>
                    <span className="text-slate-400 font-mono">
                      {videoTimestamp} / {currentDuration}
                    </span>
                  </div>
                </div>

                {/* Embedded Video Player */}
                <div className="aspect-video bg-black flex flex-col items-center justify-center relative">
                  {!isPlayingVideo ? (
                    <div className="text-center space-y-4 p-8 bg-gradient-to-tr from-slate-950 via-slate-900 to-indigo-950 w-full h-full flex flex-col justify-center items-center">
                      <div 
                        className="w-20 h-20 bg-red-600 hover:bg-red-500 text-white rounded-2xl flex items-center justify-center mx-auto shadow-2xl cursor-pointer transition transform hover:scale-105 border-2 border-white/20"
                        onClick={() => setIsPlayingVideo(true)}
                      >
                        <Play className="w-10 h-10 ml-1 fill-white" />
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-black text-white">{currentTitle}</h3>
                        <p className="text-xs text-slate-300 mt-1 max-w-md mx-auto">
                          Video Lección HD en Vivo • Duración {currentDuration} • Vasanico S.A.S.
                        </p>
                        <button
                          onClick={() => setIsPlayingVideo(true)}
                          className="mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-lg transition cursor-pointer inline-flex items-center space-x-2"
                        >
                          <Play className="w-4 h-4 fill-white" />
                          <span>Haga clic aquí para reproducir Video Real</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <iframe
                      className="w-full h-full rounded-none"
                      src={`https://www.youtube-nocookie.com/embed/${activeYoutubeId}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1`}
                      title={currentTitle}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  )}
                </div>

                {/* Video Key Timestamps (For Main Video) */}
                {isMainVideo && module.videoLesson.keyTimestamps.length > 0 && (
                  <div className="p-4 bg-slate-950 border-t border-slate-800 text-xs text-slate-300 flex flex-wrap gap-3 items-center">
                    <span className="font-bold text-cyan-400 uppercase tracking-wider">Marcadores de Tiempo:</span>
                    {module.videoLesson.keyTimestamps.map((ts, tsIdx) => (
                      <button
                        key={tsIdx}
                        onClick={() => {
                          setIsPlayingVideo(true);
                          setVideoTimestamp(ts.time);
                        }}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-2.5 py-1 rounded-md cursor-pointer transition font-mono flex items-center space-x-1.5"
                      >
                        <Play className="w-3 h-3 text-cyan-400" />
                        <span>{ts.time} - {ts.label}</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Interactive Question Below Video (For Main Video) */}
                {isMainVideo && module.videoLesson.interactiveQuestions.length > 0 && (
                  <div className="p-5 bg-slate-900 border-t border-slate-800 text-xs space-y-2">
                    <div className="font-bold text-cyan-300 flex items-center space-x-1.5 text-sm">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      <span>Comprobación de Aprendizaje en Video (Vasanico S.A.S.):</span>
                    </div>
                    <p className="text-slate-200 font-medium text-xs sm:text-sm">
                      {module.videoLesson.interactiveQuestions[0].question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                      {module.videoLesson.interactiveQuestions[0].options.map((opt, optIdx) => (
                        <button
                          key={optIdx}
                          onClick={() => setVideoQuestionAnswered(optIdx)}
                          className={`p-3 rounded-xl text-left border text-xs font-semibold cursor-pointer transition ${
                            videoQuestionAnswered === optIdx
                              ? optIdx === module.videoLesson!.interactiveQuestions[0].correctIndex
                                ? 'bg-emerald-600 border-emerald-400 text-white font-bold'
                                : 'bg-red-600 border-red-400 text-white font-bold'
                              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}. {opt}
                        </button>
                      ))}
                    </div>
                    {videoQuestionAnswered !== null && (
                      <div className={`p-3 rounded-xl text-xs font-semibold mt-2 ${
                        videoQuestionAnswered === module.videoLesson.interactiveQuestions[0].correctIndex
                          ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300'
                          : 'bg-red-500/20 border border-red-400/40 text-red-300'
                      }`}>
                        {videoQuestionAnswered === module.videoLesson.interactiveQuestions[0].correctIndex
                          ? '¡Respuesta Correcta! Excelente atención al procedimiento mostrado en video.'
                          : 'Incorrecto. Revisa el minuto ' + (module.videoLesson.keyTimestamps[0]?.time || '1:00') + ' del video para verificar el procedimiento de planta.'}
                      </div>
                    )}
                  </div>
                )}

              </div>

              {currentNote && (
                <div className="bg-amber-50 border border-amber-300 p-4 rounded-xl text-xs sm:text-sm text-amber-950 flex items-start space-x-3">
                  <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-900 font-bold block">Nota de Capacitación:</strong>
                    {currentNote}
                  </div>
                </div>
              )}

              {currentSummary && (
                <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <strong>Resumen de la lección:</strong> {currentSummary}
                </p>
              )}
            </div>
          );
        })()}

        {/* TAB 3: FLASHCARDS */}
        {activeTab === 'flashcards' && flashcards.length > 0 && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex justify-between items-center text-xs text-slate-500 font-semibold">
              <span>Tarjeta {currentFcIndex + 1} de {flashcards.length}</span>
              <span className="bg-purple-100 text-purple-800 px-2.5 py-0.5 rounded font-mono">{currentFc.category}</span>
            </div>

            {/* Interactive Flip Card */}
            <div 
              onClick={() => setIsFlipped(!isFlipped)}
              className="min-h-[240px] bg-gradient-to-tr from-slate-900 to-indigo-950 text-white p-8 rounded-2xl shadow-xl border border-indigo-500/30 flex flex-col justify-between cursor-pointer transition transform hover:scale-[1.01]"
            >
              <div className="text-xs uppercase font-extrabold text-cyan-300 tracking-wider">
                {isFlipped ? 'Definición Técnica' : 'Término Químico / Operativo'}
              </div>

              <div className="my-auto text-center">
                {!isFlipped ? (
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {currentFc.term}
                  </h3>
                ) : (
                  <div className="space-y-3">
                    <p className="text-base sm:text-lg text-cyan-100 leading-relaxed font-medium">
                      {currentFc.definition}
                    </p>
                    <p className="text-xs text-slate-300 italic bg-white/10 p-2.5 rounded-xl border border-white/10">
                      Ejemplo de planta: "{currentFc.example}"
                    </p>
                  </div>
                )}
              </div>

              <div className="text-center text-xs text-slate-400 font-mono">
                [Haz clic para girar la tarjeta]
              </div>
            </div>

            {/* Controls */}
            <div className="flex justify-between items-center">
              <button
                onClick={() => {
                  setIsFlipped(false);
                  setCurrentFcIndex((prev) => (prev > 0 ? prev - 1 : flashcards.length - 1));
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-4 py-2 rounded-xl text-xs cursor-pointer"
              >
                Anterior
              </button>

              <button
                onClick={() => setIsFlipped(!isFlipped)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2 rounded-xl text-xs cursor-pointer"
              >
                Voltear Tarjeta
              </button>

              <button
                onClick={() => {
                  setIsFlipped(false);
                  setCurrentFcIndex((prev) => (prev < flashcards.length - 1 ? prev + 1 : 0));
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-4 py-2 rounded-xl text-xs cursor-pointer"
              >
                Siguiente
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: MEMORY GAME (CARD MATCH) */}
        {activeTab === 'memory' && (
          <MemoryGame
            moduleCode={module.code}
            moduleTitle={module.title}
          />
        )}

        {/* TAB 5: SIMULATOR */}
        {activeTab === 'simulator' && module.hasSimulator && (
          <div className="space-y-6">
            {module.hasSimulator === 'formulation' && (
              <DetergentSimulator onUnlockSimBadge={() => onUnlockBadge('sim-master')} />
            )}
            {module.hasSimulator === 'supplyChain' && (
              <>
                <AgileResourceSimulator onUnlockAgileBadge={() => onUnlockBadge('sim-master')} />
                <SupplyChainSimulator onUnlockSupplyBadge={() => onUnlockBadge('cadena-sinergia')} />
              </>
            )}
            {module.hasSimulator === 'troubleshooting' && (
              <DetergentSimulator onUnlockSimBadge={() => onUnlockBadge('sim-master')} />
            )}
          </div>
        )}

        {/* TAB 6: MINI-QUIZ */}
        {activeTab === 'quiz' && (
          <div className="max-w-3xl space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-slate-900">
                Mini-Quiz Evaluativo de Módulo ({module.code})
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Responde las preguntas de verificación. Se requiere una calificación mínima de <strong>70%</strong> para marcar el módulo como aprobado.
              </p>
            </div>

            <div className="space-y-6">
              {module.quiz.map((q, qIdx) => (
                <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {qIdx + 1}. {q.question}
                  </h4>

                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = quizAnswers[qIdx] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleQuizAnswer(qIdx, optIdx)}
                          className={`w-full text-left p-3 rounded-lg border text-xs sm:text-sm transition cursor-pointer flex items-center space-x-2 ${
                            isSelected
                              ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                              : 'border-slate-200 hover:border-slate-300 text-slate-700'
                          }`}
                        >
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold border ${
                            isSelected ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className={`p-3 rounded-lg text-xs ${
                      quizAnswers[qIdx] === q.correctAnswer
                        ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 font-medium'
                        : 'bg-red-50 text-red-900 border border-red-200'
                    }`}>
                      <strong>Explicación:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!quizSubmitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(quizAnswers).length < module.quiz.length}
                className={`w-full py-3.5 rounded-xl font-bold text-sm shadow transition ${
                  Object.keys(quizAnswers).length === module.quiz.length
                    ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                Enviar Respuestas y Calificar Módulo
              </button>
            ) : (
              <div className={`p-6 rounded-2xl border text-center space-y-3 ${
                quizScore >= 70
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}>
                <div className="text-3xl font-black font-mono">Calificación: {quizScore}%</div>
                <p className="text-xs sm:text-sm font-semibold">
                  {quizScore >= 70
                    ? '🎉 ¡Felicidades! Has superado la meta gerencial (>70%). Módulo registrado como completado.'
                    : '⚠️ Obtuviste menos del 70%. Repasa la teoría y vuelve a intentar para aprobar el módulo.'}
                </p>

                {quizScore < 70 && (
                  <button
                    onClick={() => {
                      setQuizSubmitted(false);
                      setQuizAnswers({});
                    }}
                    className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-4 py-2 rounded-xl text-xs cursor-pointer"
                  >
                    Reintentar Quiz
                  </button>
                )}
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
