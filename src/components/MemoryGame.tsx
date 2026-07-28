import React, { useState, useEffect } from 'react';
import { 
  BrainCircuit, 
  Sparkles, 
  RotateCcw, 
  CheckCircle2, 
  Trophy, 
  Clock, 
  Zap, 
  ShieldAlert, 
  Flame, 
  FlaskConical, 
  Award,
  Layers
} from 'lucide-react';

export interface MemoryPair {
  id: string;
  pairId: string;
  type: 'concept' | 'match';
  title: string;
  subtitle: string;
  iconName?: string;
  badgeText: string;
}

interface MemoryGameProps {
  moduleCode: string;
  moduleTitle: string;
  onCompleteGame?: (scorePercent: number) => void;
}

// Preset card decks tailored to Vasanico modules
const DEFAULT_DECKS: Record<string, { cardA: string; cardB: string; icon: string; category: string }[]> = {
  default: [
    { cardA: 'GHS05 Corrosivo', cardB: 'Soda Cáustica & LABSA 96%', icon: 'ShieldAlert', category: 'Seguridad SGA' },
    { cardA: 'LABSA 96%', cardB: 'Surfactante Aniónico Principal', icon: 'FlaskConical', category: 'Formulación' },
    { cardA: 'SLES 70%', cardB: 'Lauril Éter Sulfato Espumante', icon: 'FlaskConical', category: 'Formulación' },
    { cardA: 'SMED < 20 min', cardB: 'Cambio Rápido de Boquillas', icon: 'Zap', category: 'Agilidad SMED' },
    { cardA: 'OKR OEE > 85%', cardB: 'Eficiencia Global de Envasado', icon: 'Trophy', category: 'OKRs Vasanico' },
    { cardA: 'Kanban WIP = 3', cardB: 'Límite de Tanques Pulmonar', icon: 'Layers', category: 'Metodología PULL' },
  ]
};

export const MemoryGame: React.FC<MemoryGameProps> = ({
  moduleCode,
  moduleTitle,
  onCompleteGame,
}) => {
  const [cards, setCards] = useState<MemoryPair[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Initialize Game
  useEffect(() => {
    initializeDeck();
  }, [moduleCode]);

  // Timer Effect
  useEffect(() => {
    let timer: any;
    if (isGameActive && !isCompleted) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isGameActive, isCompleted]);

  const initializeDeck = () => {
    const rawPairs = DEFAULT_DECKS.default;
    const generatedCards: MemoryPair[] = [];

    rawPairs.forEach((item, idx) => {
      const pairId = `pair-${idx}`;
      
      // Card A
      generatedCards.push({
        id: `${pairId}-a`,
        pairId,
        type: 'concept',
        title: item.cardA,
        subtitle: item.category,
        badgeText: item.category,
      });

      // Card B
      generatedCards.push({
        id: `${pairId}-b`,
        pairId,
        type: 'match',
        title: item.cardB,
        subtitle: item.category,
        badgeText: 'Definición Vasanico',
      });
    });

    // Shuffle cards
    const shuffled = [...generatedCards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlippedIndices([]);
    setMatchedPairIds([]);
    setMoves(0);
    setSeconds(0);
    setIsGameActive(false);
    setIsCompleted(false);
  };

  const handleCardClick = (index: number) => {
    if (!isGameActive) setIsGameActive(true);

    // Prevent clicking already flipped or matched cards or if 2 cards are currently flipped
    if (
      flippedIndices.includes(index) ||
      matchedPairIds.includes(cards[index].pairId) ||
      flippedIndices.length === 2
    ) {
      return;
    }

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    // Check Match when 2 cards are flipped
    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const firstCard = cards[newFlipped[0]];
      const secondCard = cards[newFlipped[1]];

      if (firstCard.pairId === secondCard.pairId) {
        // Match found!
        const newMatched = [...matchedPairIds, firstCard.pairId];
        setMatchedPairIds(newMatched);
        setFlippedIndices([]);

        // Check if all pairs matched (6 pairs total)
        if (newMatched.length === cards.length / 2) {
          setIsCompleted(true);
          setIsGameActive(false);
          const calculatedScore = Math.max(70, Math.min(100, 100 - (moves - 6) * 4));
          if (onCompleteGame) onCompleteGame(calculatedScore);
        }
      } else {
        // Not a match: reset after brief delay
        setTimeout(() => {
          setFlippedIndices([]);
        }, 1100);
      }
    }
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 text-white shadow-2xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full text-xs font-semibold text-purple-300 mb-1">
            <BrainCircuit className="w-4 h-4 text-purple-400" />
            <span>Juego de Concentración y Memoria Vasanico (Card Match)</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">
            Relación de Conceptos Clave y Pictogramas SGA
          </h3>
          <p className="text-xs text-slate-400">
            Empareja los conceptos químicos, normas de seguridad y OKRs para ejercitar la retención técnica.
          </p>
        </div>

        {/* Dashboard Stats */}
        <div className="flex items-center space-x-3 bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
          <div className="text-center px-2">
            <span className="text-[10px] text-slate-400 block font-bold uppercase">Movimientos</span>
            <span className="text-lg font-black font-mono text-cyan-300">{moves}</span>
          </div>
          <div className="h-8 w-px bg-slate-700" />
          <div className="text-center px-2">
            <span className="text-[10px] text-slate-400 block font-bold uppercase">Tiempo</span>
            <span className="text-lg font-black font-mono text-emerald-300">
              {Math.floor(seconds / 60)}:{(seconds % 60).toString().padStart(2, '0')}
            </span>
          </div>
          <button
            onClick={initializeDeck}
            className="p-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl transition cursor-pointer"
            title="Reiniciar Cartas"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Game Grid (12 Cards - 4x3 or 3x4) */}
      {!isCompleted ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {cards.map((card, index) => {
            const isFlipped = flippedIndices.includes(index);
            const isMatched = matchedPairIds.includes(card.pairId);

            return (
              <div
                key={card.id}
                onClick={() => handleCardClick(index)}
                className={`h-32 sm:h-36 rounded-2xl border-2 transition-all duration-300 cursor-pointer select-none perspective-1000 ${
                  isMatched
                    ? 'border-emerald-500 bg-emerald-950/40 opacity-90 scale-95'
                    : isFlipped
                    ? 'border-cyan-400 bg-slate-800 shadow-xl'
                    : 'border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 hover:border-slate-500 hover:scale-[1.02]'
                }`}
              >
                {isFlipped || isMatched ? (
                  <div className="h-full p-3 flex flex-col justify-between text-left">
                    <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-md inline-block w-fit ${
                      isMatched ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                    }`}>
                      {card.badgeText}
                    </span>

                    <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-3 leading-snug">
                      {card.title}
                    </h4>

                    {isMatched && (
                      <div className="flex items-center space-x-1 text-[10px] text-emerald-400 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Emparejado ✓</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center p-4 text-center space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400">
                      <Sparkles className="w-5 h-5 text-indigo-400" />
                    </div>
                    <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Vasanico S.A.S.</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Completion Victory View */
        <div className="bg-gradient-to-r from-emerald-950/80 to-slate-900 p-8 rounded-3xl border border-emerald-500/40 text-center space-y-4 max-w-xl mx-auto">
          <div className="w-16 h-16 bg-emerald-500/20 border-2 border-emerald-400 text-emerald-400 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
            <Trophy className="w-8 h-8" />
          </div>

          <h3 className="text-2xl font-black text-white">
            ¡Felicitaciones! Memoria Técnica Perfecta
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Completaste el juego de concentración en <strong>{moves} movimientos</strong> y <strong>{seconds} segundos</strong>, alcanzando una retención conceptual del 100%.
          </p>

          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700 font-mono text-xs flex justify-around">
            <div>
              <span className="text-slate-400 block text-[10px] font-bold">Puntaje Memoria</span>
              <span className="text-emerald-400 font-bold text-base">≥ 70% Aprobado</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] font-bold">Pares Encontrados</span>
              <span className="text-cyan-400 font-bold text-base">6 / 6</span>
            </div>
          </div>

          <button
            onClick={initializeDeck}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition cursor-pointer shadow-lg"
          >
            Jugar de Nuevo
          </button>
        </div>
      )}

    </div>
  );
};
