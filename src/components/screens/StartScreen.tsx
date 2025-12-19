import React, { useState } from 'react';
import type { Category, Difficulty } from '../../types';

import { useLocalStorage } from '../../hooks/useLocalStorage';

interface StartScreenProps {
  onStart: (
    cat: Category | 'All', 
    diff: Difficulty | 'Mixed', 
    review: boolean,
    timeLimit: number,
    isInfinite: boolean,
    questionLimit: number
  ) => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [category, setCategory] = useState<Category | 'All'>('All');
  const [difficulty, setDifficulty] = useState<Difficulty | 'Mixed'>('Mixed');
  const [isReviewMode, setIsReviewMode] = useState(false);
  
  // Persist settings
  const [timeConfig, setTimeConfig] = useLocalStorage('js-typing-time-config', {
    timeLimit: 90,
    isInfinite: false
  });
  
  const [questionLimit, setQuestionLimit] = useLocalStorage('js-typing-question-limit', 10);

  const categories: (Category | 'All')[] = [
    'All', 'Variables', 'Conditions', 'Loops', 'Arrays', 
    'Objects', 'Functions', 'Async', 'DOM'
  ];

  const presets = [30, 60, 90, 120];

  const handleStart = () => {
    onStart(category, difficulty, isReviewMode, timeConfig.timeLimit, timeConfig.isInfinite, questionLimit);
  };

  return (
    <div className="container flex-center" style={{ minHeight: '80vh', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '0.5rem', background: 'linear-gradient(to right, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          JS Typing Master
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}>
          JavaScriptの構文と記号をマスターしよう
        </p>
      </div>

      <div className="card" style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Category Selection */}
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Category</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  border: '1px solid',
                  borderColor: category === c ? 'var(--accent-color)' : 'var(--bg-tertiary)',
                  background: category === c ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
                  color: category === c ? 'var(--accent-color)' : 'var(--text-muted)',
                  transition: 'all 0.2s'
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Selection */}
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Difficulty</label>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {(['Mixed', 'Easy', 'Normal', 'Hard'] as const).map(d => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  borderRadius: '8px',
                  background: difficulty === d ? 'var(--bg-tertiary)' : 'transparent',
                  border: `2px solid ${difficulty === d ? 'var(--accent-color)' : 'var(--bg-tertiary)'}`,
                  fontWeight: difficulty === d ? 'bold' : 'normal',
                  color: difficulty === d ? 'var(--text-primary)' : 'var(--text-muted)'
                }}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div style={{ height: '1px', background: 'var(--bg-tertiary)' }} />

        {/* Time Limit Setting */}
        <div>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
             <label style={{ fontWeight: 'bold' }}>Time Limit {timeConfig.isInfinite ? '(Disabled)' : ''}</label>
             <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem' }}>
                <input 
                  type="checkbox" 
                  checked={timeConfig.isInfinite} 
                  onChange={(e) => setTimeConfig(prev => ({ ...prev, isInfinite: e.target.checked }))}
                />
                無限モード (∞)
             </label>
           </div>
           
           {!timeConfig.isInfinite && (
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
               <div style={{ display: 'flex', gap: '0.5rem' }}>
                 {presets.map(sec => (
                   <button
                     key={sec}
                     onClick={() => setTimeConfig(prev => ({ ...prev, timeLimit: sec }))}
                     style={{
                       flex: 1,
                       padding: '0.5rem',
                       borderRadius: '6px',
                       border: `1px solid ${timeConfig.timeLimit === sec ? 'var(--accent-color)' : 'var(--bg-tertiary)'}`,
                       background: timeConfig.timeLimit === sec ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
                       color: timeConfig.timeLimit === sec ? 'var(--accent-color)' : 'var(--text-muted)',
                     }}
                   >
                     {sec}s
                   </button>
                 ))}
               </div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                 <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Custom:</span>
                 <input 
                   type="range" 
                   min="10" 
                   max="600" 
                   step="5"
                   value={timeConfig.timeLimit}
                   onChange={(e) => setTimeConfig(prev => ({ ...prev, timeLimit: Number(e.target.value) }))}
                   style={{ flex: 1 }}
                 />
                 <span style={{ fontFamily: 'var(--font-mono)', minWidth: '3ch', textAlign: 'right' }}>{timeConfig.timeLimit}</span>
                 <span style={{ fontSize: '0.875rem' }}>sec</span>
               </div>
             </div>
           )}
        </div>

        <div style={{ height: '1px', background: 'var(--bg-tertiary)' }} />
        
        {/* Question Limit Setting */}
        <div>
           <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Question Limit</label>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
             <div style={{ display: 'flex', gap: '0.5rem' }}>
               {[5, 10, 20, 30].map(cnt => (
                 <button
                   key={cnt}
                   onClick={() => setQuestionLimit(cnt)}
                   style={{
                     flex: 1,
                     padding: '0.5rem',
                     borderRadius: '6px',
                     border: `1px solid ${questionLimit === cnt ? 'var(--accent-color)' : 'var(--bg-tertiary)'}`,
                     background: questionLimit === cnt ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
                     color: questionLimit === cnt ? 'var(--accent-color)' : 'var(--text-muted)',
                   }}
                 >
                   {cnt}問
                 </button>
               ))}
             </div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
               <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Custom:</span>
               <input 
                 type="number" 
                 min="1" 
                 max="100" 
                 value={questionLimit}
                 onChange={(e) => setQuestionLimit(Math.max(1, Math.min(100, Number(e.target.value))))}
                 style={{ 
                   width: '80px', 
                   padding: '0.25rem',
                   borderRadius: '4px',
                   border: '1px solid var(--bg-tertiary)',
                   background: 'var(--bg-secondary)',
                   color: 'var(--text-primary)',
                   textAlign: 'center'
                 }}
               />
               <span style={{ fontSize: '0.875rem' }}>questions</span>
             </div>
           </div>
        </div>

        {/* Review Mode Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(56, 189, 248, 0.05)', borderRadius: '8px', border: '1px dashed var(--accent-color)' }}>
          <div>
            <div style={{ fontWeight: 'bold' }}>復習モード</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>苦手な問題を優先して出題</div>
          </div>
          <button
            onClick={() => setIsReviewMode(!isReviewMode)}
            style={{
              width: '48px',
              height: '24px',
              background: isReviewMode ? 'var(--accent-color)' : 'var(--bg-tertiary)',
              borderRadius: '12px',
              position: 'relative',
              transition: 'background 0.3s'
            }}
          >
            <div style={{
              position: 'absolute',
              left: isReviewMode ? '26px' : '2px',
              top: '2px',
              width: '20px',
              height: '20px',
              background: 'white',
              borderRadius: '50%',
              transition: 'left 0.3s'
            }} />
          </button>
        </div>

        <button
          onClick={handleStart}
          style={{
            width: '100%',
            padding: '1rem',
            background: 'var(--accent-color)',
            color: 'var(--bg-primary)',
            fontWeight: 'bold',
            fontSize: '1.25rem',
            borderRadius: '8px',
            marginTop: '0.5rem',
            boxShadow: '0 0 15px var(--accent-glow)'
          }}
        >
          START GAME
        </button>
      </div>
    </div>
  );
};
