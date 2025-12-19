import { useState, useEffect, useCallback, useRef } from 'react';
import type { Question, Difficulty, Category, GameStats } from '../types';
import { getQuestions, selectNextQuestion } from '../utils/selection';
import { useLocalStorage } from './useLocalStorage';

const GAME_DURATION = 90; // seconds

export const useGameLoop = () => {
  const [status, setStatus] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  
  // Session Stats
  const [sessionStats, setSessionStats] = useState<GameStats>({
    correctChars: 0,
    missCount: 0,
    startTime: null,
    endTime: null,
    completedQuestionIds: []
  });

  // Persistent Stats for Review Mode
  const [questionStats, setQuestionStats] = useLocalStorage<Record<string, { missCount: number }>>('js-typing-question-stats', {});

  // Settings for the current run
  const [config, setConfig] = useState<{ 
    category: Category | 'All'; 
    difficulty: Difficulty | 'Mixed'; 
    reviewMode: boolean;
    timeLimit: number;
    isInfinite: boolean;
  }>({
    category: 'All',
    difficulty: 'Mixed',
    reviewMode: false,
    timeLimit: 90,
    isInfinite: false
  });

  const timerRef = useRef<number | null>(null);

  const startGame = (
    category: Category | 'All', 
    difficulty: Difficulty | 'Mixed', 
    reviewMode: boolean,
    timeLimit: number,
    isInfinite: boolean
  ) => {
    setConfig({ category, difficulty, reviewMode, timeLimit, isInfinite });
    setSessionStats({
      correctChars: 0,
      missCount: 0,
      startTime: Date.now(),
      endTime: null,
      completedQuestionIds: []
    });
    // For infinite mode, we can show "elapsed time". 
    // We'll trust `timeLeft` to store "Elapsed" in infinite mode, or "Remaining" in normal.
    // Actually, simpler to keep timeLeft as "Remaining" and for Infinite just use elapsed calculation.
    // Let's use `timeLeft` strictly for countdown if not infinite.
    // If infinite, we just don't use `timeLeft` for stopping.
    setTimeLeft(isInfinite ? 0 : timeLimit);
    setStatus('playing');
    
    // Pick first question
    const pool = getQuestions(category, difficulty);
    const first = selectNextQuestion(pool, [], reviewMode, questionStats);
    setCurrentQuestion(first);
  };

  const stopGame = useCallback(() => {
    setStatus('finished');
    setSessionStats(prev => ({ ...prev, endTime: Date.now() }));
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  // Timer Effect
  useEffect(() => {
    if (status === 'playing') {
      timerRef.current = setInterval(() => {
        // In infinite mode, we track time purely via Date.now() delta in UI?
        // Or we can increment a counter. 
        // Let's increment unique counter for infinite mode to show "Duration"
        if (config.isInfinite) {
            setTimeLeft(prev => prev + 1);
        } else {
            setTimeLeft(prev => {
            if (prev <= 1) {
                stopGame();
                return 0;
            }
            return prev - 1;
            });
        }
      }, 1000) as unknown as number;
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status, stopGame, config.isInfinite]);

  const reportProgress = (misses: number, chars: number, qId: string) => {
    // Add logic here to update temporary session stats as user types? 
    // Or just update at end of question?
    // Requirement: "Status: ... Miss count / Correct ... " displayed live?
    // If displayed live, we probably need `addStats(misses, chars)` increment method.
    // The `useTypingEngine` has local stats. We can combine them in UI.
    // But when question finishes, we MUST commit them.
    
    setSessionStats(prev => ({
      ...prev,
      correctChars: prev.correctChars + chars,
      missCount: prev.missCount + misses,
      completedQuestionIds: [...prev.completedQuestionIds, qId]
    }));

    // Update persistent stats
    if (misses > 0) {
      setQuestionStats(prev => ({
        ...prev,
        [qId]: { missCount: (prev[qId]?.missCount || 0) + misses }
      }));
    }
  };

  const nextQuestion = () => {
    if (status !== 'playing') return;
    
    const pool = getQuestions(config.category, config.difficulty);
    // Exclude completed? 
    // selectNextQuestion handles history.
    const next = selectNextQuestion(pool, sessionStats.completedQuestionIds, config.reviewMode, questionStats);
    
    if (next) {
      setCurrentQuestion(next);
    } else {
      // No more questions? Loop back or finish?
      // selection logic loops back if pool runs out.
      // If pool is empty (e.g. category has 0 questions), finish.
      if (pool.length === 0) stopGame();
    }
  };

  return {
    status,
    timeLeft,
    currentQuestion,
    sessionStats,
    startGame,
    stopGame, // Can be used for 'Reset'
    nextQuestion,
    reportProgress,
    isInfinite: config.isInfinite,
    timeLimit: config.timeLimit
  };
};
