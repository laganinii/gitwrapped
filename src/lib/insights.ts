import type { SlimEvent } from "@/lib/types";
import { pad2 } from "@/lib/format";

export interface DayCell {
  date: Date;
  key: string;
  count: number;
}

export interface Calendar {
  cells: DayCell[];
  totalCommits: number;
  /** number of days covered by the events we actually saw (max 90) */
  spanDays: number;
}

function localKey(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

/**
 * Builds a trailing 90-day calendar (viewer timezone) of commit counts.
 * Only push events contribute; other activity lives in the Pulse act.
 */
export function buildCalendar(events: SlimEvent[]): Calendar {
  const counts = new Map<string, number>();
  let oldest: Date | null = null;

  for (const event of events) {
    const date = new Date(event.t);
    if (Number.isNaN(date.getTime())) continue;
    // The span covers every public event we saw, not only pushes.
    if (!oldest || date < oldest) oldest = date;
    if (event.k !== "push") continue;
    const key = localKey(date);
    counts.set(key, (counts.get(key) ?? 0) + (event.c ?? 1));
  }

  const today = new Date();
  today.setHours(12, 0, 0, 0);

  const cells: DayCell[] = [];
  let totalCommits = 0;
  for (let i = 89; i >= 0; i -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const key = localKey(date);
    const count = counts.get(key) ?? 0;
    totalCommits += count;
    cells.push({ date, key, count });
  }

  let spanDays = 90;
  if (!oldest || counts.size === 0) {
    spanDays = 0;
  } else {
    const covered = Math.ceil(
      (today.getTime() - new Date(oldest.setHours(12, 0, 0, 0)).getTime()) /
        86_400_000
    );
    spanDays = Math.min(90, Math.max(1, covered));
  }

  return { cells, totalCommits, spanDays };
}

export function buildHours(events: SlimEvent[]): number[] {
  const hours = new Array<number>(24).fill(0);
  for (const event of events) {
    const date = new Date(event.t);
    if (Number.isNaN(date.getTime())) continue;
    hours[date.getHours()] += 1;
  }
  return hours;
}

export function buildWeekdays(events: SlimEvent[]): number[] {
  const weekdays = new Array<number>(7).fill(0);
  for (const event of events) {
    const date = new Date(event.t);
    if (Number.isNaN(date.getTime())) continue;
    weekdays[date.getDay()] += 1;
  }
  return weekdays;
}

export function commitsTotal(events: SlimEvent[]): number {
  return events.reduce((sum, event) => {
    return event.k === "push" ? sum + (event.c ?? 1) : sum;
  }, 0);
}

export function peakHour(hours: number[]): number {
  let peak = 0;
  for (let i = 1; i < hours.length; i += 1) {
    if (hours[i] > hours[peak]) peak = i;
  }
  return peak;
}

export function busiestDay(cells: DayCell[]): DayCell | null {
  let best: DayCell | null = null;
  for (const cell of cells) {
    if (cell.count > 0 && (!best || cell.count > best.count)) best = cell;
  }
  return best;
}

export type PersonaId = "night" | "morning" | "afternoon" | "evening";

export interface Persona {
  id: PersonaId;
  title: string;
  blurb: string;
  range: string;
}

const PERSONAS: Record<PersonaId, Persona> = {
  night: {
    id: "night",
    title: "The Night Architect",
    blurb:
      "The world goes quiet and your best work begins. Most of your activity lands between 10 p.m. and 4 a.m.",
    range: "22:00 - 04:00",
  },
  morning: {
    id: "morning",
    title: "The Dawn Committer",
    blurb:
      "You ship before most people hit snooze. Peak activity sits between 5 a.m. and 11 a.m.",
    range: "05:00 - 11:00",
  },
  afternoon: {
    id: "afternoon",
    title: "The Daytime Craftsperson",
    blurb:
      "Steady cadence, clean diffs. You treat the afternoon like a forge and the compiler like an anvil.",
    range: "12:00 - 17:00",
  },
  evening: {
    id: "evening",
    title: "The Twilight Builder",
    blurb:
      "The day job ends and the real repo begins. Your momentum peaks between 6 p.m. and 9 p.m.",
    range: "18:00 - 21:00",
  },
};

const NIGHT_HOURS = new Set([22, 23, 0, 1, 2, 3, 4]);
const MORNING_HOURS = new Set([5, 6, 7, 8, 9, 10, 11]);
const AFTERNOON_HOURS = new Set([12, 13, 14, 15, 16, 17]);
const EVENING_HOURS = new Set([18, 19, 20, 21]);

export function personaFor(hours: number[]): Persona | null {
  const totals: Record<PersonaId, number> = {
    night: 0,
    morning: 0,
    afternoon: 0,
    evening: 0,
  };
  hours.forEach((value, hour) => {
    if (NIGHT_HOURS.has(hour)) totals.night += value;
    else if (MORNING_HOURS.has(hour)) totals.morning += value;
    else if (AFTERNOON_HOURS.has(hour)) totals.afternoon += value;
    else if (EVENING_HOURS.has(hour)) totals.evening += value;
  });
  const entries = Object.entries(totals) as [PersonaId, number][];
  const [bestId, bestValue] = entries.reduce((a, b) => (b[1] > a[1] ? b : a));
  if (bestValue === 0) return null;
  return PERSONAS[bestId];
}
