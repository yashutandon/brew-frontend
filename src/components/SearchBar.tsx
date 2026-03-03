"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Search, Film, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  onSearch: (imdbId: string) => void;
  isLoading: boolean;
  onReset?: () => void;
  hasResults?: boolean;
}

export function SearchBar({
  onSearch,
  isLoading,
  onReset,
  hasResults,
}: SearchBarProps) {
  const [value, setValue] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSearch(value);
  }

  function handleClear() {
    setValue("");
    onReset?.();
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="relative flex items-center gap-3">
        {/* Icon */}
        <div className="absolute left-5 text-zinc-500 pointer-events-none">
          <Film size={20} />
        </div>

        {/* Input */}
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter IMDb ID (e.g. tt0133093)"
          disabled={isLoading}
          className={cn(
            "w-full pl-14 pr-36 py-4 rounded-2xl text-base font-medium",
            "bg-white/5 border border-white/10 text-white placeholder-zinc-500",
            "focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50",
            "transition-all duration-200",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
          aria-label="IMDb ID input"
        />

        {/* Clear button — shown when there is a value */}
        {(value || hasResults) && !isLoading && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-30 text-zinc-500 hover:text-zinc-300 transition-colors"
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}

        {/* Submit button */}
        <motion.button
          type="submit"
          disabled={isLoading || !value.trim()}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className={cn(
            "absolute right-2 px-5 py-2.5 rounded-xl font-semibold text-sm",
            "bg-amber-400 text-zinc-950 transition-all duration-200",
            "hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed",
            "flex items-center gap-2"
          )}
        >
          {isLoading ? (
            <>
              <span className="w-4 h-4 rounded-full border-2 border-zinc-800 border-t-transparent animate-spin" />
              Analyzing
            </>
          ) : (
            <>
              <Search size={15} />
              Analyze
            </>
          )}
        </motion.button>
      </div>

      <p className="mt-2.5 text-center text-xs text-zinc-600">
        Try:{" "}
        {["tt0133093", "tt0111161", "tt0068646"].map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setValue(id)}
            className="text-zinc-500 hover:text-amber-400 transition-colors mx-1 font-mono"
          >
            {id}
          </button>
        ))}
      </p>
    </motion.form>
  );
}