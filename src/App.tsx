import { useState, useEffect } from 'react';
import { useGameLoop } from './hooks/useGameLoop';
import { useLocalStorage } from './hooks/useLocalStorage';
import { StartScreen } from './components/screens/StartScreen';
import { GameScreen } from './components/screens/GameScreen';
import { ResultScreen } from './components/screens/ResultScreen';
import { StatsScreen } from './components/screens/StatsScreen';

function App() {
  const [theme, setTheme] = useLocalStorage<'dark' | 'light'>('js-typing-theme', 'dark');
  const [showStats, setShowStats] = useState(false);
  const game = useGameLoop();

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  if (showStats) {
    return (
       <div style={{ minHeight: '100vh', transition: 'background-color 0.3s' }}>
          <StatsScreen onClose={() => setShowStats(false)} />
       </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', transition: 'background-color 0.3s' }}>
      {game.status === 'idle' && (
        <>
          <StartScreen onStart={game.startGame} />
          <button 
             onClick={() => setShowStats(true)}
             style={{ 
               position: 'absolute', 
               top: '1rem', 
               right: '1rem', 
               background: 'transparent', 
               border: '1px solid var(--accent-color)', 
               color: 'var(--accent-color)',
               padding: '0.5rem 1rem', 
               borderRadius: '6px',
               fontWeight: 'bold'
             }}
          >
             View Stats
          </button>
        </>
      )}
      
      {game.status === 'playing' && game.currentQuestion && (
        <GameScreen 
          currentQuestion={game.currentQuestion}
          timeLeft={game.timeLeft}
          sessionStats={game.sessionStats}
          onNext={game.nextQuestion}
          onReportProgress={game.reportProgress}
          onStop={game.stopGame}
          onToggleTheme={toggleTheme}
          isInfinite={game.isInfinite}
          questionLimit={game.questionLimit}
        />
      )}

      {game.status === 'finished' && (
        <ResultScreen 
          stats={game.sessionStats}
          onRestart={() => window.location.reload()} 
          onHome={() => {
             window.location.reload();
          }}
          timeLimit={game.timeLimit}
          isInfinite={game.isInfinite} 
          questionLimit={game.questionLimit}
          category={game.category}
          difficulty={game.difficulty}
          onShowStats={() => setShowStats(true)}
        />
      )}

      {/* Floating Theme Toggle (Visible only on Start/Result screens for consistency) */}
      {game.status !== 'playing' && (
        <button
          onClick={toggleTheme}
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            right: '1.5rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--bg-tertiary)',
            padding: '0.75rem',
            borderRadius: '50%',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            width: '48px',
            height: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.25rem'
          }}
          title="Toggle Theme"
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      )}
    </div>
  );
}

export default App;
