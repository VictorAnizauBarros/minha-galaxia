"use client";

import { BackgroundStars } from "@/components/BackgroundStars";
import { HeroSection } from "@/components/HeroSection";
import { LocationInput } from "@/components/LocationInput";
import { StarDisplay } from "@/components/StarDisplay";
import type { Location } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";

// ── DateInput (inline, small enough) ─────────────────────────────────────────
function DateInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const today = new Date().toISOString().split("T")[0];
  return (
    <div className="flex flex-col gap-2.5">
      <label className="text-[11px] text-violet-300/70 tracking-[0.12em] uppercase font-sans">
        Data Especial
      </label>
      <input
        type="date"
        value={value}
        max={today}
        onChange={(e) => onChange(e.target.value)}
        className="violet-input w-full max-w-[240px] rounded-xl px-4 py-3 text-sm font-sans"
      />
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function MinhaGalaxiaPage() {
  const [date, setDate] = useState("");
  const [location, setLocation] = useState<Location | null>(null);
  const [showMap, setShowMap] = useState(false);
  const [generating, setGen] = useState(false);

  const canGenerate = Boolean(date && location);

  const handleGenerate = useCallback(() => {
    if (!canGenerate) return;
    setShowMap(false);
    setGen(true);
    setTimeout(() => {
      setGen(false);
      setShowMap(true);
    }, 1400);
  }, [canGenerate]);

  return (
    <div className="relative min-h-screen bg-galaxy-radial text-violet-100 overflow-x-hidden">
      {/* Ambient background */}
      <BackgroundStars />
      <div className="fixed top-[-20%] right-[-15%] w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none z-0 animate-nebula" />
      <div className="fixed bottom-[-20%] left-[-15%] w-[500px] h-[500px] rounded-full bg-sky-500/7 blur-[100px] pointer-events-none z-0" />

      {/* Content */}
      <main className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 pb-24 pt-10">
        {/* ── Header ─────────────────────────────────────────── */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-[11px] tracking-[0.3em] text-violet-400/70 mb-4 uppercase font-sans">
            ✦ &nbsp; Minha Galáxia &nbsp; ✦
          </p>
          <h1 className="font-display text-galaxy-shimmer text-5xl sm:text-6xl md:text-7xl font-semibold leading-tight">
            O Céu das
            <br />
            Nossas Noites
          </h1>
          <p className="mt-3 text-violet-300/55 text-sm tracking-wide font-sans">
            Descubra como o universo estava no momento que mudou tudo
          </p>
        </motion.header>

        {/* ── Hero quote ──────────────────────────────────────── */}
        <div className="mb-12">
          <HeroSection />
        </div>

        {/* ── Form card ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass-card rounded-3xl p-7 sm:p-8 mb-10"
        >
          <div className="flex flex-col gap-6">
            <DateInput value={date} onChange={setDate} />
            <LocationInput onLocationSet={setLocation} />

            <button
              onClick={handleGenerate}
              disabled={!canGenerate || generating}
              className={`btn-galaxy w-full rounded-2xl py-4 text-white font-sans text-sm tracking-[0.12em] uppercase font-medium
                ${!canGenerate ? "opacity-40 !bg-white/5 !shadow-none cursor-not-allowed" : ""}`}
            >
              {generating ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="inline-block animate-spin-slow">✦</span>
                  Mapeando o universo…
                </span>
              ) : (
                "✦ Revelar Meu Céu"
              )}
            </button>

            {!canGenerate && (
              <p className="text-center text-violet-400/40 text-xs font-sans -mt-2">
                Preencha a data e a localização para continuar
              </p>
            )}
          </div>
        </motion.div>

        {/* ── Star map result ─────────────────────────────────── */}
        <AnimatePresence>
          {showMap && location && (
            <motion.section
              key="starmap"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center gap-6"
            >
              {/* Divider */}
              <div className="flex items-center gap-4 w-full max-w-sm">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent to-violet-500/35" />
                <span className="text-violet-400/60 text-lg">✦</span>
                <div className="flex-1 h-px bg-gradient-to-l from-transparent to-violet-500/35" />
              </div>

              <StarDisplay date={date} location={location} />
            </motion.section>
          )}
        </AnimatePresence>

        {/* ── Footer ─────────────────────────────────────────── */}
        <footer className="mt-20 text-center text-violet-500/30 text-[11px] tracking-[0.2em] font-sans uppercase">
          Feito com amor para a minha galaxia favorita, eu te amo. ✦
        </footer>
      </main>
    </div>
  );
}
