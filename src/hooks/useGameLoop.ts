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
    questionLimit: number;
  }>({
    category: 'All',
    difficulty: 'Mixed',
    reviewMode: false,
    timeLimit: 90,
    isInfinite: false,
    questionLimit: 10
  });

  const timerRef = useRef<number | null>(null);

  const startGame = (
    category: Category | 'All', 
    difficulty: Difficulty | 'Mixed', 
    reviewMode: boolean,
    timeLimit: number,
    isInfinite: boolean,
    questionLimit: number
  ) => {
    setConfig({ category, difficulty, reviewMode, timeLimit, isInfinite, questionLimit });
    setSessionStats({
      correctChars: 0,
      missCount: 0,
      startTime: Date.now(),
      endTime: null,
      completedQuestionIds: []
    });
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
    setSessionStats(prev => ({
      ...prev,
      correctChars: prev.correctChars + chars,
      missCount: prev.missCount + misses,
      completedQuestionIds: [...prev.completedQuestionIds, qId]
    }));

    if (misses > 0) {
      setQuestionStats(prev => ({
        ...prev,
        [qId]: { missCount: (prev[qId]?.missCount || 0) + misses }
      }));
    }
  };

  const nextQuestion = () => {
    if (status !== 'playing') return;
    
    // Check limit
    // Note: completedQuestionIds is updated in reportProgress, which happens BEFORE nextQuestion is called in GameScreen.
    // So sessionStats.completedQuestionIds.length should be accurate.
    if (sessionStats.completedQuestionIds.length >= config.questionLimit) {
        stopGame();
        return;
    }
    
    const pool = getQuestions(config.category, config.difficulty);
    const next = selectNextQuestion(pool, sessionStats.completedQuestionIds, config.reviewMode, questionStats);
    
    if (next) {
      setCurrentQuestion(next);
    } else {
      if (pool.length === 0) stopGame();
    }
  };

  return {
    status,
    timeLeft,
    currentQuestion,
    sessionStats,
    startGame,
    stopGame,
    nextQuestion,
    reportProgress,
    isInfinite: config.isInfinite,
    timeLimit: config.timeLimit,
    questionLimit: config.questionLimit,
    category: config.category,
    difficulty: config.difficulty
  };
};
