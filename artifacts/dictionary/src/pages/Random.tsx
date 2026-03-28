import { useLocation } from "wouter";
import { Header } from "@/components/layout/Header";
import { SearchBar } from "@/components/search/SearchBar";
import { WordDetails } from "@/components/dictionary/WordDetails";
import { WordSkeleton } from "@/components/dictionary/WordSkeleton";
import { useGetRandomWord } from "@workspace/api-client-react";
import { Sparkles, ArrowLeft, RefreshCw } from "lucide-react";
import { useEffect } from "react";

export default function Random() {
  const [, setLocation] = useLocation();

  const { data: word, isLoading, refetch, isFetching } = useGetRandomWord({
    query: {
      refetchOnMount: true,
      gcTime: 0, // Ensure fresh data
    }
  });

  // Scroll to top when loading new word
  useEffect(() => {
    if (!isFetching) {
      window.scrollTo(0, 0);
    }
  }, [isFetching]);

  return (
    <div className="min-h-screen bg-background relative">
      {/* Surprise background effect */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent pointer-events-none" />
      
      <Header />
      
      <div className="sticky top-16 z-40 bg-background/95 backdrop-blur py-4 border-b border-border/50 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchBar className="max-w-full" />
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <button 
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground group w-fit transition-colors"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to search
          </button>

          <button 
            onClick={() => refetch()}
            disabled={isFetching}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-medium shadow-md shadow-primary/20 hover:shadow-lg hover:bg-primary/90 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <RefreshCw className={`w-4 h-4 ${isFetching ? 'animate-spin' : ''}`} />
            Another Random Word
          </button>
        </div>

        <div className="mb-6 flex items-center gap-2 text-primary font-serif italic">
          <Sparkles className="w-5 h-5" />
          <span>Word of the moment</span>
        </div>

        {isLoading || isFetching ? (
          <WordSkeleton />
        ) : word ? (
          <WordDetails word={word} />
        ) : (
          <div className="text-center py-20 text-muted-foreground">
            Failed to load a random word.
          </div>
        )}
      </main>
    </div>
  );
}
