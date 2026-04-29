import { useState, useEffect } from 'react';

export const useTypingEffect = (
  words: string[],
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseTime = 1500
) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleTyping = () => {
      const currentWord = words[currentWordIndex];

      if (isDeleting) {
        // Deleting text
        setCurrentText((prev) => prev.slice(0, -1));
        
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      } else {
        // Typing text
        setCurrentText((prev) => currentWord.slice(0, prev.length + 1));

        if (currentText === currentWord) {
          timer = setTimeout(() => setIsDeleting(true), pauseTime);
          return;
        }
      }

      timer = setTimeout(
        handleTyping,
        isDeleting ? deletingSpeed : typingSpeed
      );
    };

    timer = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, currentWordIndex, isDeleting, words, typingSpeed, deletingSpeed, pauseTime]);

  return currentText;
};
