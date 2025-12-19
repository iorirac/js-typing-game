export type Difficulty = 'Easy' | 'Normal' | 'Hard';

export type Category =
  | 'Variables'
  | 'Conditions'
  | 'Loops'
  | 'Arrays'
  | 'Objects'
  | 'Functions'
  | 'Async'
  | 'DOM';

export interface Question {
  id: string;
  category: Category;
  difficulty: Difficulty;
  code: string;
  title: string;
  explanation: string;
  points: string[];
  commonMistakes: string[];
}

export interface GameStats {
  correctChars: number;
  missCount: number;
  startTime: number | null;
  endTime: number | null;
  completedQuestionIds: string[];
}

export interface Settings {
  theme: 'dark' | 'light';
  isAutoNext: boolean;
  soundEnabled: boolean; // Optional future proofing
  showHints: boolean;
}

export interface ScoreRecord {
  date: string; // ISO string
  wpm: number;
  accuracy: number;
  difficulty: Difficulty | 'Mixed';
}

export interface HistoryRecord {
  playedAt: string;
  durationSeconds: number;
  timeLimit: number;
  questionLimit: number;
  isInfinite: boolean;
  completedCount: number;
  wpm: number;
  accuracy: number;
  correctChars: number;
  missCount: number;
  category: Category | 'All';
  difficulty: Difficulty | 'Mixed';
}
