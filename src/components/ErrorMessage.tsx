"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-start gap-3 p-4 rounded-2xl bg-rose-400/5 border border-rose-400/20 max-w-lg mx-auto"
      role="alert"
    >
      <AlertCircle size={18} className="text-rose-400 shrink-0 mt-0.5" />
      <p className="text-sm text-rose-300">{message}</p>
    </motion.div>
  );
}