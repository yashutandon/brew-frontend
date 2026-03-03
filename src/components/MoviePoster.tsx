"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ImageOff } from "lucide-react";
import Image from "next/image";

interface MoviePosterProps {
  poster: string;
  title: string;
}

export function MoviePoster({ poster, title }: MoviePosterProps) {
  const [error, setError] = useState(false);

  if (!poster || error) {
    return (
      <div className="w-full aspect-2/3 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-3 text-zinc-600">
        <ImageOff size={40} />
        <span className="text-sm">No poster available</span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="relative w-full aspect-2/3 rounded-2xl overflow-hidden shadow-2xl shadow-black/60"
    >
      <Image
        src={poster}
        alt={`${title} poster`}
        fill
        className="object-cover"
        onError={() => setError(true)}
        sizes="(max-width: 768px) 100vw, 300px"
        priority
      />
      {/* Subtle bottom gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
    </motion.div>
  );
}