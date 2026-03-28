import { useState, useEffect } from "react";
import { WordDetail, SearchResult } from "@workspace/api-client-react";

export interface HistoryItem {
  id: number;
  word: string;
  wordClass?: string;
  uzbekMeanings: string[];
  example?: string;
  timestamp: number;
}

const HISTORY_KEY = "lugat_search_history";

export function useHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(HISTORY_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const addToHistory = (word: WordDetail | SearchResult) => {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.id !== word.id);
      const newItem: HistoryItem = {
        id: word.id,
        word: word.word,
        wordClass: word.wordClass,
        uzbekMeanings: word.uzbekMeanings || [],
        example: (word as WordDetail).example || (word as WordDetail).examples || "",
        timestamp: Date.now(),
      };
      const updated = [newItem, ...filtered].slice(0, 50); // Keep last 50
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(HISTORY_KEY);
  };

  return { history, addToHistory, clearHistory };
}
