"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Rating } from "@/types";
import { formatVotes } from "@/lib/utils";

interface RatingsBadgesProps {
  imdbRating: string;
  imdbVotes: string;
  metascore: string;
  ratings: Rating[];
}

export function RatingsBadges({
  imdbRating,
  imdbVotes,
  metascore,
  ratings,
}: RatingsBadgesProps) {
  const rtRating = ratings.find((r) =>
    r.source.toLowerCase().includes("rotten")
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="flex flex-wrap gap-3"
    >
      {/* IMDb */}
      {imdbRating !== "N/A" && (
        <div className="flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 rounded-xl px-4 py-2">
          <Star size={14} className="text-amber-400 fill-amber-400" />
          <div>
            <div className="text-lg font-bold text-amber-400 leading-none">
              {imdbRating}
              <span className="text-xs text-amber-400/60 font-normal">/10</span>
            </div>
            <div className="text-[10px] text-zinc-500 mt-0.5">
              {formatVotes(imdbVotes)} votes
            </div>
          </div>
        </div>
      )}

      {/* Metascore */}
      {metascore !== "N/A" && (
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
          <div>
            <div
              className={`text-lg font-bold leading-none ${
                parseInt(metascore) >= 61
                  ? "text-emerald-400"
                  : parseInt(metascore) >= 40
                  ? "text-amber-400"
                  : "text-rose-400"
              }`}
            >
              {metascore}
            </div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Metascore</div>
          </div>
        </div>
      )}

      {/* Rotten Tomatoes */}
      {rtRating && (
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
          <div>
            <div className="text-lg font-bold leading-none text-rose-400">
              {rtRating.value}
            </div>
            <div className="text-[10px] text-zinc-500 mt-0.5">
              Rotten Tomatoes
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}