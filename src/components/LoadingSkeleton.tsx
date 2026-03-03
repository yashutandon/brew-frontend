"use client";

import { motion } from "framer-motion";

function Bone({ className }: { className: string }) {
  return (
    <motion.div
      className={`rounded-xl bg-white/5 ${className}`}
      animate={{ opacity: [0.4, 0.7, 0.4] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export function LoadingSkeleton() {
  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Title */}
      <div className="text-center space-y-3">
        <Bone className="h-10 w-72 mx-auto" />
        <Bone className="h-5 w-40 mx-auto" />
      </div>

      {/* Content area */}
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6">
        {/* Poster */}
        <Bone className="w-full aspect-2/3 max-w-70 mx-auto" />

        {/* Details */}
        <div className="space-y-4">
          <div className="flex gap-3">
            <Bone className="h-16 w-28" />
            <Bone className="h-16 w-24" />
          </div>
          <Bone className="h-5 w-full" />
          <Bone className="h-5 w-4/5" />
          <Bone className="h-5 w-3/5" />
          <div className="grid grid-cols-2 gap-3">
            <Bone className="h-14" />
            <Bone className="h-14" />
            <Bone className="h-14" />
            <Bone className="h-14" />
          </div>
        </div>
      </div>

      {/* Sentiment card */}
      <Bone className="h-80 w-full" />
    </div>
  );
}