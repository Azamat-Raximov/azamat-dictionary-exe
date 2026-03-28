import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { Search, X, Loader2, ArrowRight } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import { useSearchWords } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useHistory } from "@/hooks/use-history";

interface SearchBarProps {
  autoFocus?: boolean;
  className?: string;
  size?: "default" | "large";
  placeholder?: string;
}

type Lang = "en" | "uz";

interface WordResult {
  id: number;
  word: string;
  wordClass: string;
  pronunciation: string;
  star: string;
  uzbekMeanings: string[];
}

async function searchUzbekWords(q: string, limit = 10): Promise<{ results: WordResult[] }> {
  const base = (import.meta.env.BASE_URL ?? "/").replace(/\/$/, "");
  const res = await fetch(`${base}/api/dictionary/search-uz?q=${encodeURIComponent(q)}&limit=${limit}`);
  if (!res.ok) throw new Error("Search failed");
  return res.json();
}

export function SearchBar({
  autoFocus = false,
  className,
  size = "default",
  placeholder,
}: SearchBarProps) {
  const [, setLocation] = useLocation();
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState<Lang>("en");
  const [isFocused, setIsFocused] = useState(false);
  const [uzResults, setUzResults] = useState<WordResult[]>([]);
  const [uzLoading, setUzLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 300);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { addToHistory } = useHistory();

  const { data: enData, isLoading: enLoading } = useSearchWords(
    { q: debouncedQuery, limit: 10 },
    { query: { enabled: lang === "en" && debouncedQuery.length > 0 } }
  );

  useEffect(() => {
    if (lang !== "uz" || debouncedQuery.length === 0) {
      setUzResults([]);
      return;
    }
    setUzLoading(true);
    searchUzbekWords(debouncedQuery, 10)
      .then((d) => setUzResults(d.results))
      .catch(() => setUzResults([]))
      .finally(() => setUzLoading(false));
  }, [debouncedQuery, lang]);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (result: WordResult) => {
    addToHistory(result);
    setQuery("");
    setIsFocused(false);
    setLocation(`/word/${result.id}`);
  };

  const handleClear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  const toggleLang = () => {
    setLang((l) => (l === "en" ? "uz" : "en"));
    setQuery("");
    inputRef.current?.focus();
  };

  const isLoading = lang === "en" ? enLoading : uzLoading;
  const results = lang === "en" ? (enData?.results ?? []) : uzResults;
  const hasResults = results.length > 0;
  const showDropdown = isFocused && query.length > 0;

  const defaultPlaceholder =
    placeholder ?? (lang === "en" ? "Search for an English word..." : "O'zbek so'z kiriting...");

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full z-40 max-w-3xl", className)}
    >
      <div
        className={cn(
          "relative flex items-center w-full rounded-full transition-all duration-300",
          isFocused
            ? "bg-[var(--surface-container-lowest)] outline outline-1 outline-[rgba(118,118,131,0.2)] shadow-[0_8px_32px_rgba(26,28,29,0.06)]"
            : "bg-[var(--surface-container-high)]",
          size === "large" ? "h-16 pl-6 pr-2" : "h-12 pl-4 pr-2"
        )}
      >
        <Search
          className={cn(
            "shrink-0 transition-colors text-[var(--on-surface-variant)]",
            size === "large" ? "w-6 h-6 mr-4" : "w-5 h-5 mr-3"
          )}
        />

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder={defaultPlaceholder}
          className={cn(
            "flex-1 bg-transparent border-none outline-none placeholder:text-[var(--on-surface-variant)] text-[var(--on-surface)] font-inter min-w-0",
            size === "large" ? "text-lg" : "text-base"
          )}
        />

        {query && (
          <button
            onClick={handleClear}
            className="p-2 shrink-0 rounded-full text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] transition-colors mr-1"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={toggleLang}
          title={lang === "en" ? "Switch to Uzbek search" : "Switch to English search"}
          className={cn(
            "shrink-0 rounded-full font-bold font-inter text-xs tracking-wide transition-all border-2 flex items-center justify-center select-none",
            size === "large" ? "w-14 h-10 mr-2" : "w-12 h-8 mr-1",
            lang === "en"
              ? "bg-[var(--primary)] text-white border-[var(--primary)]"
              : "bg-transparent text-[var(--primary)] border-[var(--primary)]"
          )}
        >
          {lang === "en" ? "ENG" : "UZB"}
        </button>

        {size === "large" && (
          <button
            className="h-12 w-12 rounded-full bg-[var(--primary)] text-white flex items-center justify-center hover:bg-[var(--primary)]/90 transition-all shrink-0"
            onClick={() => {
              if (hasResults && results[0]) {
                handleSelect(results[0]);
              }
            }}
          >
            <Search className="w-5 h-5" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[calc(100%+8px)] w-full bg-[var(--surface-container-lowest)] rounded-2xl shadow-[0_8px_32px_rgba(26,28,29,0.12)] overflow-hidden"
          >
            {isLoading ? (
              <div className="flex items-center justify-center p-8 text-[var(--on-surface-variant)]">
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                <span className="font-inter text-sm">Searching...</span>
              </div>
            ) : hasResults ? (
              <div className="max-h-[60vh] overflow-y-auto py-2">
                {results.map((result) => (
                  <button
                    key={result.id}
                    onClick={() => handleSelect(result)}
                    className="w-full text-left px-4 sm:px-6 py-3 sm:py-4 flex items-center gap-3 sm:gap-4 hover:bg-[var(--surface-container-high)] transition-colors group"
                  >
                    <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3">
                      <span className="font-serif font-bold text-lg sm:text-xl text-[var(--on-surface)] shrink-0">
                        {result.word}
                      </span>
                      {result.wordClass && (
                        <span className="font-inter text-[0.6rem] uppercase tracking-[0.05em] text-[var(--on-surface-variant)] shrink-0">
                          {result.wordClass}
                        </span>
                      )}
                      <span className="font-inter text-sm text-[var(--secondary)] truncate">
                        {result.uzbekMeanings?.join(", ")}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--on-surface-variant)] opacity-0 group-hover:opacity-100 group-hover:text-[var(--primary)] transition-all -translate-x-2 group-hover:translate-x-0 shrink-0" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-10 text-[var(--on-surface-variant)]">
                <p className="text-center font-inter font-medium text-[var(--on-surface)]">No results found</p>
                <p className="text-sm mt-1 text-center font-inter">Try a different word or spelling.</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
