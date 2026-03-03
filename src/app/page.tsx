"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Film } from "lucide-react";
import { SearchBar } from "@/components/SearchBar";
import { MovieCard } from "@/components/MovieCard";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { ErrorMessage } from "@/components/ErrorMessage";
import { useMovieSearch } from "@/hooks/useMovieSearch";

export default function HomePage() {
  const { data, status, errorMessage, search, reset } = useMovieSearch();

  return (
    <main className="min-h-screen bg-[#0a0a0a] relative overflow-hidden">
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-150 h-150 bg-amber-500/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -left-32 w-100 h-100 bg-indigo-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-100 h-100 bg-rose-500/4 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        {/* ── Hero Header ──────────────────────────────────────────────────── */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          {/* Logo mark */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-400/10 border border-amber-400/20 mb-6"
          >
            <Film size={28} className="text-amber-400" />
          </motion.div>

          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="text-white">Cine</span>
            <span className="text-amber-400">Scope</span>
          </h1>

          <p className="text-zinc-500 text-base sm:text-lg max-w-md mx-auto leading-relaxed">
            Enter any IMDb movie ID to get rich details and{" "}
            <span className="text-zinc-400">AI-powered</span> audience sentiment
            analysis.
          </p>
        </motion.header>

        {/* ── Search Bar ───────────────────────────────────────────────────── */}
        <div className="mb-12">
          <SearchBar
            onSearch={search}
            isLoading={status === "loading"}
            onReset={reset}
            hasResults={status === "success"}
          />
        </div>

        {/* ── Content Area ─────────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {status === "loading" && (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoadingSkeleton />
            </motion.div>
          )}

          {status === "error" && errorMessage && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <ErrorMessage message={errorMessage} />
            </motion.div>
          )}

          {status === "success" && data && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <MovieCard movie={data.movie} sentiment={data.sentiment} />
            </motion.div>
          )}

          {status === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <p className="text-zinc-700 text-sm">
                Search above to analyze any film
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs text-zinc-700">
                {[
                  { id: "tt0133093", title: "The Matrix" },
                  { id: "tt0111161", title: "Shawshank Redemption" },
                  { id: "tt0068646", title: "The Godfather" },
                  { id: "tt0816692", title: "Interstellar" },
                ].map(({ id, title }) => (
                  <button
                    key={id}
                    onClick={() => search(id)}
                    className="px-4 py-2 rounded-xl border border-white/5 hover:border-white/20 hover:text-zinc-400 transition-all font-mono"
                  >
                    {title}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-xs text-zinc-700 border-t border-white/5">
        CineScope · Powered by OMDB & Claude AI
      </footer>
    </main>
  );
}