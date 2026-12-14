"use client";

import { motion } from "framer-motion";
import { formatNumber } from "@/lib/format";
import type { LanguageSlice } from "@/lib/types";
import { EASE, Eyebrow, Reveal, Scene } from "../primitives";

export function LanguagesAct({
  languages,
}: {
  languages: LanguageSlice[];
}) {
  const top = languages[0];

  return (
    <Scene id="languages">
      <Reveal>
        <Eyebrow>act iii · the languages</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id="languages-title"
          className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl"
        >
          {top ? (
            <>
              You speak{" "}
              <span
                className="font-serif font-normal italic"
                style={{ color: top.color }}
              >
                {top.name}
              </span>
              .
            </>
          ) : (
            "A story told in silence."
          )}
        </h2>
      </Reveal>
      {top ? (
        <div className="mt-10 max-w-3xl space-y-4">
          {languages.map((language, index) => (
            <Reveal key={language.name} delay={0.1 + index * 0.07}>
              <div className="flex items-center gap-3 sm:gap-4">
                <span
                  aria-hidden
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: language.color }}
                />
                <span className="w-24 shrink-0 truncate text-sm font-medium sm:w-36">
                  {language.name}
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: language.color }}
                    initial={{ width: 0 }}
                    whileInView={{
                      width: `${Math.max(language.pct, 2)}%`,
                    }}
                    viewport={{ once: true, margin: "-15%" }}
                    transition={{
                      duration: 1.1,
                      delay: 0.15 + index * 0.07,
                      ease: EASE,
                    }}
                  />
                </div>
                <span className="hidden w-24 shrink-0 text-right font-mono text-xs text-zinc-500 sm:inline-block">
                  {formatNumber(language.count)} repo
                  {language.count === 1 ? "" : "s"}
                </span>
                <span className="w-10 shrink-0 text-right font-mono text-sm tabular-nums text-zinc-300 sm:w-12">
                  {language.pct}%
                </span>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.5}>
            <p className="pt-2 font-mono text-xs text-zinc-600">
              primary language across public repositories
            </p>
          </Reveal>
        </div>
      ) : (
        <Reveal delay={0.15}>
          <p className="mt-8 max-w-xl font-serif text-xl italic text-zinc-400">
            No public repositories — the workshop door is closed, but we hear
            the machines.
          </p>
        </Reveal>
      )}
    </Scene>
  );
}
