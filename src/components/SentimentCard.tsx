"use client";

import { motion } from "framer-motion";
import { Brain, TrendingUp, TrendingDown, Sparkles } from "lucide-react";
import { SentimentAnalysis } from "@/types";
import { SentimentMeter } from "./SentimentMeter";

interface SentimentCardProps {
  sentiment: SentimentAnalysis;
}

export function SentimentCard({ sentiment }: SentimentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-2xl bg-white/3 border border-white/10 p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
          <Brain size={18} className="text-amber-400" />
        </div>
        <div>
          <h3 className="font-bold text-white text-sm">AI Sentiment Analysis</h3>
          <p className="text-xs text-zinc-500">Powered by OpenAI</p>
        </div>
      </div>

      {/* Meter */}
      <SentimentMeter
        score={sentiment.sentimentScore}
        classification={sentiment.classification}
      />

      {/* One-liner */}
      <p className="text-sm text-zinc-400 italic border-l-2 border-amber-400/40 pl-4">
        {sentiment.audienceReception}
      </p>

      {/* Summary */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Sparkles size={13} className="text-zinc-500" />
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
            Analysis
          </span>
        </div>
        <p className="text-sm text-zinc-300 leading-relaxed">
          {sentiment.summary}
        </p>
      </div>

      {/* Pros & Cons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Pros */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <TrendingUp size={13} />
            <span className="text-[10px] uppercase tracking-widest font-semibold">
              Strengths
            </span>
          </div>
          <ul className="space-y-1.5">
            {sentiment.pros.map((pro, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="text-xs text-zinc-400 flex gap-2"
              >
                <span className="text-emerald-400 mt-0.5 shrink-0">✓</span>
                {pro}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Cons */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-rose-400">
            <TrendingDown size={13} />
            <span className="text-[10px] uppercase tracking-widest font-semibold">
              Criticisms
            </span>
          </div>
          <ul className="space-y-1.5">
            {sentiment.cons.map((con, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.07 }}
                className="text-xs text-zinc-400 flex gap-2"
              >
                <span className="text-rose-400 mt-0.5 shrink-0">—</span>
                {con}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Key Themes */}
      <div className="space-y-2">
        <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
          Key Themes
        </span>
        <div className="flex flex-wrap gap-2">
          {sentiment.keyThemes.map((theme, i) => (
            <motion.span
              key={theme}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.06 }}
              className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-400"
            >
              #{theme}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}