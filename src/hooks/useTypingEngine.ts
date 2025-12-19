import { useState, useEffect, useCallback } from 'react';

interface UseTypingEngineProps {
  targetCode: string;
  onComplete: () => void;
}

export const useTypingEngine = ({ targetCode, onComplete }: UseTypingEngineProps) => {
  const [input, setInput] = useState('');
  const [missCount, setMissCount] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);

  // Reset state when target code changes
  useEffect(() => {
    setInput('');
    setMissCount(0);
    setStartTime(null);
    setEndTime(null);
  }, [targetCode]);

  const handleInput = useCallback((value: string) => {
    if (!startTime) {
      setStartTime(Date.now());
    }

    // Checking if the new char is correct is tricky with just onChange
    // We'll trust the length check and comparison for completion
    setInput(value);

    if (value === targetCode) {
      setEndTime(Date.now());
      onComplete();
    }
  }, [startTime, targetCode, onComplete]);

  // For precise miss counting, we need to intercept keydown
  // Logic: If key is printable and doesn't match target[currentPos], it's a miss.
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Block paste
    if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
      e.preventDefault();
      // Ideally show toast
      return;
    }

    // Tab handling
    if (e.key === 'Tab') {
      e.preventDefault();
      // const val = input + '  '; // Unused
      // Check if this makes it correct? 
      // Actually we should just fire handleInput logic, but React state is async.
      // We'll let onChange handle the update, but we need to modify the textarea value manually or use a ref.
      // Standard Controlled Input pattern:
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      
      const newValue = input.substring(0, start) + '  ' + input.substring(end);
      
      // We need to trigger the update. 
      // Since we are controlled, we call handleInput.
      handleInput(newValue);
      
      // Cursor management is tricky with React render cycle, 
      // but for this simple app we might just append if cursor is at end?
      // For now, let's assume appending for typing games, 
      // but users might move cursor. 
      // Ideally we force cursor to be at the end for strict typing games?
      // No, user might edit mistake in middle.
      
      // Let's just update input. Selection cursor update needs `useEffect` or `requestAnimationFrame`.
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      }, 0);
      return;
    }

    // Miss counting logic
    // We only care about character keys
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      // const targetChar = targetCode[input.length];
      // If we are appending (cursor at end)
      // If cursor is not at end, logic is complex. 
      // Simplified: If the user types a char that doesn't match the expected char at current length.
      
      // Actually, simple typing games usually block input or just count misses.
      // This requirement says "Input is textarea". 
      // "Correct input: Green, Mistake: Red".
      // "Miss Count" logic:
      
      // If I type the WRONG character, miss++.
      if (input.length < targetCode.length) {
         if (e.key !== targetCode[input.length]) {
             setMissCount(prev => prev + 1);
         }
      } else {
         // Overtyping
         setMissCount(prev => prev + 1);
      }
    }
  }, [input, targetCode, startTime, handleInput]);

  // Derived Stats
  const calculateStats = () => {
    let correctChars = 0;
    for (let i = 0; i < input.length; i++) {
        if (i < targetCode.length && input[i] === targetCode[i]) {
            correctChars++;
        }
    }

    const durationMs = (endTime || Date.now()) - (startTime || Date.now());
    const durationMin = Math.max(durationMs / 60000, 0.001); // Avoid div by 0
    
    // WPM: (Correct / 5) / Time
    const wpm = startTime ? Math.round((correctChars / 5) / durationMin) : 0;
    
    // Accuracy
    const totalTyped = correctChars + missCount;
    const accuracy = totalTyped > 0 ? Math.round((correctChars / totalTyped) * 100) : 0;

    return { wpm, accuracy, correctChars };
  };

  return {
    input,
    missCount,
    handleInput,
    handleKeyDown,
    stats: calculateStats(),
    isCompleted: input === targetCode
  };
};
