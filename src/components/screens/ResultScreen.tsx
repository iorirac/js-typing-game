import React, { useEffect } from 'react';
import type { GameStats, Category, Difficulty, HistoryRecord } from '../../types';

interface ResultScreenProps {
  stats: GameStats;
  onRestart: () => void;
  onHome: () => void;
  timeLimit: number;
  isInfinite: boolean;
  questionLimit: number;
  category: Category | 'All';
  difficulty: Difficulty | 'Mixed';
  onShowStats?: () => void; 
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ 
  stats, onRestart, onHome, timeLimit, isInfinite, questionLimit, category, difficulty, onShowStats 
}) => {
  const durationMin = (stats.endTime! - stats.startTime!) / 60000;
  
  const wpm = Math.round((stats.correctChars / 5) / (durationMin || 0.01));
  const accuracy = Math.round((stats.correctChars / (stats.correctChars + stats.missCount || 1)) * 100);

  // Save history
  useEffect(() => {
    const saveHistory = () => {
        const history: HistoryRecord[] = JSON.parse(localStorage.getItem('js-typing-history') || '[]');
        
        // Prevent duplicate save
        const playedAt = new Date(stats.endTime!).toISOString();
        if (history.length > 0 && history[history.length - 1].playedAt === playedAt) {
            return;
        }

        const newRecord: HistoryRecord = {
            playedAt,
            durationSeconds: isInfinite ? Math.round(durationMin * 60) : timeLimit,
            timeLimit,
            questionLimit,
            isInfinite,
            completedCount: stats.completedQuestionIds.length,
            wpm,
            accuracy,
            correctChars: stats.correctChars,
            missCount: stats.missCount,
            category,
            difficulty
        };

        history.push(newRecord);
        // Keep max 60
        if (history.length > 60) {
            history.shift(); 
        }
        localStorage.setItem('js-typing-history', JSON.stringify(history));
    };
    if (stats.endTime) {
       saveHistory();
    }
  }, [wpm, accuracy, stats]);

  return (
    <div className="container flex-center" style={{ minHeight: '80vh', flexDirection: 'column', gap: '3rem' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>Result</h1>
      
      <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', padding: '3rem' }}>
        <div style={{ textAlign: 'center', gridColumn: 'span 2' }}>
           <div style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>Mode</div>
           <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
             {category !== 'All' ? `${category} ` : ''}{difficulty !== 'Mixed' ? `${difficulty} ` : ''}
             {isInfinite ? 'Infinite (∞)' : `${timeLimit}s`} / {questionLimit} Questions
           </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>WPM</div>
          <div style={{ fontSize: '4rem', fontWeight: 900, color: 'var(--accent-color)' }}>{wpm}</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Accuracy</div>
          <div style={{ fontSize: '4rem', fontWeight: 900, color: accuracy > 90 ? 'var(--success)' : 'var(--error)' }}>
            {accuracy}<span style={{fontSize: '2rem'}}>%</span>
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Correct Chars</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.correctChars}</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Miss Check</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.missCount}</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button
          onClick={onRestart}
          style={{
            padding: '1rem 3rem',
            background: 'var(--accent-color)',
            color: 'var(--bg-primary)',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '1.25rem'
          }}
        >
          Try Again
        </button>
        {onShowStats && (
            <button
            onClick={onShowStats}
            style={{
                padding: '1rem 3rem',
                background: 'var(--bg-tertiary)',
                color: 'var(--text-primary)',
                borderRadius: '8px',
                fontWeight: 'bold',
                fontSize: '1.25rem'
            }}
            >
            Stats
            </button>
        )}
        <button
          onClick={onHome}
          style={{
            padding: '1rem 3rem',
            background: 'var(--bg-tertiary)',
            color: 'var(--text-primary)',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '1.25rem'
          }}
        >
          Home
        </button>
      </div>
    </div>
  );
};
