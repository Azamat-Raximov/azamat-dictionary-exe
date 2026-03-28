import { SearchBar } from "@/components/search/SearchBar";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useTypingPlaceholder } from "@/hooks/use-typing-placeholder";
import { TOPICS } from "@/data/topics";

const FEATURED = TOPICS.slice(0, 4);

export default function Home() {
  const placeholder = useTypingPlaceholder();

  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--on-surface)] font-inter flex flex-col overflow-x-hidden">
      {/* Hero: centered like Google */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8 pt-16 pb-10 min-h-[55vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-2xl flex flex-col items-center"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-serif text-[var(--primary)] tracking-tight mb-8 leading-tight text-center">
            Find any word.
          </h1>
          <div className="w-full">
            <SearchBar size="large" autoFocus placeholder={placeholder} />
          </div>
        </motion.div>
      </div>

      {/* Topic Based Words */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="px-4 sm:px-8 pb-12 max-w-5xl mx-auto w-full"
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[var(--on-surface)]">
              Topic Based Words
            </h2>
            <p className="font-inter text-sm text-[var(--on-surface-variant)] mt-1 hidden sm:block">
              Explore vocabulary organized by everyday themes.
            </p>
          </div>
          <Link href="/topics">
            <button className="flex items-center gap-2 text-[var(--primary)] font-inter font-semibold text-sm hover:gap-3 transition-all group">
              Explore all
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {FEATURED.map((topic, i) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
            >
              <Link href={`/curation/${topic.id}`}>
                <div className="group cursor-pointer rounded-2xl overflow-hidden bg-[var(--surface-container-lowest)] hover:bg-[var(--surface-container-high)] border border-[var(--surface-container-high)] hover:border-[var(--primary)]/20 transition-all hover:shadow-md flex flex-col">
                  <div className="w-full h-28 overflow-hidden">
                    <img
                      src={`${(import.meta.env.BASE_URL ?? "/").replace(/\/$/, "")}/topic-${topic.id}.png`}
                      alt={topic.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3 sm:p-4">
                    <h3 className="font-serif font-bold text-[var(--on-surface)] text-sm sm:text-base leading-tight group-hover:text-[var(--primary)] transition-colors">
                      {topic.title}
                    </h3>
                    <p className="font-inter text-xs text-[var(--on-surface-variant)] mt-1">
                      {topic.words.length} words
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 flex justify-center">
          <Link href="/topics">
            <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--surface-container-high)] bg-[var(--surface-container-lowest)] text-[var(--on-surface-variant)] font-inter text-sm hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all">
              View all {TOPICS.length} topics
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
