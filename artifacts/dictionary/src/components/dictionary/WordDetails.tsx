import { WordDetail } from "@workspace/api-client-react";
import { Volume2, Bookmark, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

interface WordDetailsProps {
  word: WordDetail;
}


export function WordDetails({ word }: WordDetailsProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const isFav = isFavorite(word.id);
  const [isSpeaking, setIsSpeaking] = useState(false);

  function handleSpeak() {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    const utterance = new SpeechSynthesisUtterance(word.word);
    utterance.lang = "en-US";
    utterance.rate = 0.85;
    utterance.pitch = 1;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }

  // Helper to split synonyms
  const synonymList = word.synonyms ? word.synonyms.split(',').map(s => s.trim()).filter(Boolean) : [];
  const antonymList = word.antonyms ? word.antonyms.split(',').map(s => s.trim()).filter(Boolean) : [];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full pb-24 flex flex-col lg:flex-row gap-12 lg:gap-16"
    >
      {/* Main Content Area */}
      <div className="flex-1 max-w-4xl">
        <div className="flex items-center gap-6 mb-4">
          <h1 className="font-serif text-5xl sm:text-6xl md:text-[4rem] font-bold text-[var(--primary)] tracking-tight">
            {word.word}
          </h1>
          
          <div className="flex items-center gap-2 mt-2">
            <button
              onClick={handleSpeak}
              title="Hear pronunciation"
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                isSpeaking
                  ? "bg-[var(--secondary)] text-white scale-110 shadow-md"
                  : "bg-[var(--surface-container-high)] text-[var(--primary)] hover:bg-[var(--surface-container-highest)]"
              )}
            >
              <Volume2 className={cn("w-5 h-5", isSpeaking && "animate-pulse")} />
            </button>
            <button 
              onClick={() => toggleFavorite(word)}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                isFav 
                  ? "bg-[var(--secondary)]/10 text-[var(--secondary)] hover:bg-[var(--secondary)]/20" 
                  : "bg-[var(--surface-container-high)] text-[var(--on-surface-variant)] hover:bg-[var(--surface-container-highest)] hover:text-[var(--on-surface)]"
              )}
            >
              <Bookmark className="w-5 h-5" fill={isFav ? "currentColor" : "none"} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-12">
          {word.wordClass && (
            <span className="font-inter text-[0.6875rem] font-bold uppercase tracking-[0.05em] px-3 py-1 bg-[var(--surface-container-high)] text-[var(--on-surface-variant)] rounded-md">
              {word.wordClass}
            </span>
          )}
          {word.pronunciation && (
            <span className="font-inter text-sm text-[var(--on-surface-variant)] font-medium">
              /{word.pronunciation}/
            </span>
          )}
        </div>

        {/* Main Definition - Uzbek prominent */}
        <div className="mb-16">
          <h3 className="font-inter text-xs font-bold uppercase tracking-[0.05em] text-[var(--on-surface-variant)] mb-6">
            Main Definition
          </h3>
          
          <div className="space-y-12">
            {word.uzbekMeanings.map((meaning, index) => (
              <div key={index} className="relative pl-6">
                {/* Best Match Indicator for first item */}
                {index === 0 && (
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--secondary)] rounded-full"></div>
                )}
                
                <h4 className="font-inter text-2xl sm:text-3xl font-medium text-[var(--on-surface)] mb-4 leading-tight">
                  {meaning}
                </h4>
                
                {index === 0 && (word.example || word.examples) && (
                  <div className="font-inter text-lg text-[var(--on-surface-variant)] italic leading-relaxed">
                    {word.example && <p>"{word.example}"</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Example Sentences */}
        {(word.examples || word.moreExamples) && (
          <div className="mb-16 bg-[var(--surface-container-low)] -mx-4 sm:-mx-8 px-4 sm:px-8 py-12 rounded-3xl">
            <h3 className="font-serif text-2xl font-bold text-[var(--primary)] mb-8">
              Example Sentences
            </h3>
            
            <div className="space-y-6">
              {word.examples && (
                <div className="bg-[var(--surface-container-lowest)] p-6 rounded-2xl shadow-sm">
                  <div 
                    className="dict-examples text-base font-inter" 
                    dangerouslySetInnerHTML={{ __html: word.examples }} 
                  />
                </div>
              )}
              
              {word.moreExamples && (
                <div className="bg-[var(--surface-container-lowest)] p-6 rounded-2xl shadow-sm">
                  <div 
                    className="dict-examples text-base font-inter" 
                    dangerouslySetInnerHTML={{ __html: word.moreExamples }} 
                  />
                </div>
              )}
            </div>
          </div>
        )}
        
        {/* Phrases */}
        {word.phrases && word.phrases.length > 0 && (
          <div className="mb-12">
            <h3 className="font-serif text-2xl font-bold text-[var(--primary)] mb-6">
              Related Phrases
            </h3>
            <div className="space-y-4">
              {word.phrases.map((phrase) => (
                <div key={phrase.id} className="p-5 bg-[var(--surface-container-lowest)] rounded-2xl border border-[var(--surface-container-high)]">
                  <p className="font-serif text-xl font-bold text-[var(--on-surface)] mb-2">
                    {phrase.phrase}
                  </p>
                  <p className="font-inter text-[var(--secondary)] font-medium">
                    {phrase.uzbekMeanings.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Sidebar - Synonyms & Antonyms */}
      <div className="w-full lg:w-[320px] shrink-0 pt-4">
        {synonymList.length > 0 && (
          <div className="mb-12">
            <h3 className="font-inter text-xs font-bold uppercase tracking-[0.05em] text-[var(--on-surface-variant)] mb-4">
              Synonyms
            </h3>
            <div className="flex flex-wrap gap-2">
              {synonymList.map((syn, idx) => (
                <span 
                  key={idx} 
                  className="px-4 py-1.5 bg-[var(--surface-container-high)] hover:bg-[var(--secondary-container)] hover:text-[var(--on-secondary-container)] text-[var(--on-surface)] font-inter text-sm font-medium rounded-full transition-colors cursor-pointer"
                >
                  {syn}
                </span>
              ))}
            </div>
          </div>
        )}

        {antonymList.length > 0 && (
          <div className="mb-12">
            <h3 className="font-inter text-xs font-bold uppercase tracking-[0.05em] text-[var(--on-surface-variant)] mb-4">
              Antonyms
            </h3>
            <div className="flex flex-wrap gap-2">
              {antonymList.map((ant, idx) => (
                <span 
                  key={idx} 
                  className="px-4 py-1.5 bg-[var(--surface-container-high)] hover:bg-[var(--secondary-container)] hover:text-[var(--on-secondary-container)] text-[var(--on-surface)] font-inter text-sm font-medium rounded-full transition-colors cursor-pointer"
                >
                  {ant}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Inspirational Image Card */}
        <div className="mt-12 rounded-2xl overflow-hidden relative group">
          <img src="/inspirational-desk.png" alt="Inspirational scholarly desk" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000666]/90 via-[#000666]/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6">
            <p className="font-serif text-white text-lg font-medium leading-tight mb-2">
              "Language is the archive of history."
            </p>
            <p className="font-inter text-white/70 text-xs uppercase tracking-widest font-bold">
              Ralph Waldo Emerson
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
