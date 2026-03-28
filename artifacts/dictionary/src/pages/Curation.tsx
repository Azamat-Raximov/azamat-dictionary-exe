import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { TOPICS } from "@/data/topics";
import { useHistory } from "@/hooks/use-history";

interface WordResult {
  id: number;
  word: string;
  wordClass: string;
  pronunciation: string;
  star: string;
  uzbekMeanings: string[];
}

async function fetchBatch(words: string[]): Promise<{ results: WordResult[] }> {
  const base = (import.meta.env.BASE_URL ?? "/").replace(/\/$/, "");
  const res = await fetch(`${base}/api/dictionary/batch?words=${words.join(",")}`);
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default function Curation() {
  const { id } = useParams<{ id: string }>();
  const topic = TOPICS.find((t) => t.id === id);
  const { addToHistory } = useHistory();

  const { data, isLoading } = useQuery({
    queryKey: ["curation", id],
    queryFn: () => fetchBatch(topic!.words),
    enabled: !!topic,
    staleTime: Infinity,
  });

  if (!topic) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[var(--on-surface-variant)]">
        <p>Collection not found.</p>
      </div>
    );
  }

  const seen = new Set<string>();
  const words = (data?.results ?? []).filter(w => {
    const key = w.word.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--on-surface)] font-inter">
      <main className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8 sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link href="/topics">
            <button className="flex items-center gap-2 text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors mb-6 font-inter text-sm font-medium">
              <ArrowLeft className="w-4 h-4" />
              All topics
            </button>
          </Link>

          <div className="flex items-start gap-4 sm:gap-6 mb-8 sm:mb-10">
            <div
              className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0"
            >
              <img
                src={`${(import.meta.env.BASE_URL ?? "/").replace(/\/$/, "")}/topic-${topic.id}.png`}
                alt={topic.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[var(--primary)] mb-1 sm:mb-2">
                {topic.title}
              </h1>
              <p className="text-[var(--on-surface-variant)] font-inter text-sm sm:text-base">
                {topic.description}
              </p>
              <p className="font-inter text-sm font-semibold mt-2" style={{ color: topic.color }}>
                {isLoading ? "Loading..." : `${words.length} words`}
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-24 text-[var(--on-surface-variant)]">
              <Loader2 className="w-6 h-6 animate-spin mr-3" />
              <span className="font-inter">Loading words...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {words.map((word, i) => (
                <motion.div
                  key={word.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.02 }}
                >
                  <Link href={`/word/${word.id}`}>
                    <div
                      onClick={() => addToHistory(word)}
                      className="bg-[var(--surface-container-lowest)] hover:bg-[var(--surface-container-high)] rounded-xl p-4 flex items-center gap-4 group cursor-pointer transition-all"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 mb-1 flex-wrap">
                          <span className="font-serif font-bold text-xl text-[var(--on-surface)]">
                            {word.word}
                          </span>
                          {word.wordClass && (
                            <span className="font-inter text-[0.6rem] uppercase tracking-widest font-bold" style={{ color: topic.color }}>
                              {word.wordClass}
                            </span>
                          )}
                        </div>
                        <p className="font-inter text-sm text-[var(--on-surface-variant)] truncate">
                          {word.uzbekMeanings[0] ?? "—"}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[var(--on-surface-variant)] opacity-0 group-hover:opacity-100 group-hover:text-[var(--primary)] transition-all -translate-x-2 group-hover:translate-x-0 shrink-0" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
