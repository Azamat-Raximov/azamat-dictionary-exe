import { useFavorites } from "@/hooks/use-favorites";
import { Link } from "wouter";
import { Bookmark, BookmarkMinus, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SearchBar } from "@/components/search/SearchBar";

export default function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--on-surface)] font-inter pb-24">
      <div className="sticky top-0 z-40 bg-[var(--surface)]/80 backdrop-blur-xl py-4 border-b border-[var(--surface-container-high)] shadow-[0_8px_32px_rgba(26,28,29,0.02)] hidden md:block">
        <div className="max-w-5xl mx-auto px-8">
          <SearchBar className="max-w-full" />
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-12">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--primary)]/10 text-[var(--primary)] rounded-md mb-4">
            <Bookmark className="w-4 h-4 fill-current" />
            <span className="font-inter text-xs font-bold uppercase tracking-[0.05em]">Curation</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--primary)]">Your Lexicon</h1>
          <p className="text-[var(--on-surface-variant)] font-inter mt-4 text-lg">
            A carefully curated collection of {favorites.length} saved words.
          </p>
        </div>

        {favorites.length === 0 ? (
          <div className="py-20 text-center bg-[var(--surface-container-lowest)] rounded-3xl border border-[var(--surface-container-high)]">
            <Bookmark className="w-12 h-12 text-[var(--surface-container-high)] mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-bold text-[var(--primary)] mb-2">Your lexicon is empty</h3>
            <p className="text-[var(--on-surface-variant)] font-inter max-w-md mx-auto">
              Save words to your lexicon to easily access them later. 
              Click the bookmark icon on any word page.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {favorites.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-[var(--surface-container-lowest)] p-6 sm:p-8 rounded-2xl shadow-sm border border-[var(--surface-container-high)] hover:shadow-md transition-shadow relative flex flex-col sm:flex-row sm:items-center justify-between gap-6"
              >
                <div className="absolute left-0 top-6 bottom-6 w-[3px] bg-[var(--secondary)] rounded-r-full"></div>
                
                <div className="flex-1 pl-4">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-serif text-3xl font-bold text-[var(--on-surface)]">
                      {item.word}
                    </h3>
                    {item.wordClass && (
                      <span className="font-inter text-[0.6875rem] font-bold uppercase tracking-[0.05em] px-2 py-1 bg-[var(--surface-container-high)] text-[var(--on-surface-variant)] rounded-md">
                        {item.wordClass}
                      </span>
                    )}
                  </div>
                  
                  <p className="font-inter text-lg font-medium text-[var(--primary)] mb-3">
                    {item.uzbekMeanings[0]}
                  </p>
                  
                  {item.synonyms && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {item.synonyms.split(',').slice(0, 4).map((syn, idx) => (
                        <span key={idx} className="font-inter text-xs text-[var(--on-surface-variant)] bg-[var(--surface-container-low)] px-3 py-1 rounded-full">
                          {syn.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="flex flex-row sm:flex-col items-center gap-4 shrink-0 border-t sm:border-t-0 border-[var(--surface-container-high)] pt-4 sm:pt-0 w-full sm:w-auto justify-between sm:justify-center">
                  <Link href={`/word/${item.id}`}>
                    <button className="flex items-center gap-2 bg-gradient-to-br from-[var(--primary)] to-[var(--primary-container)] text-white px-6 py-2.5 rounded-lg font-inter text-sm font-bold shadow-sm hover:shadow-md transition-all">
                      View Details
                    </button>
                  </Link>
                  <button 
                    onClick={() => toggleFavorite(item as any)}
                    className="flex items-center gap-2 text-[var(--on-surface-variant)] hover:text-red-500 transition-colors font-inter text-sm font-medium"
                  >
                    <BookmarkMinus className="w-4 h-4" />
                    <span className="sm:hidden">Remove</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
