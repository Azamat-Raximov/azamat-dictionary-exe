import { useState, useEffect } from "react";

const WORDS = [
  "serendipity",
  "ephemeral",
  "resilience",
  "paradigm",
  "eloquent",
  "catalyst",
  "paradox",
  "virtue",
  "synthesis",
  "consciousness",
];

const TYPING_SPEED = 80;
const DELETE_SPEED = 45;
const PAUSE_AFTER_WORD = 1800;
const PAUSE_BEFORE_DELETE = 400;

export function useTypingPlaceholder() {
  const [display, setDisplay] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [pausing, setPausing] = useState(false);

  useEffect(() => {
    const currentWord = WORDS[wordIndex % WORDS.length];

    if (pausing) return;

    if (!deleting && charIndex < currentWord.length) {
      const t = setTimeout(() => {
        setDisplay(currentWord.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, TYPING_SPEED);
      return () => clearTimeout(t);
    }

    if (!deleting && charIndex === currentWord.length) {
      const t = setTimeout(() => {
        setPausing(true);
        setTimeout(() => {
          setPausing(false);
          setDeleting(true);
        }, PAUSE_AFTER_WORD);
      }, PAUSE_BEFORE_DELETE);
      return () => clearTimeout(t);
    }

    if (deleting && charIndex > 0) {
      const t = setTimeout(() => {
        setDisplay(currentWord.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, DELETE_SPEED);
      return () => clearTimeout(t);
    }

    if (deleting && charIndex === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }
  }, [charIndex, deleting, pausing, wordIndex]);

  return display ? `Try "${display}"` : "Search any English word...";
}
