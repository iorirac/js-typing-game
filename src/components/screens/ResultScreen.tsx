import React, { useEffect } from 'react';
import type { GameStats } from '../../types';

interface ResultScreenProps {
  stats: GameStats;
  onRestart: () => void;
  onHome: () => void;
  timeLimit: number;
  isInfinite: boolean;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ stats, onRestart, onHome, timeLimit, isInfinite }) => {
  const durationMin = (stats.endTime! - stats.startTime!) / 60000;
  // Recalculate WPM/Acc here for the final summary if needed, but sessionStats usually has counts.
  // Wait, sessionStats has RAW counts. We need to compute WPM.
  
  const wpm = Math.round((stats.correctChars / 5) / (durationMin || 0.01));
  const accuracy = Math.round((stats.correctChars / (stats.correctChars + stats.missCount || 1)) * 100);

  // Save best score to localStorage?
  useEffect(() => {
    const saveScore = () => {
        const history = JSON.parse(localStorage.getItem('js-typing-scores') || '[]');
        history.push({
            date: new Date().toISOString(),
            wpm,
            accuracy,
            misses: stats.missCount
        });
        localStorage.setItem('js-typing-scores', JSON.stringify(history));
    };
    saveScore();
  }, [wpm, accuracy, stats.missCount]);

  return (
    <div className="container flex-center" style={{ minHeight: '80vh', flexDirection: 'column', gap: '3rem' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>Result</h1>
      
      <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', padding: '3rem' }}>
        <div style={{ textAlign: 'center', gridColumn: 'span 2' }}>
           <div style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>Mode</div>
           <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
             {isInfinite ? 'Infinite (∞)' : `${timeLimit}s Time Limit`}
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
