"use client";

import { motion } from "framer-motion";
import { getSentimentBg } from "@/lib/utils";

interface SentimentMeterProps {
  score: number;
  classification: "positive" | "mixed" | "negative";
}

export function SentimentMeter({ score, classification }: SentimentMeterProps) {
  // Determine fill color based on score
  const fillColor =
    score >= 65
      ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
      : score <= 35
      ? "bg-gradient-to-r from-rose-600 to-rose-400"
      : "bg-gradient-to-r from-amber-600 to-amber-400";

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest">
          Sentiment Score
        </span>
        <div
          className={`px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider ${getSentimentBg(
            classification
          )}`}
        >
          {classification}
        </div>
      </div>

      {/* Meter track */}
      <div className="relative h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
        <motion.div
          className={`h-full rounded-full ${fillColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        />
      </div>

      <div className="flex justify-between text-[10px] text-zinc-600 font-mono">
        <span>Negative</span>
        <span className="font-bold text-zinc-400 text-sm">{score}/100</span>
        <span>Positive</span>
      </div>
    </div>
  );
}