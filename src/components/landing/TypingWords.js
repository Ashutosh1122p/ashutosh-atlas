
"use client";

import { useEffect, useState } from "react";

const words = [
  "Intelligent Systems",
  "AI-Powered Solutions",
  "Scalable Applications",
  "Real-World Products",
  "Digital Experiences",
];

export default function TypingWords() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    let delay = deleting ? 45 : 85;

    if (!deleting && displayText === currentWord) {
      delay = 1600;
    }

    if (deleting && displayText === "") {
      delay = 350;
    }

    const timer = setTimeout(() => {
      if (!deleting && displayText === currentWord) {
        setDeleting(true);
      } else if (deleting && displayText === "") {
        setDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      } else if (deleting) {
        setDisplayText(currentWord.slice(0, displayText.length - 1));
      } else {
        setDisplayText(currentWord.slice(0, displayText.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayText, deleting, wordIndex]);

  return (
    <div className="typing-line" aria-live="polite">
      <span className="typing-prefix">I CREATE </span>
      <span className="typing-text">{displayText}</span>
      <span className="typing-cursor">|</span>
    </div>
  );
}
