export type UserRole = 'nuevo' | 'actual';
export type UserEngineering = 'quimica' | 'industrial' | 'operativa';
export type LearningLevel = 'basico' | 'intermedio' | 'avanzado';

export interface UserProfile {
  name: string;
  role: UserRole;
  engineering: UserEngineering;
  plantArea: string;
  diagnosticCompleted: boolean;
  learningPathMode?: 'adaptive' | 'fixed';
  assignedLevel: LearningLevel;
  diagnosticScores: {
    formulation: number;
    safety: number;
    leadership: number;
    quality: number;
    supplyChain: number;
  };
  overallProgress: number; // 0-100
  completedModules: string[];
  badges: Badge[];
  retentionIndex: number; // 0-100%
  studyTimeMinutes: number;
  satisfactionScore: number; // 0-100%
  hasPassedFinalExam: boolean;
  finalExamScore: number;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface DiagnosticQuestion {
  id: number;
  category: 'formulation' | 'safety' | 'leadership' | 'quality' | 'supplyChain';
  categoryLabel: string;
  question: string;
  options: {
    text: string;
    level: 'basico' | 'intermedio' | 'avanzado';
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface Flashcard {
  id: string;
  term: string;
  definition: string;
  category: string;
  example: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ComplementaryVideo {
  id: string;
  title: string;
  youtubeId: string;
  duration?: string;
  note?: string;
  summary?: string;
}

export interface VideoLesson {
  id: string;
  title: string;
  duration: string;
  youtubeId: string;
  summary: string;
  note?: string;
  keyTimestamps: { time: string; label: string }[];
  interactiveQuestions: {
    timeSeconds: number;
    question: string;
    options: string[];
    correctIndex: number;
  }[];
  complementaryVideos?: ComplementaryVideo[];
}

export interface Module {
  id: string;
  level: LearningLevel;
  levelNumber: 1 | 2 | 3;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  estimatedTime: string;
  iconName: string;
  competency: string;
  topics: {
    title: string;
    content: string[];
    highlights?: string[];
    industrialKeyPoint?: string;
  }[];
  videoLesson?: VideoLesson;
  flashcards?: Flashcard[];
  quiz: QuizQuestion[];
  hasSimulator?: 'formulation' | 'supplyChain' | 'troubleshooting';
}

export interface EvaluationQuestion {
  id: number;
  category: string;
  question: string;
  scenario: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface SatisfactionMetric {
  overallSatisfaction: number; // percentage e.g. 92%
  clarityRating: number;
  relevanceRating: number;
  practicalValueRating: number;
  totalVotes: number;
}

export interface SGAPictogram {
  code: 'GHS01' | 'GHS02' | 'GHS03' | 'GHS04' | 'GHS05' | 'GHS06' | 'GHS07' | 'GHS08' | 'GHS09';
  name: string;
  symbolDescription: string;
  hazardDescription: string;
  vasanicoExamples: string[];
}

export interface VasanicoChemicalProduct {
  id: string;
  name: string;
  line: 'Detergentes' | 'Desengrasantes' | 'Desinfectantes' | 'Suavizantes & Cuidado' | 'Materias Primas';
  casNumber: string;
  signalWord: 'PELIGRO' | 'ATENCIÓN' | 'SIN PALABRA DE ADVERTENCIA';
  pictograms: ('GHS02' | 'GHS05' | 'GHS07' | 'GHS08' | 'GHS09')[];
  hazardStatements: string[]; // Indicaciones H
  precautionaryStatements: string[]; // Consejos P
  compatibilityClass: 'Ácido' | 'Alcalí/Base' | 'Oxidante' | 'Inerte/Tensioactivo' | 'Solvente Inflamable' | 'Ammonio Cuaternario';
  hdsSections: { sectionNumber: number; title: string; keyInformation: string }[];
}

export interface StorageCompatibilityRule {
  classA: string;
  classB: string;
  status: 'Compatible' | 'Incompatible' | 'Precaución';
  reason: string;
}

