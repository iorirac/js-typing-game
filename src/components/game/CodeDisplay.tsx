import React, { useRef, useEffect } from 'react';
import styles from './CodeDisplay.module.css';

interface CodeDisplayProps {
  code: string;
  input: string;
  onInputChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  isFocused?: boolean;
}

export const CodeDisplay: React.FC<CodeDisplayProps> = ({
  code,
  input,
  onInputChange,
  onKeyDown,
  isFocused = true
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isFocused && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isFocused, code]); // Re-focus on new code

  // Keep textarea in sync (mostly for scrolling if we had it, but code snippets are short)
  
  const renderChar = (char: string, index: number) => {
    let className = styles.char;
    
    if (index < input.length) {
      if (input[index] === char) {
        className += ` ${styles.correct}`;
      } else {
        className += ` ${styles.incorrect}`;
      }
    } else if (index === input.length) {
      className += ` ${styles.cursor}`;
    }

    // Handle newlines visibly? No, pre handles it.
    // But we need to handle specific styling for unmatched chars
    return (
      <span key={index} className={className}>
        {char}
      </span>
    );
  };

  return (
    <div 
      className={styles.container} 
      onClick={() => textareaRef.current?.focus()}
      ref={containerRef}
    >
      <pre className={styles.display}>
        {code.split('').map(renderChar)}
      </pre>
      
      <textarea
        ref={textareaRef}
        className={styles.hiddenInput}
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        onKeyDown={onKeyDown}
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="off"
        // Prevent default tab behavior here if not caught by onKeyDown
      />
    </div>
  );
};
