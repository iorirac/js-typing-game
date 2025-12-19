import { questions } from '../data/questions';
import type { Question, Difficulty, Category } from '../types';

interface QuestionStats {
  [id: string]: { missCount: number };
}

export const getQuestions = (
  category: Category | 'All',
  difficulty: Difficulty | 'Mixed'
): Question[] => {
  return questions.filter(q => {
    const catMatch = category === 'All' || q.category === category;
    const diffMatch = difficulty === 'Mixed' || q.difficulty === difficulty;
    return catMatch && diffMatch;
  });
};

export const selectNextQuestion = (
  available: Question[],
  history: string[], // IDs of questions already played in this session
  reviewMode: boolean,
  stats: QuestionStats
): Question | null => {
  // Filter out recently played if possible (unless deck is small)
  const candidates = available.filter(q => !history.includes(q.id));
  
  // If we ran out of new questions, reset history or just pick from all
  const pool = candidates.length > 0 ? candidates : available;
  
  if (pool.length === 0) return null;

  if (reviewMode) {
    // Weighted selection: higher missCount => higher chance
    // Weight = (stats[id]?.missCount || 0) + 1
    const weights = pool.map(q => (stats[q.id]?.missCount || 0) + 1);
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    let random = Math.random() * totalWeight;
    
    for (let i = 0; i < pool.length; i++) {
      random -= weights[i];
      if (random < 0) return pool[i];
    }
  }

  // Random selection
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx];
};
