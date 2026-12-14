"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EASE, Eyebrow, GlowBackdrop } from "./primitives";

const FIELD_COLS = 26;
const FIELD_ROWS = 7;

/** Deterministic pseudo-random tone so SSR and client agree. */
function cellTone(col: number, row: number): string {
  const v = Math.abs(Math.sin(col * 12.9898 + row * 78.233) * 43758.5453) % 1;
  if (v > 0.94) return "#f59e0b";
  if (v > 0.86) return "#92550b";
  if (v > 0.74) return "#3a250c";
  if (v > 0.55) return "#1d1d24";
  return "#131318";
}

function ContributionField() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 right-0 hidden w-[40rem] max-w-[50vw] opacity-80 sm:block [mask-image:linear-gradient(to_right,transparent,black_25%,black_60%,transparent)]"
    >
      <div className="relative flex h-full items-center">
        <div
          className="grid gap-[6px]"
          style={{
            gridTemplateRows: `repeat(${FIELD_ROWS}, 12px)`,
            gridAutoFlow: "column",
          }}
        >
          {Array.from({ length: FIELD_COLS * FIELD_ROWS }, (_, i) => (
            <span
              key={i}
              className="h-3 w-3 rounded-[3px]"
              style={{
                backgroundColor: cellTone(
                  Math.floor(i / FIELD_ROWS),
                  i % FIELD_ROWS
                ),
              }}
            />
          ))}
        </div>
        <div className="animate-gw-scan absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
      </div>
    </div>
  );
}

export function Landing({
  onRun,
  ownerLogin,
}: {
  onRun: (username: string) => void;
  ownerLogin: string;
}) {
  const [value, setValue] = useState("");
  const reduce = useReducedMotion();

  const suggestions = ["torvalds", "sindresorhus", "gaearon", ownerLogin];

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const username = value.trim().replace(/^@/, "");
    if (username) onRun(username);
  };

  const entrance = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <GlowBackdrop />
      <ContributionField />
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-24 text-center">
        <motion.div {...entrance(0)}>
          <Eyebrow className="mb-6">
            an open-source experiment · no auth · no tracking
          </Eyebrow>
        </motion.div>
        <motion.h1
          {...entrance(0.1)}
          className="max-w-4xl font-display text-[clamp(3.2rem,9vw,7.5rem)] font-extrabold leading-[0.95] tracking-tight"
        >
          Your code has a{" "}
          <span className="font-serif font-normal italic text-primary">
            story
          </span>
          .
        </motion.h1>
        <motion.p
          {...entrance(0.2)}
          className="mt-6 max-w-xl text-balance text-base text-muted-foreground sm:text-lg"
        >
          Type a GitHub username. Years of pushes, pulls and 2 a.m. commits
          become a cinematic scroll — seven acts, one sitting.
        </motion.p>
        <motion.form
          {...entrance(0.3)}
          onSubmit={submit}
          className="mt-10 flex w-full max-w-md items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur"
        >
          <span
            aria-hidden
            className="select-none pl-3 font-mono text-sm text-primary/70"
          >
            git
          </span>
          <Input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="username"
            aria-label="GitHub username"
            autoComplete="off"
            spellCheck={false}
            className="h-11 flex-1 border-0 bg-transparent text-base shadow-none focus-visible:ring-0 focus-visible:border-0 dark:bg-transparent placeholder:text-zinc-600"
          />
          <Button
            type="submit"
            className="h-11 rounded-xl px-6 text-base font-semibold"
          >
            Wrap it
          </Button>
        </motion.form>
        <motion.div
          {...entrance(0.4)}
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
        >
          <span className="font-mono text-xs text-zinc-500">or try</span>
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => onRun(suggestion)}
              className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-xs text-zinc-400 transition hover:border-primary/40 hover:text-primary"
            >
              @{suggestion}
              {suggestion === ownerLogin ? " (you)" : ""}
            </button>
          ))}
        </motion.div>
      </main>
      <footer className="relative z-10 mt-auto px-5 pb-8 pt-4">
        <p className="text-center font-mono text-[11px] leading-relaxed text-zinc-500">
          runs on the public github rest api · nothing is stored · mit licensed
        </p>
      </footer>
    </div>
  );
}
