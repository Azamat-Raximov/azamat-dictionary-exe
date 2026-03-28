import { motion } from "framer-motion";
import { Send, Instagram, BadgeCheck } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--on-surface)] font-inter pb-24 sm:pb-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-8 pt-10">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-[var(--surface-container-low)] border border-[var(--surface-container-high)] overflow-hidden mb-6"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6 p-6 sm:p-8">
            <div className="flex-1">
              <span className="text-[0.6rem] font-bold tracking-[0.15em] uppercase text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full">
                Windows uchun oflayn lug'at
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--primary)] mt-4 leading-tight">
                Azamat Dictionary:<br />Tilshunoslikda yangi davr.
              </h1>
              <p className="text-[var(--on-surface-variant)] text-sm sm:text-base mt-4 leading-relaxed">
                Endi chalg'imay, kompyuteringizda ingliz tilidagi so'zlarni o'rganishingiz, saqlab qayta ko'rishingiz va ularni Topic Based tarzda ham yodlashingiz mumkin.
              </p>
            </div>
            <div className="shrink-0">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-[var(--surface-container-highest)] flex items-center justify-center overflow-hidden shadow-md">
                <img
                  src="/logo.png"
                  alt="Azamat Dictionary Logo"
                  className="w-full h-full object-contain p-2"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom two columns */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {/* Dasturchi haqida */}
          <div className="rounded-2xl bg-[var(--surface-container-low)] border border-[var(--surface-container-high)] p-6">
            <h2 className="font-serif text-lg font-bold text-[var(--on-surface)] mb-3">
              Dasturchi haqida
            </h2>
            <p className="text-[var(--on-surface-variant)] text-sm leading-relaxed mb-5">
              Azamat Raximov — 2007-yil Sirdaryo viloyatida tug'ilganman. Dasturlash tilini yaxshi bilmasam ham, AI'ni yaxshi bilaman. Va shu orqali ishlatayotgan dasturingizni yasadim. Mutlaqo bepul! Foydalaning va yaqin tanishlaringizga tavsiya qiling! Dasturni azamatlugat.uz orqali yuklab olishingiz mumkin.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="https://t.me/azamat_442"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#229ED9]/10 text-[#229ED9] hover:bg-[#229ED9]/20 transition-colors text-sm font-medium w-fit"
              >
                <Send className="w-4 h-4" />
                @azamat_442
              </a>
              <a
                href="https://instagram.com/azamat.rxmv"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-pink-500/10 text-pink-500 hover:bg-pink-500/20 transition-colors text-sm font-medium w-fit"
              >
                <Instagram className="w-4 h-4" />
                @azamat.rxmv
              </a>
            </div>
          </div>

          {/* Version card */}
          <div className="rounded-2xl bg-[var(--primary)] text-white p-6 flex flex-col justify-between">
            <div className="flex items-center gap-2 mb-4">
              <BadgeCheck className="w-6 h-6 text-[var(--secondary)]" />
              <span className="text-sm font-medium opacity-80">Versiya</span>
            </div>
            <div>
              <div className="font-serif text-4xl font-bold mb-1">v1.0.0</div>
              <div className="text-sm opacity-70 mb-4">Oxirgi yangilanish: 2025</div>
              <p className="text-xs opacity-60 leading-relaxed">
                Ba'zi tarjimalar Wisdom lug'atidan olingan.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
