"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Check, Loader } from "lucide-react";
import { Eyebrow, GlowBackdrop } from "./primitives";

const STAGES = [
  "resolving identity",
  "counting public repositories",
  "weighing your stars",
  "reading the last 90 days",
  "classifying your circadian rhythm",
  "staging the drama",
];

export function Loading({ username }: { username: string }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStage((s) => Math.min(s + 1, STAGES.length - 1));
    }, 620);
    return () => window.clearInterval(id);
  }, []);

  const progress = Math.min(
    94,
    Math.round(((stage + 1) / STAGES.length) * 100)
  );

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5">
      <GlowBackdrop />
      <Eyebrow className="mb-4">now wrapping</Eyebrow>
      <motion.h2
        key={username}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-full truncate font-display text-4xl font-extrabold tracking-tight sm:text-6xl"
      >
        <span className="text-primary">@</span>
        {username}
      </motion.h2>
      <div className="mt-10 w-full max-w-xs space-y-2">
        {STAGES.map((label, index) => (
          <div
            key={label}
            className={`flex items-center gap-2.5 font-mono text-xs transition-opacity duration-500 ${
              index <= stage ? "opacity-100" : "opacity-25"
            }`}
          >
            {index < stage ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
            ) : index === stage ? (
              <Loader className="h-3.5 w-3.5 shrink-0 animate-spin text-primary" />
            ) : (
              <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-zinc-700" />
            )}
            <span
              className={index === stage ? "text-zinc-200" : "text-zinc-500"}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-10 h-px w-64 overflow-hidden bg-white/10">
        <motion.div
          className="h-full bg-primary"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
      <p className="mt-4 font-mono text-[10px] text-zinc-600">
        {progress}% — consulting the merge gods
      </p>
    </div>
  );
}
