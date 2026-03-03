"use client";

import { motion, AnimatePresence } from "framer-motion";
import { SearchBar } from "@/components/SearchBar";
import { MovieCard } from "@/components/MovieCard";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { ErrorMessage } from "@/components/ErrorMessage";
import { useMovieSearch } from "@/hooks/useMovieSearch";

export default function HomePage() {
  const { data, status, errorMessage, search, reset } = useMovieSearch();

  return (
    <main className="min-h-screen bg-[#0a0a0a] relative overflow-x-hidden flex flex-col">
      
      {/* 🌌 Ambient Background Glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[70vw] max-w-[600px] h-[70vw] max-h-[600px] bg-amber-500/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -left-20 w-[60vw] max-w-[500px] h-[60vw] max-h-[500px] bg-indigo-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[60vw] max-w-[500px] h-[60vw] max-h-[500px] bg-rose-500/5 rounded-full blur-[100px]" />
      </div>

      {/* ───────────────── Main Content ───────────────── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 flex-1">
        
        {/* Hero */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="text-white">Cine</span>
            <span className="text-amber-400">Scope</span>
          </h1>

          <p className="text-zinc-500 text-sm sm:text-base md:text-lg max-w-lg mx-auto leading-relaxed px-2">
            Enter any IMDb movie ID to get rich details and{" "}
            <span className="text-zinc-400">AI-powered</span> audience sentiment analysis.
          </p>
        </motion.header>

        {/* Search Bar */}
        <div className="mb-10 sm:mb-14">
          <SearchBar
            onSearch={search}
            isLoading={status === "loading"}
            onReset={reset}
            hasResults={status === "success"}
          />
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          
          {status === "loading" && (
            <motion.div
              key="loading"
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
              className="px-2"
            >
              <ErrorMessage message={errorMessage} />
            </motion.div>
          )}

          {status === "success" && data && (
            <motion.div
              key="success"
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
              className="text-center py-4 sm:py-8"
            >
              <p className="text-zinc-600 text-xs sm:text-sm">
                Search above to analyze any film
              </p>

              <div className="mt-3 sm:mt-4 flex flex-wrap justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-zinc-700 px-4">
                {[
                  { id: "tt0133093", title: "The Matrix" },
                  { id: "tt0111161", title: "Shawshank Redemption" },
                  { id: "tt0068646", title: "The Godfather" },
                  { id: "tt0816692", title: "Interstellar" },
                ].map(({ id, title }) => (
                  <button
                    key={id}
                    onClick={() => search(id)}
                    className="px-4 py-2 rounded-xl border border-white/5 hover:border-white/20 hover:text-zinc-400 transition-all font-mono w-full sm:w-auto"
                  >
                    {title}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* ───────────────── Footer (Sticky & Compact) ───────────────── */}
      <footer className="relative z-10 border-t border-white/5 py-3 text-center text-[11px] sm:text-xs text-zinc-600">
        CineScope · Powered by OMDB & OpenAI
      </footer>

    </main>
  );
}