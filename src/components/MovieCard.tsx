"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Globe,
  Award,
  BookOpen,
} from "lucide-react";
import { MovieData, SentimentAnalysis } from "@/types";
import { MoviePoster } from "./MoviePoster";
import { CastList } from "./CastList";
import { RatingsBadges } from "./RatingsBadges";
import { SentimentCard } from "./SentimentCard";

interface MovieCardProps {
  movie: MovieData;
  sentiment: SentimentAnalysis;
}

function MetaItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  if (!value || value === "N/A") return null;
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-zinc-600">{icon}</div>
      <div>
        <div className="text-[10px] uppercase tracking-widest text-zinc-600 font-semibold">
          {label}
        </div>
        <div className="text-sm text-zinc-300 mt-0.5">{value}</div>
      </div>
    </div>
  );
}

export function MovieCard({ movie, sentiment }: MovieCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-5xl mx-auto"
    >
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
          {movie.title}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
          <span className="text-zinc-500 text-base">{movie.year}</span>
          {movie.rated !== "N/A" && (
            <>
              <span className="text-zinc-700">·</span>
              <span className="px-2 py-0.5 rounded border border-zinc-700 text-zinc-400 text-xs font-mono">
                {movie.rated}
              </span>
            </>
          )}
          {movie.runtime !== "N/A" && (
            <>
              <span className="text-zinc-700">·</span>
              <span className="text-zinc-500 text-sm">{movie.runtime}</span>
            </>
          )}
        </div>

        {/* Genre tags */}
        <div className="flex flex-wrap justify-center gap-2 mt-3">
          {movie.genre.map((g) => (
            <span
              key={g}
              className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-zinc-400"
            >
              {g}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Main layout: Poster | Details */}
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6 mb-6">
        {/* Poster */}
        <div className="w-full max-w-70 mx-auto md:mx-0">
          <MoviePoster poster={movie.poster} title={movie.title} />
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          {/* Ratings */}
          <RatingsBadges
            imdbRating={movie.imdbRating}
            imdbVotes={movie.imdbVotes}
            metascore={movie.metascore}
            ratings={movie.ratings}
          />

          {/* Plot */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <BookOpen size={13} className="text-zinc-600" />
              <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-semibold">
                Plot
              </span>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">{movie.plot}</p>
          </div>

          {/* Meta info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <MetaItem
              icon={<Calendar size={13} />}
              label="Released"
              value={movie.released}
            />
            <MetaItem
              icon={<Globe size={13} />}
              label="Country"
              value={movie.country}
            />
            <MetaItem
              icon={<Clock size={13} />}
              label="Language"
              value={movie.language}
            />
            <MetaItem
              icon={<Award size={13} />}
              label="Awards"
              value={movie.awards}
            />
          </div>

          {/* Cast */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-semibold">
              Crew & Cast
            </span>
            <CastList cast={movie.cast} />
          </div>
        </div>
      </div>

      {/* AI Sentiment — full width */}
      <SentimentCard sentiment={sentiment} />
    </motion.div>
  );
}