import React, { useState, useEffect } from 'react';
import { useTypingEngine } from '../../hooks/useTypingEngine';
import type { GameStats, Question } from '../../types';
import { CodeDisplay } from '../game/CodeDisplay';
import { StatsPanel } from '../game/StatsPanel';
import { ExplanationPanel } from '../game/ExplanationPanel';

interface GameScreenProps {
  currentQuestion: Question;
  timeLeft: number;
  sessionStats: GameStats;
  onNext: () => void;
  onReportProgress: (misses: number, chars: number, qId: string) => void;
  onStop: () => void;
  onToggleTheme: () => void;
  isInfinite: boolean;
  questionLimit: number;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  currentQuestion,
  timeLeft,
  sessionStats,
  onNext,
  onReportProgress,
  onStop,
  onToggleTheme,
  isInfinite,
  questionLimit
}) => {
  const { input, missCount, handleInput, handleKeyDown, stats, isCompleted } = useTypingEngine({
    targetCode: currentQuestion.code,
    onComplete: () => {
      // Completed will be handled in useEffect to allow a brief delay or immediate next
    }
  });

  const [hint, setHint] = useState<string | null>(null);
  const [hintCooldown, setHintCooldown] = useState(false);

  // Use ref to access latest onNext with updated stats
  const onNextRef = React.useRef(onNext);
  useEffect(() => {
    onNextRef.current = onNext;
  }, [onNext]);

  // Auto-next on complete
  useEffect(() => {
    if (isCompleted) {
      // Report final stats for this question
      onReportProgress(missCount, currentQuestion.code.length, currentQuestion.id);
      
      const timer = setTimeout(() => {
        // Call the latest onNext which will have access to updated session stats from the re-render triggered by onReportProgress
        onNextRef.current();
      }, 500); // 0.5s matching success animation if any
      return () => clearTimeout(timer);
    }
  }, [isCompleted]); // onReportProgress is stable or we don't depend on its latest value for valid execution context, but calling it updates parent state.

  const useHint = () => {
    if (hintCooldown || isCompleted) return;
    const nextChar = currentQuestion.code[input.length];
    setHint(nextChar === ' ' ? 'Space' : nextChar === '\n' ? 'Enter' : nextChar);
    setHintCooldown(true);
    setTimeout(() => setHint(null), 2000);
    setTimeout(() => setHintCooldown(false), 2000);
  };

  // Combine local current question accuracy with session accuracy?
  // The requirement asks for "Top Status".
  // Let's show Session Total WPM/Accuracy.
  // We need to calculate Session metrics dynamically based on sessionStats + current local stats.
  
  // Real-time session stats
  const totalCorrect = sessionStats.correctChars + stats.correctChars;
  const totalMiss = sessionStats.missCount + missCount;
  const totalTyped = totalCorrect + totalMiss;
  const sessionAccuracy = totalTyped > 0 ? Math.round((totalCorrect / totalTyped) * 100) : 100;
  
  // Simple Session WPM
  const elapsedMin = (Date.now() - (sessionStats.startTime || Date.now())) / 60000;
  const sessionWPM = Math.round((totalCorrect / 5) / (elapsedMin || 0.001));

  return (
    <div className="container" style={{ height: '100vh', display: 'flex', flexDirection: 'column', padding: '1rem 0' }}>
      <StatsPanel 
        timeLeft={timeLeft}
        completedCount={sessionStats.completedQuestionIds.length}
        accuracy={sessionAccuracy}
        wpm={sessionWPM}
        missCount={totalMiss}
        category={currentQuestion.category}
        difficulty={currentQuestion.difficulty}
        isInfinite={isInfinite}
        questionLimit={questionLimit}
      />

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)', gap: '2rem', minHeight: 0 }}>
        {/* Left Column: Game Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <CodeDisplay 
              code={currentQuestion.code}
              input={input}
              onInputChange={handleInput}
              onKeyDown={handleKeyDown}
            />
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
             <button 
                onClick={useHint} 
                disabled={hintCooldown}
                className="card"
                style={{
                  padding: '0.75rem 1.5rem',
                  color: 'var(--accent-color)',
                  fontWeight: 'bold',
                  opacity: hintCooldown ? 0.5 : 1
                }}
             >
               bulb {hint ? `: ${hint}` : 'HINT'}
             </button>
             
             <div style={{ flex: 1 }}></div>

             <button 
                onClick={() => {
                  // Skip question: implies fail? Or just next?
                  // Usually skip counts as 0 points.
                  onNext(); 
                }}
                style={{ color: 'var(--text-muted)' }}
             >
               Skip arrow_forward
             </button>
             
             <button 
                onClick={onStop}
                style={{ color: 'var(--error)' }}
             >
               Stop
             </button>
             
             <button
                onClick={onToggleTheme}
                style={{ color: 'var(--text-muted)' }}
             >
               Theme
             </button>
          </div>
        </div>

        {/* Right Column: Content */}
        <div style={{ overflowY: 'auto' }}>
          <ExplanationPanel question={currentQuestion} />
        </div>
      </div>
    </div>
  );
};
