import clsx, { type ClassValue } from "clsx";

/** Utility to merge Tailwind classes conditionally */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Maps sentiment classification to display color tokens
 */
export function getSentimentColor(
  classification: "positive" | "mixed" | "negative"
): string {
  const map = {
    positive: "text-emerald-400",
    mixed: "text-amber-400",
    negative: "text-rose-400",
  };
  return map[classification];
}

/**
 * Maps sentiment classification to badge background color
 */
export function getSentimentBg(
  classification: "positive" | "mixed" | "negative"
): string {
  const map = {
    positive: "bg-emerald-400/10 border-emerald-400/30 text-emerald-400",
    mixed: "bg-amber-400/10 border-amber-400/30 text-amber-400",
    negative: "bg-rose-400/10 border-rose-400/30 text-rose-400",
  };
  return map[classification];
}

/**
 * Formats IMDb vote count with commas
 */
export function formatVotes(votes: string): string {
  const num = parseInt(votes.replace(/,/g, ""), 10);
  if (isNaN(num)) return votes;
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(0)}K`;
  return votes;
}