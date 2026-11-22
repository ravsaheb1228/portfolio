"use client";

import React, { useState, useEffect } from "react";

interface TypeWriterProps {
  words?: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
  className?: string;
}

export function TypeWriter({
  words = ["Frontend Developer", "React Developer", "UI Engineer"],
  typingSpeed = 90,
  deletingSpeed = 45,
  pauseTime = 3500,
  className = "",
}: TypeWriterProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState(words[0] || "Frontend Developer");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const targetWord = words[currentWordIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        if (currentText.length < targetWord.length) {
          setCurrentText(targetWord.slice(0, currentText.length + 1));
        } else {
          // Pause at full word
          setTimeout(() => setIsDeleting(true), pauseTime);
          return;
        }
      } else {
        if (currentText.length > 0) {
          setCurrentText(targetWord.slice(0, currentText.length - 1));
        } else {
          // Done deleting, go to next
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          return;
        }
      }
    };

    const timer = setTimeout(
      handleTyping,
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={className}>
      <span className="bg-gradient-to-r from-[#8B00F5] via-[#A855F7] to-[#D946EF] bg-clip-text text-transparent">
        {currentText}
      </span>
      <span className="inline-block ml-1 font-light text-[#8B00F5] dark:text-[#d946ef] animate-[blink_1s_steps(2,start)_infinite]">
        |
      </span>
    </span>
  );
}

export default TypeWriter;
