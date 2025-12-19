import React, { useState, useMemo } from 'react';
import type { HistoryRecord, Category, Difficulty } from '../../types';

interface StatsScreenProps {
  onClose: () => void;
}

export const StatsScreen: React.FC<StatsScreenProps> = ({ onClose }) => {
  const [filterPeriod, setFilterPeriod] = useState<number | 'all'>('all'); // days
  const [filterCategory, setFilterCategory] = useState<Category | 'All'>('All');
  const [filterDifficulty, setFilterDifficulty] = useState<Difficulty | 'Mixed'>('Mixed');

  const history: HistoryRecord[] = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('js-typing-history') || '[]');
    } catch {
      return [];
    }
  }, []);

  const filteredData = useMemo(() => {
    let data = [...history];
    const now = new Date();

    if (filterPeriod !== 'all') {
      const cutoff = new Date(now.getTime() - filterPeriod * 24 * 60 * 60 * 1000);
      data = data.filter(r => new Date(r.playedAt) >= cutoff);
    }

    if (filterCategory !== 'All') {
      data = data.filter(r => r.category === filterCategory);
    }
    
    if (filterDifficulty !== 'Mixed') {
      data = data.filter(r => r.difficulty === filterDifficulty);
    }

    return data;
  }, [history, filterPeriod, filterCategory, filterDifficulty]);

  // Chart Logic
  const renderChart = (type: 'wpm' | 'accuracy') => {
    if (filteredData.length < 2) return <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>Not enough data</div>;

    const width = 600;
    const height = 200;
    const padding = 20;
    
    const values = filteredData.map(d => type === 'wpm' ? d.wpm : d.accuracy);
    const minVal = 0;
    const maxVal = type === 'accuracy' ? 100 : Math.max(...values, 60); // Minimum scale 60 for WPM

    const getX = (index: number) => padding + (index / (values.length - 1)) * (width - padding * 2);
    const getY = (val: number) => height - padding - ((val - minVal) / (maxVal - minVal)) * (height - padding * 2);

    const points = values.map((val, i) => `${getX(i)},${getY(val)}`).join(' ');

    return (
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} style={{ overflow: 'visible' }}>
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map(p => {
          const y = height - padding - p * (height - padding * 2);
          const val = Math.round(minVal + p * (maxVal - minVal));
          return (
            <g key={p}>
               <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="var(--bg-tertiary)" strokeWidth="1" />
               <text x={padding - 5} y={y + 4} fill="var(--text-muted)" fontSize="10" textAnchor="end">{val}</text>
            </g>
          );
        })}

        {/* Line */}
        <polyline 
           points={points} 
           fill="none" 
           stroke={type === 'wpm' ? 'var(--accent-color)' : 'var(--success)'} 
           strokeWidth="3" 
           strokeLinecap="round" 
           strokeLinejoin="round" 
        />
        
        {/* Dots */}
        {values.map((val, i) => (
           <circle 
             key={i} 
             cx={getX(i)} 
             cy={getY(val)} 
             r="4" 
             fill="var(--bg-primary)" 
             stroke={type === 'wpm' ? 'var(--accent-color)' : 'var(--success)'} 
             strokeWidth="2" 
           />
        ))}
      </svg>
    );
  };

  const categories: (Category | 'All')[] = ['All', 'Variables', 'Conditions', 'Loops', 'Arrays', 'Objects', 'Functions', 'Async', 'DOM'];
  const difficulties: (Difficulty | 'Mixed')[] = ['Mixed', 'Easy', 'Normal', 'Hard'];

  return (
    <div className="container" style={{ padding: '2rem 1rem', minHeight: '100vh', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>My Statistics</h1>
        <button onClick={onClose} style={{ padding: '0.5rem 1rem', background: 'var(--bg-tertiary)', borderRadius: '6px' }}>
          Close
        </button>
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: '1.5rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
         <div>
            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Period</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
               {[7, 30, 'all'].map(p => (
                  <button 
                    key={p} 
                    onClick={() => setFilterPeriod(p as any)}
                    style={{
                       padding: '0.25rem 0.75rem',
                       borderRadius: '12px',
                       border: filterPeriod === p ? '1px solid var(--accent-color)' : '1px solid var(--bg-tertiary)',
                       background: filterPeriod === p ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
                       color: filterPeriod === p ? 'var(--accent-color)' : 'var(--text-muted)',
                       fontSize: '0.875rem'
                    }}
                  >
                    {p === 'all' ? 'All Time' : `Last ${p} Days`}
                  </button>
               ))}
            </div>
         </div>
         
         <div>
            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Category</label>
            <select 
              value={filterCategory} 
              onChange={(e) => setFilterCategory(e.target.value as any)}
              style={{ padding: '0.25rem', borderRadius: '4px', background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--bg-tertiary)' }}
            >
               {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
         </div>

         <div>
            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Difficulty</label>
            <select 
              value={filterDifficulty} 
              onChange={(e) => setFilterDifficulty(e.target.value as any)}
              style={{ padding: '0.25rem', borderRadius: '4px', background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--bg-tertiary)' }}
            >
               {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
         <div className="card" style={{ padding: '1.5rem', minHeight: '300px' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--accent-color)' }}>WPM Growth</h3>
            <div style={{ height: '200px' }}>
                {renderChart('wpm')}
            </div>
         </div>
         <div className="card" style={{ padding: '1.5rem', minHeight: '300px' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--success)' }}>Accuracy Trend</h3>
             <div style={{ height: '200px' }}>
                {renderChart('accuracy')}
            </div>
         </div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
         <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ background: 'var(--bg-tertiary)' }}>
               <tr>
                  <th style={{ padding: '1rem' }}>Date</th>
                  <th style={{ padding: '1rem' }}>Mode</th>
                  <th style={{ padding: '1rem' }}>WPM</th>
                  <th style={{ padding: '1rem' }}>Acc</th>
                  <th style={{ padding: '1rem' }}>Score</th>
               </tr>
            </thead>
            <tbody>
               {filteredData.slice().reverse().slice(0, 10).map((record, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--bg-tertiary)' }}>
                     <td style={{ padding: '1rem' }}>{new Date(record.playedAt).toLocaleDateString()}</td>
                     <td style={{ padding: '1rem' }}>
                        <div style={{ fontSize: '0.875rem' }}>{record.category} / {record.difficulty}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                           {record.isInfinite ? '∞' : `${record.durationSeconds}s`} / {record.questionLimit}Qs
                        </div>
                     </td>
                     <td style={{ padding: '1rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>{record.wpm}</td>
                     <td style={{ padding: '1rem', color: record.accuracy > 90 ? 'var(--success)' : 'var(--text-primary)' }}>{record.accuracy}%</td>
                     <td style={{ padding: '1rem' }}>{record.correctChars}</td>
                  </tr>
               ))}
               {filteredData.length === 0 && (
                  <tr>
                     <td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No records found</td>
                  </tr>
               )}
            </tbody>
         </table>
      </div>
    </div>
  );
};
