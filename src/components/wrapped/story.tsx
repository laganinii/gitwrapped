"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { WrappedData } from "@/lib/types";
import { DeveloperAct } from "./acts/developer";
import { FinaleAct } from "./acts/finale";
import { LanguagesAct } from "./acts/languages";
import { NumbersAct } from "./acts/numbers";
import { PulseAct } from "./acts/pulse";
import { ReposAct } from "./acts/repos";
import { RhythmAct } from "./acts/rhythm";

const ACTS = [
  { id: "developer", label: "Act I · The Developer" },
  { id: "numbers", label: "Act II · By The Numbers" },
  { id: "languages", label: "Act III · The Languages" },
  { id: "repos", label: "Act IV · The Flagships" },
  { id: "rhythm", label: "Act V · The Rhythm" },
  { id: "pulse", label: "Act VI · The Pulse" },
  { id: "finale", label: "The Finale" },
] as const;

export function Story({
  data,
  onRestart,
}: {
  data: WrappedData;
  onRestart: () => void;
}) {
  const mainRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;
    const sections = ACTS.map((act) => root.querySelector(`#${act.id}`)).filter(
      (el): el is Element => Boolean(el)
    );
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = sections.findIndex((s) => s === entry.target);
            if (index >= 0) setActive(index);
          }
        }
      },
      { root, threshold: 0.5 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const jump = (id: string) => {
    mainRef.current
      ?.querySelector(`#${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-4">
            <span className="font-display text-sm font-extrabold tracking-tight">
              git<span className="text-primary">wrapped</span>
            </span>
            <span className="hidden truncate font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500 sm:block">
              {ACTS[active].label}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <img
              src={data.user.avatar}
              alt=""
              loading="lazy"
              className="h-6 w-6 rounded-full ring-1 ring-primary/40"
            />
            <span className="hidden font-mono text-xs text-zinc-400 sm:block">
              @{data.user.login}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={onRestart}
              aria-label="Start over"
              className="h-8 w-8 rounded-full"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <nav
        aria-label="Acts"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex lg:right-6"
      >
        {ACTS.map((act, index) => (
          <button
            key={act.id}
            type="button"
            onClick={() => jump(act.id)}
            title={act.label}
            aria-label={act.label}
            aria-current={index === active}
            className="flex h-4 w-4 items-center justify-center"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                index === active
                  ? "scale-150 bg-primary"
                  : "bg-zinc-600 hover:bg-zinc-400"
              }`}
            />
          </button>
        ))}
      </nav>

      <main
        ref={mainRef}
        className="cine-scroll h-dvh snap-y snap-proximity overflow-y-auto md:snap-mandatory"
      >
        <DeveloperAct user={data.user} />
        <NumbersAct data={data} />
        <LanguagesAct languages={data.languages} />
        <ReposAct repos={data.topRepos} />
        <RhythmAct events={data.events} />
        <PulseAct data={data} />
        <FinaleAct data={data} onRestart={onRestart} />
      </main>
    </div>
  );
}
