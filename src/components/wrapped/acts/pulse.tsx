"use client";

import type { LucideIcon } from "lucide-react";
import {
  CircleDot,
  GitBranch,
  GitCommit,
  GitPullRequest,
  MessageSquare,
  Star,
} from "lucide-react";
import { commitsTotal } from "@/lib/insights";
import type { WrappedData } from "@/lib/types";
import { CountUp, Eyebrow, Reveal, Scene } from "../primitives";

interface PulseTile {
  key: string;
  label: string;
  value: number;
  compact: boolean;
  icon: LucideIcon;
}

export function PulseAct({ data }: { data: WrappedData }) {
  const tiles: PulseTile[] = [
    {
      key: "commits",
      label: "commits pushed",
      value: commitsTotal(data.events),
      compact: true,
      icon: GitCommit,
    },
    {
      key: "prs",
      label: "pull requests opened",
      value: data.eventCounts.prs,
      compact: false,
      icon: GitPullRequest,
    },
    {
      key: "issues",
      label: "issues opened",
      value: data.eventCounts.issues,
      compact: false,
      icon: CircleDot,
    },
    {
      key: "reviews",
      label: "reviews given",
      value: data.eventCounts.reviews,
      compact: false,
      icon: MessageSquare,
    },
    {
      key: "stars",
      label: "stars given",
      value: data.eventCounts.starsGiven,
      compact: false,
      icon: Star,
    },
    {
      key: "repos",
      label: "repos touched",
      value: data.activeRepos,
      compact: false,
      icon: GitBranch,
    },
  ];

  return (
    <Scene id="pulse">
      <Reveal>
        <Eyebrow>act vi · the pulse</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id="pulse-title"
          className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl"
        >
          Your{" "}
          <span className="font-serif font-normal italic text-primary">
            pulse
          </span>
          .
        </h2>
      </Reveal>
      <Reveal delay={0.14}>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          What the recent stretch of public activity actually looked like —
          pushes, pulls, reviews and the occasional star you handed out.
        </p>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {tiles.map((tile, index) => (
          <Reveal key={tile.key} delay={0.12 + index * 0.06} className="h-full">
            <div className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <tile.icon className="h-5 w-5" />
              </div>
              <CountUp
                value={tile.value}
                compact={tile.compact}
                className="mt-4 block font-mono text-3xl font-semibold text-zinc-100"
              />
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                {tile.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Scene>
  );
}
