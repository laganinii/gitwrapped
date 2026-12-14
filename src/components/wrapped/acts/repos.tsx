"use client";

import { GitFork, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatCompact, timeAgo } from "@/lib/format";
import type { FlagshipRepo } from "@/lib/types";
import { Eyebrow, Reveal, Scene } from "../primitives";

export function ReposAct({ repos }: { repos: FlagshipRepo[] }) {
  const flagship = repos[0];
  const rest = repos.slice(1, 5);

  return (
    <Scene id="repos">
      <Reveal>
        <Eyebrow>act iv · the flagships</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id="repos-title"
          className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl"
        >
          Ships you&rsquo;re known{" "}
          <span className="font-serif font-normal italic text-primary">for</span>
          .
        </h2>
      </Reveal>
      {flagship ? (
        <>
          <Reveal delay={0.15} className="mt-10">
            <a
              href={flagship.url}
              target="_blank"
              rel="noreferrer"
              className="group block overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/[0.06] to-transparent p-6 transition-all hover:border-primary/40 hover:shadow-[0_0_60px_-20px_rgba(245,158,11,0.25)] sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex min-w-0 flex-wrap items-center gap-4">
                  <span className="font-mono text-sm text-primary/70">01</span>
                  <h3 className="truncate font-mono text-xl font-semibold transition-colors group-hover:text-primary sm:text-2xl">
                    {flagship.name}
                  </h3>
                  <Badge
                    variant="outline"
                    className="border-primary/30 bg-primary/10 text-primary"
                  >
                    flagship
                  </Badge>
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  pushed {timeAgo(flagship.pushedAt)}
                </span>
              </div>
              {flagship.description && (
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
                  {flagship.description}
                </p>
              )}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 text-primary" />
                  {formatCompact(flagship.stars)} stars
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GitFork className="h-3.5 w-3.5 text-zinc-500" />
                  {formatCompact(flagship.forks)} forks
                </span>
                {flagship.language && flagship.languageColor && (
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: flagship.languageColor }}
                    />
                    {flagship.language}
                  </span>
                )}
              </div>
            </a>
          </Reveal>
          {rest.length > 0 && (
            <div className="mt-4 divide-y divide-white/[0.05] overflow-hidden rounded-2xl border border-white/[0.06]">
              {rest.map((repo, index) => (
                <Reveal key={repo.name} delay={0.25 + index * 0.06}>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 bg-white/[0.015] px-5 py-4 transition-colors hover:bg-white/[0.04]"
                  >
                    <span className="font-mono text-xs text-zinc-600">
                      {String(index + 2).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-mono text-sm text-zinc-200">
                      {repo.name}
                    </span>
                    {repo.language && repo.languageColor && (
                      <span
                        aria-hidden
                        className="hidden h-2 w-2 shrink-0 rounded-full sm:block"
                        style={{ backgroundColor: repo.languageColor }}
                      />
                    )}
                    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-zinc-400">
                      <Star className="h-3 w-3 text-zinc-500" />
                      {formatCompact(repo.stars)}
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          )}
        </>
      ) : (
        <Reveal delay={0.15}>
          <p className="mt-8 max-w-xl font-serif text-xl italic text-zinc-400">
            No public ships yet. The harbor is quiet — for now.
          </p>
        </Reveal>
      )}
    </Scene>
  );
}
