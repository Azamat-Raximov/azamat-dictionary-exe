import { useState, useEffect } from "react";
import { WordDetail } from "@workspace/api-client-react";

export interface FavoriteItem {
  id: number;
  word: string;
  wordClass?: string;
  uzbekMeanings: string[];
  synonyms?: string | null;
  timestamp: number;
}

const FAVORITES_KEY = "lugat_favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse favorites", e);
      }
    }
  }, []);

  const toggleFavorite = (word: WordDetail) => {
    setFavorites((prev) => {
      const exists = prev.find((item) => item.id === word.id);
      let updated;
      if (exists) {
        updated = prev.filter((item) => item.id !== word.id);
      } else {
        const newItem: FavoriteItem = {
          id: word.id,
          word: word.word,
          wordClass: word.wordClass,
          uzbekMeanings: word.uzbekMeanings || [],
          synonyms: word.synonyms,
          timestamp: Date.now(),
        };
        updated = [newItem, ...prev];
      }
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const isFavorite = (id: number) => {
    return favorites.some((item) => item.id === id);
  };

  return { favorites, toggleFavorite, isFavorite };
}
