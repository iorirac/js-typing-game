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
