"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE } from "./primitives";

const DAYS = ["S", "M", "T", "W", "T", "F", "S"];
const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function WeekdayBars({
  values,
  className,
}: {
  values: number[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const max = Math.max(...values, 1);
  let peakDay = 0;
  values.forEach((value, index) => {
    if (value > values[peakDay]) peakDay = index;
  });
  const total = values.reduce((a, b) => a + b, 0);

  return (
    <div
      className={className}
      role="img"
      aria-label={
        total > 0
          ? `Activity by weekday, busiest on ${DAY_NAMES[peakDay]}`
          : "No weekday activity"
      }
    >
      <div className="flex h-28 items-end gap-2 sm:gap-3">
        {values.map((value, index) => {
          const pct = max > 0 ? value / max : 0;
          const isPeak = index === peakDay && value > 0;
          return (
            <div
              key={index}
              className="flex h-full flex-1 flex-col justify-end"
            >
              <motion.div
                className={cn(
                  "w-full origin-bottom rounded-t-md",
                  isPeak
                    ? "bg-gradient-to-t from-amber-600 to-amber-400"
                    : "bg-zinc-700/40"
                )}
                style={{ height: `${Math.max(pct * 100, value > 0 ? 6 : 3)}%` }}
                initial={reduce ? undefined : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.9, delay: index * 0.05, ease: EASE }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex gap-2 sm:gap-3">
        {DAYS.map((label, index) => (
          <span
            key={index}
            className={cn(
              "flex-1 text-center font-mono text-[11px]",
              index === peakDay && values[index] > 0
                ? "text-primary"
                : "text-zinc-500"
            )}
          >
            {label}
          </span>
        ))}
      </div>
      {total > 0 && (
        <p className="mt-3 font-mono text-[11px] text-zinc-400">
          heaviest: <span className="text-zinc-200">{DAY_NAMES[peakDay]}</span>
        </p>
      )}
    </div>
  );
}
