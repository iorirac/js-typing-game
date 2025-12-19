import React from 'react';
import type { Category, Difficulty } from '../../types';

interface StatsPanelProps {
  timeLeft: number;
  completedCount: number;
  accuracy: number;
  wpm: number;
  missCount: number;
  category: Category | 'All';
  difficulty: Difficulty | 'Mixed';
  isInfinite: boolean;
  questionLimit: number;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({
  timeLeft,
  completedCount,
  accuracy,
  wpm,
  missCount,
  category,
  difficulty,
  isInfinite,
  questionLimit
}) => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
      gap: '1rem',
      padding: '1rem',
      background: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--bg-tertiary)',
      marginBottom: '2rem'
    }}>
      <StatItem 
        label={isInfinite ? "Elapsed" : "Time"} 
        value={isInfinite ? `${timeLeft}s` : `${timeLeft}s`} 
        highlight={!isInfinite && timeLeft < 10} 
      />
      <StatItem 
         label="Progress" 
         value={`${completedCount + 1} / ${questionLimit}`} 
         small 
      />
      <StatItem label="Accuracy" value={`${accuracy}%`} 
        color={accuracy > 95 ? 'var(--success)' : accuracy < 80 ? 'var(--error)' : undefined} 
      />
      <StatItem label="WPM" value={wpm} />
      <StatItem label="Misses" value={missCount} color={missCount === 0 ? 'var(--success)' : 'var(--error)'} />
      <StatItem label="Category" value={category} small />
      <StatItem label="Difficulty" value={difficulty} small />
    </div>
  );
};

const StatItem = ({ label, value, highlight, color, small }: any) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <span style={{ 
      fontSize: '0.75rem', 
      textTransform: 'uppercase', 
      letterSpacing: '0.05em',
      color: 'var(--text-muted)'
    }}>{label}</span>
    <span style={{ 
      fontSize: small ? '1rem' : '1.5rem', 
      fontWeight: 'bold',
      color: color || (highlight ? 'var(--error)' : 'var(--text-primary)'),
      fontFamily: 'var(--font-mono)'
    }}>{value}</span>
  </div>
);
