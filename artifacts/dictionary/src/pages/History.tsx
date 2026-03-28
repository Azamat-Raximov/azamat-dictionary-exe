import { useHistory } from "@/hooks/use-history";
import { Link } from "wouter";
import { Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SearchBar } from "@/components/search/SearchBar";

export default function HistoryPage() {
  const { history, clearHistory } = useHistory();

  const timeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--on-surface)] font-inter pb-24">
      <div className="sticky top-0 z-40 bg-[var(--surface)]/80 backdrop-blur-xl py-4 border-b border-[var(--surface-container-high)] shadow-[0_8px_32px_rgba(26,28,29,0.02)] hidden md:block">
        <div className="max-w-5xl mx-auto px-8">
          <SearchBar className="max-w-full" />
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--secondary)]/10 text-[var(--secondary)] rounded-md mb-4">
              <Clock className="w-4 h-4" />
              <span className="font-inter text-xs font-bold uppercase tracking-[0.05em]">Activity Journal</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--primary)]">Recent Searches</h1>
          </div>
          
          {history.length > 0 && (
            <button 
              onClick={clearHistory}
              className="text-sm font-medium text-[var(--on-surface-variant)] hover:text-red-600 transition-colors underline underline-offset-4"
            >
              Clear History
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="py-20 text-center bg-[var(--surface-container-lowest)] rounded-3xl border border-[var(--surface-container-high)]">
            <Clock className="w-12 h-12 text-[var(--surface-container-high)] mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-bold text-[var(--primary)] mb-2">No history yet</h3>
            <p className="text-[var(--on-surface-variant)] font-inter max-w-md mx-auto">
              Your recent searches will appear here. Start exploring the archive to build your journal.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {history.map((item, index) => (
              <motion.div 
                key={`${item.id}-${item.timestamp}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-[var(--surface-container-lowest)] p-6 rounded-2xl shadow-sm border border-[var(--surface-container-high)] hover:shadow-md transition-shadow group flex flex-col h-full relative overflow-hidden"
              >
                <div className="absolute left-0 top-6 bottom-6 w-[3px] bg-[var(--secondary)] rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="flex justify-between items-start mb-4">
                  {item.wordClass && (
                    <span className="font-inter text-[0.6875rem] font-bold uppercase tracking-[0.05em] px-2 py-1 bg-[var(--surface-container-high)] text-[var(--on-surface-variant)] rounded-md">
                      {item.wordClass}
                    </span>
                  )}
                  <span className="text-xs text-[var(--on-surface-variant)] font-medium bg-[var(--surface)] px-2 py-1 rounded-md">
                    {timeAgo(item.timestamp)}
                  </span>
                </div>
                
                <h3 className="font-serif text-2xl font-bold text-[var(--on-surface)] mb-3">
                  {item.word}
                </h3>
                
                <div className="pl-3 border-l-2 border-[var(--secondary)]/30 mb-4">
                  <p className="font-inter font-medium text-[var(--on-surface)] line-clamp-1">
                    {item.uzbekMeanings[0]}
                  </p>
                </div>
                
                {item.example && (
                  <p className="font-inter text-sm text-[var(--on-surface-variant)] italic line-clamp-2 mb-6 flex-1">
                    "{item.example.replace(/<[^>]*>?/gm, '')}"
                  </p>
                )}
                
                <div className="mt-auto pt-4 border-t border-[var(--surface-container-high)]">
                  <Link href={`/word/${item.id}`}>
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--primary)] group-hover:text-[var(--secondary)] transition-colors cursor-pointer">
                      View Details
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
}
