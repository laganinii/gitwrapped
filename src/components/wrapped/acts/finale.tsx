"use client";

import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { ClipboardCopy, Download, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  buildCalendar,
  buildHours,
  commitsTotal,
  personaFor,
} from "@/lib/insights";
import { formatCompact, formatNumber } from "@/lib/format";
import type { WrappedData } from "@/lib/types";
import { Eyebrow, Reveal } from "../primitives";

const REPO_URL = "https://github.com/laganinii/gitwrapped";

export function FinaleAct({
  data,
  onRestart,
}: {
  data: WrappedData;
  onRestart: () => void;
}) {
  const ticketRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const calendar = useMemo(() => buildCalendar(data.events), [data.events]);
  const persona = useMemo(
    () => personaFor(buildHours(data.events)),
    [data.events]
  );
  const commits = commitsTotal(data.events);
  const topLanguage = data.languages[0]?.name ?? "—";
  const year = new Date().getFullYear();
  const spanLabel = calendar.spanDays > 0 ? calendar.spanDays : 90;

  const summary = [
    `@${data.user.login}, wrapped — season ${year}`,
    `${formatNumber(data.stats.totalStars)} stars earned across ${formatNumber(data.stats.ownRepos)} public repos · ${formatNumber(data.user.followers)} followers`,
    `${formatNumber(commits)} commits in the last ${spanLabel} days`,
    `top language: ${topLanguage} · persona: ${persona?.title ?? "uncharted"}`,
    `wrapped with gitwrapped ${REPO_URL}`,
  ].join("\n");

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      toast.success("Summary copied — paste it anywhere");
    } catch {
      toast.error("Clipboard unavailable in this browser");
    }
  };

  const downloadPng = async () => {
    const node = ticketRef.current;
    if (!node) return;
    setDownloading(true);
    try {
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(node, {
        pixelRatio: 2,
        backgroundColor: "#0a0a0c",
        cacheBust: true,
      });
      const link = document.createElement("a");
      link.download = `gitwrapped-${data.user.login}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Ticket downloaded");
    } catch {
      toast.error("Export failed — try a manual screenshot");
    } finally {
      setDownloading(false);
    }
  };

  const ticketCells = [
    { label: "repos", value: formatNumber(data.stats.ownRepos), small: false },
    {
      label: "stars",
      value: formatCompact(data.stats.totalStars),
      small: false,
    },
    {
      label: "followers",
      value: formatCompact(data.user.followers),
      small: false,
    },
    {
      label: `commits / ${spanLabel}d`,
      value: formatCompact(commits),
      small: false,
    },
    { label: "top lang", value: topLanguage, small: false },
    {
      label: "persona",
      value: (persona?.title ?? "Uncharted").replace(/^The /, ""),
      small: true,
    },
  ];

  return (
    <section
      id="finale"
      aria-labelledby="finale-title"
      className="relative flex min-h-dvh snap-start flex-col px-5 pt-32 sm:px-10 lg:px-20"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center py-10">
        <Reveal>
          <Eyebrow className="text-center">
            the finale · season {year}
          </Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            id="finale-title"
            className="mt-4 text-center font-display text-4xl font-bold tracking-tight sm:text-6xl"
          >
            {data.user.login},{" "}
            <span className="font-serif font-normal italic text-primary">
              wrapped
            </span>
            .
          </h2>
        </Reveal>
        <Reveal delay={0.18} className="mt-10 w-full">
          <div
            ref={ticketRef}
            className="relative mx-auto w-full max-w-2xl rounded-[1.75rem] bg-gradient-to-br from-primary/50 via-white/10 to-transparent p-px"
          >
            <div className="relative rounded-[calc(1.75rem-1px)] bg-[#0c0c0f] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={data.user.avatar}
                    alt={`${data.user.login} avatar`}
                    crossOrigin="anonymous"
                    loading="lazy"
                    className="h-11 w-11 rounded-full object-cover ring-1 ring-primary/50"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-mono text-sm text-primary">
                      @{data.user.login}
                    </p>
                    <p className="truncate text-xs text-zinc-500">
                      {data.user.name}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-display text-sm font-extrabold tracking-tight">
                    git<span className="text-primary">wrapped</span>
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                    season {year}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.06]">
                {ticketCells.map((cell) => (
                  <div
                    key={cell.label}
                    className="bg-[#0c0c0f] p-3 text-center sm:p-4"
                  >
                    <p
                      className={`truncate font-mono font-semibold tabular-nums text-zinc-100 ${
                        cell.small
                          ? "text-sm sm:text-base"
                          : "text-base sm:text-xl"
                      }`}
                    >
                      {cell.value}
                    </p>
                    <p className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                      {cell.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="relative my-6 border-t border-dashed border-white/15">
                <span
                  aria-hidden
                  className="absolute -left-[1.9rem] -top-[7px] h-3.5 w-3.5 rounded-full bg-background sm:-left-[2.15rem]"
                />
                <span
                  aria-hidden
                  className="absolute -right-[1.9rem] -top-[7px] h-3.5 w-3.5 rounded-full bg-background sm:-right-[2.15rem]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                <span>no auth · no tracking</span>
                <span>
                  public api · generated{" "}
                  {new Date(data.generatedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.28} className="mt-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              onClick={downloadPng}
              disabled={downloading}
              className="rounded-full px-6"
            >
              <Download className="mr-2 h-4 w-4" />
              {downloading ? "Rendering…" : "Download ticket"}
            </Button>
            <Button
              onClick={copySummary}
              variant="outline"
              className="rounded-full px-6"
            >
              <ClipboardCopy className="mr-2 h-4 w-4" />
              Copy summary
            </Button>
            <Button
              onClick={onRestart}
              variant="ghost"
              className="rounded-full px-6"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Wrap someone else
            </Button>
          </div>
        </Reveal>
      </div>
      <footer className="relative z-10 mt-auto border-t border-white/[0.06] px-5 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center font-mono text-[11px] text-zinc-600 sm:flex-row sm:text-left">
          <span>gitwrapped · mit · open source</span>
          <span>powered by the public github rest api</span>
          <span>crafted by z.ai code in one session</span>
        </div>
      </footer>
    </section>
  );
}
