"use client";

import { useMemo } from "react";
import {
  buildCalendar,
  buildHours,
  buildWeekdays,
  busiestDay,
  personaFor,
  peakHour,
} from "@/lib/insights";
import { formatDayLong, formatNumber, hourLabel } from "@/lib/format";
import type { SlimEvent } from "@/lib/types";
import { Eyebrow, Reveal, Scene } from "../primitives";
import { Heatmap } from "../heatmap";
import { HourDial } from "../hour-dial";
import { WeekdayBars } from "../weekday-bars";

export function RhythmAct({ events }: { events: SlimEvent[] }) {
  const calendar = useMemo(() => buildCalendar(events), [events]);
  const hours = useMemo(() => buildHours(events), [events]);
  const weekdays = useMemo(() => buildWeekdays(events), [events]);
  const persona = useMemo(() => personaFor(hours), [hours]);
  const busiest = useMemo(() => busiestDay(calendar.cells), [calendar.cells]);
  const peak = peakHour(hours);
  const spanLabel = calendar.spanDays > 0 ? calendar.spanDays : 90;
  const hasCommits = calendar.totalCommits > 0;

  return (
    <Scene id="rhythm">
      <Reveal>
        <Eyebrow>act v · the rhythm</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id="rhythm-title"
          className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl"
        >
          The last {spanLabel} days, in{" "}
          <span className="font-serif font-normal italic text-primary">
            {hasCommits ? "commits" : "public activity"}
          </span>
          .
        </h2>
      </Reveal>
      {events.length === 0 ? (
        <Reveal delay={0.15}>
          <p className="mt-10 max-w-xl font-serif text-xl italic text-zinc-400">
            A quiet quarter. Even the best architects stare at blueprints before
            building.
          </p>
        </Reveal>
      ) : (
        <>
          <div className="mt-10 grid gap-4 lg:grid-cols-5">
            <div className="flex flex-col gap-4 lg:col-span-3">
              <Reveal delay={0.15}>
                <div className="rounded-3xl border border-white/[0.06] bg-white/[0.02] p-5 sm:p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                      commit heatmap
                    </h3>
                    <span className="font-mono text-[10px] text-zinc-600">
                      {formatNumber(calendar.totalCommits)} commits
                    </span>
                  </div>
                  {hasCommits ? (
                    <>
                      <div className="mt-4 overflow-x-auto">
                        <Heatmap cells={calendar.cells} />
                      </div>
                      {busiest && (
                        <p className="mt-4 font-mono text-xs text-zinc-400">
                          busiest day:{" "}
                          <span className="text-zinc-200">
                            {formatDayLong(busiest.date)}
                          </span>{" "}
                          — {busiest.count} commits
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
                      No public pushes in this window. The dial and the week
                      below still tell the story — they read every public
                      event: stars, issues, reviews and releases.
                    </p>
                  )}
                </div>
              </Reveal>
              {persona && (
                <Reveal delay={0.3} className="flex-1">
                  <div className="flex h-full flex-col justify-center rounded-3xl border border-primary/20 bg-primary/[0.04] p-6">
                    <Eyebrow>persona</Eyebrow>
                    <p className="mt-2 font-serif text-2xl italic text-primary sm:text-3xl">
                      {persona.title}
                    </p>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300">
                      {persona.blurb}
                    </p>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                      active window {persona.range} · peak {hourLabel(peak)}
                    </p>
                  </div>
                </Reveal>
              )}
            </div>
            <div className="flex flex-col gap-4 lg:col-span-2">
              <Reveal delay={0.22} className="flex-1">
                <div className="h-full rounded-3xl border border-white/[0.06] bg-white/[0.02] p-5 sm:p-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                    the hour dial
                  </h3>
                  <HourDial hours={hours} />
                </div>
              </Reveal>
              <Reveal delay={0.3} className="flex-1">
                <div className="h-full rounded-3xl border border-white/[0.06] bg-white/[0.02] p-5 sm:p-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                    the week
                  </h3>
                  <WeekdayBars values={weekdays} className="mt-4" />
                </div>
              </Reveal>
            </div>
          </div>
          <Reveal delay={0.4}>
            <p className="mt-5 font-mono text-[10px] text-zinc-600">
              activity windows shown in your timezone · public events only
            </p>
          </Reveal>
        </>
      )}
    </Scene>
  );
}
