"use client";

import { formatNumber } from "@/lib/format";
import type { WrappedData } from "@/lib/types";
import { CountUp, Eyebrow, Reveal, Scene } from "../primitives";

export function NumbersAct({ data }: { data: WrappedData }) {
  const tiles = [
    { label: "public repos", value: data.stats.ownRepos, compact: false },
    { label: "stars earned", value: data.stats.totalStars, compact: true },
    { label: "forks earned", value: data.stats.totalForks, compact: false },
    { label: "followers", value: data.user.followers, compact: true },
  ];

  return (
    <Scene id="numbers">
      <Reveal>
        <Eyebrow>act ii · by the numbers</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id="numbers-title"
          className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl"
        >
          The numbers don&rsquo;t{" "}
          <span className="font-serif font-normal italic text-primary">lie</span>
          .
        </h2>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {tiles.map((tile, index) => (
          <Reveal key={tile.label} delay={0.1 + index * 0.08} className="h-full">
            <div className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
              <CountUp
                value={tile.value}
                compact={tile.compact}
                className="block font-mono text-3xl font-semibold text-primary sm:text-4xl"
              />
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                {tile.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.4}>
        <p className="mt-6 font-mono text-xs text-zinc-600">
          across {formatNumber(data.stats.ownRepos)} public repositories — forks
          don&rsquo;t count, we checked
          {data.stats.sampled
            ? " · sampled from the 300 most recently pushed"
            : ""}
        </p>
      </Reveal>
    </Scene>
  );
}
