import React from 'react';
import type { Question } from '../../types';

interface ExplanationPanelProps {
  question: Question;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({ question }) => {
  return (
    <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <div style={{ 
          fontSize: '0.875rem', 
          color: 'var(--accent-color)', 
          fontWeight: 600, 
          marginBottom: '0.5rem',
          textTransform: 'uppercase' 
        }}>
          {question.category} / {question.difficulty}
        </div>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{question.title}</h2>
        <p style={{ lineHeight: 1.6, color: 'var(--text-secondary)' }}>
          {question.explanation}
        </p>
      </div>

      <div style={{ borderTop: '1px solid var(--bg-tertiary)', paddingTop: '1rem' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--success)' }}>✔</span> 学べるポイント
        </h3>
        <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {question.points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>

      {question.commonMistakes.length > 0 && (
        <div style={{ borderTop: '1px solid var(--bg-tertiary)', paddingTop: '1rem' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--error)' }}>⚠</span> よくあるミス
          </h3>
          <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {question.commonMistakes.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
