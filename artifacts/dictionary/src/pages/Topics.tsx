import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { TOPICS } from "@/data/topics";

export default function Topics() {
  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--on-surface)] font-inter">
      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link href="/">
            <button className="flex items-center gap-2 text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors mb-6 font-inter text-sm font-medium">
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </button>
          </Link>

          <div className="mb-8">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--primary)] mb-2">
              Topic Based Words
            </h1>
            <p className="font-inter text-[var(--on-surface-variant)] text-base">
              Browse {TOPICS.length} themed collections of vocabulary to expand your English knowledge.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {TOPICS.map((topic, i) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
              >
                <Link href={`/curation/${topic.id}`}>
                  <div className="group cursor-pointer rounded-2xl overflow-hidden bg-[var(--surface-container-lowest)] hover:bg-[var(--surface-container-high)] border border-[var(--surface-container-high)] hover:border-[var(--primary)]/20 transition-all hover:shadow-md flex flex-col h-full">
                    <div className="w-full h-28 overflow-hidden">
                      <img
                        src={`${(import.meta.env.BASE_URL ?? "/").replace(/\/$/, "")}/topic-${topic.id}.png`}
                        alt={topic.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 p-3">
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
        </motion.div>
      </main>
    </div>
  );
}
