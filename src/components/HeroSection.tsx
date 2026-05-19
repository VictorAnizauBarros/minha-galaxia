"use client";

import { motion } from "framer-motion";
import { useTypewriter } from "@/hooks/useTypewriter";

const HERO_TEXT = "Nesta noite, o universo testemunhou o início de tudo";

export function HeroSection() {
  const { displayed, done } = useTypewriter(HERO_TEXT, 50, 600);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="text-center px-4"
    >
      {/* Decorative top line */}
      <div className="flex items-center justify-center gap-4 mb-5">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-violet-500/40" />
        <span className="text-violet-400/60 text-xs tracking-[0.3em] uppercase">
          Momento Especial
        </span>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-violet-500/40" />
      </div>

      {/* Typewriter quote */}
      <blockquote className="font-display italic text-lg md:text-xl leading-relaxed text-violet-200/85">
        &ldquo;{displayed}
        <span
          className="inline-block w-0.5 h-[1em] bg-violet-400/90 ml-0.5 align-middle"
          style={{ animation: done ? "blink 1s step-end infinite" : "none" }}
        />
        &rdquo;
      </blockquote>

      {/* Decorative bottom */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 1 }}
        className="mt-5 h-px w-32 mx-auto bg-gradient-to-r from-transparent via-violet-500/50 to-transparent"
      />
    </motion.div>
  );
}
