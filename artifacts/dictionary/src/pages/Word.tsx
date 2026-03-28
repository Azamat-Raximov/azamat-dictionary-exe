import { useParams, useLocation } from "wouter";
import { Header } from "@/components/layout/Header";
import { SearchBar } from "@/components/search/SearchBar";
import { WordDetails } from "@/components/dictionary/WordDetails";
import { WordSkeleton } from "@/components/dictionary/WordSkeleton";
import { useGetWord } from "@workspace/api-client-react";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { useHistory } from "@/hooks/use-history";

export default function Word() {
  const { id } = useParams<{ id: string }>();
  const wordId = parseInt(id || "0");
  const [, setLocation] = useLocation();
  const { addToHistory } = useHistory();

  const { data: word, isLoading, error } = useGetWord(wordId, {
    query: {
      retry: 1,
      enabled: wordId > 0,
    }
  });

  // Scroll to top when ID changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (word) {
      addToHistory(word);
    }
  }, [word]);

  if (isNaN(wordId) || wordId <= 0) {
    return (
      <div className="min-h-screen bg-[var(--surface)]">
        <Header />
        <div className="p-8 text-center mt-20">
          <h2 className="text-2xl font-serif font-bold text-[var(--primary)]">Invalid word ID</h2>
          <button onClick={() => setLocation("/")} className="mt-4 text-[var(--secondary)] font-inter font-medium hover:underline">Go back home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--on-surface)]">
      <div className="sticky top-0 z-40 bg-[var(--surface)]/80 backdrop-blur-xl py-4 border-b border-[var(--surface-container-high)] shadow-[0_8px_32px_rgba(26,28,29,0.02)] hidden md:block">
        <div className="max-w-5xl mx-auto px-8">
          <SearchBar className="max-w-full" />
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <button 
          onClick={() => setLocation("/")}
          className="flex items-center gap-2 text-sm font-inter font-medium text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] mb-8 group transition-colors"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to search
        </button>

        {isLoading ? (
          <WordSkeleton />
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 bg-[var(--surface-container-lowest)] rounded-2xl text-center shadow-sm">
            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-[var(--primary)] mb-2">Word not found</h2>
            <p className="text-[var(--on-surface-variant)] font-inter max-w-md">
              The word you are looking for might have been removed or the ID is incorrect.
            </p>
          </div>
        ) : word ? (
          <WordDetails word={word} />
        ) : null}
      </main>
    </div>
  );
}
