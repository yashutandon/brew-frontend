"use client";

import { motion } from "framer-motion";
import { Clapperboard, Pen, User } from "lucide-react";
import { CastMember } from "@/types";

interface CastListProps {
  cast: CastMember[];
}

const roleIcons: Record<CastMember["role"], React.ReactNode> = {
  actor: <User size={12} />,
  director: <Clapperboard size={12} />,
  writer: <Pen size={12} />,
};

const roleColors: Record<CastMember["role"], string> = {
  actor: "bg-blue-400/10 text-blue-300 border-blue-400/20",
  director: "bg-purple-400/10 text-purple-300 border-purple-400/20",
  writer: "bg-teal-400/10 text-teal-300 border-teal-400/20",
};

export function CastList({ cast }: CastListProps) {
  // Group by role
  const grouped = cast.reduce<Record<CastMember["role"], CastMember[]>>(
    (acc, member) => {
      if (!acc[member.role]) acc[member.role] = [];
      acc[member.role].push(member);
      return acc;
    },
    { actor: [], director: [], writer: [] }
  );

  const sections: Array<{ role: CastMember["role"]; label: string }> = [
    { role: "director", label: "Director" },
    { role: "writer", label: "Writer" },
    { role: "actor", label: "Cast" },
  ];

  return (
    <div className="space-y-4">
      {sections.map(({ role, label }) =>
        grouped[role]?.length > 0 ? (
          <div key={role}>
            <h4 className="text-[10px] uppercase tracking-widest text-zinc-600 mb-2 font-semibold">
              {label}
            </h4>
            <div className="flex flex-wrap gap-2">
              {grouped[role].map((member, i) => (
                <motion.span
                  key={member.name}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border ${roleColors[role]}`}
                >
                  {roleIcons[role]}
                  {member.name}
                </motion.span>
              ))}
            </div>
          </div>
        ) : null
      )}
    </div>
  );
}