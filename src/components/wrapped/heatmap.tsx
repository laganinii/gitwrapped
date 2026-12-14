"use client";

import type { DayCell } from "@/lib/insights";

const LEVELS = ["#17171b", "#78350f", "#b45309", "#d97706", "#f59e0b"];

function levelFor(count: number): number {
  if (count <= 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

const WEEKDAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function Heatmap({ cells }: { cells: DayCell[] }) {
  if (cells.length === 0) return null;

  const lead = cells[0].date.getDay();
  const padded: (DayCell | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...cells,
  ];
  const weeks: (DayCell | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  return (
    <div role="img" aria-label="Commit activity over the last 90 days">
      <div className="flex gap-[6px]">
        <div
          aria-hidden
          className="flex flex-col gap-[3px] pt-3.5 pr-1 sm:pt-4"
        >
          {WEEKDAY_LABELS.map((label, index) => (
            <span
              key={index}
              className="h-3 text-[9px] leading-3 text-zinc-600 sm:h-3.5 sm:leading-3.5"
            >
              {label}
            </span>
          ))}
        </div>
        <div className="flex-1 overflow-x-auto pb-1">
          <div className="flex gap-[3px]">
            {weeks.map((week, weekIndex) => {
              const firstDay = week.find((day) => day);
              // One label per month, on the first week that owns that month.
              const month = firstDay ? firstDay.date.getMonth() : -1;
              const hasEarlyDay = week.some(
                (day) => day && day.date.getDate() <= 7
              );
              const previousMonth =
                weekIndex > 0 && weeks[weekIndex - 1].find((day) => day)
                  ? (weeks[weekIndex - 1].find((day) => day) as DayCell).date.getMonth()
                  : -1;
              const label =
                hasEarlyDay && month !== previousMonth && month >= 0
                  ? MONTHS[month]
                  : "";
              return (
                <div key={weekIndex} className="flex flex-col gap-[3px]">
                  <span className="h-3 font-mono text-[9px] leading-3 text-zinc-600 sm:h-3.5 sm:leading-3.5">
                    {label}
                  </span>
                  {Array.from({ length: 7 }, (_, dayIndex) => {
                    const day = week[dayIndex];
                    if (!day) {
                      return (
                        <span
                          key={dayIndex}
                          aria-hidden
                          className="h-3 w-3 rounded-[3px] bg-transparent sm:h-3.5 sm:w-3.5"
                        />
                      );
                    }
                    return (
                      <span
                        key={dayIndex}
                        title={`${day.count} commit${
                          day.count === 1 ? "" : "s"
                        } · ${day.date.toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}`}
                        className="h-3 w-3 rounded-[3px] transition-transform hover:scale-125 sm:h-3.5 sm:w-3.5"
                        style={{
                          backgroundColor: LEVELS[levelFor(day.count)],
                        }}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[9px] text-zinc-600">
        <span className="mr-1">less</span>
        {LEVELS.map((color) => (
          <span
            key={color}
            className="h-2.5 w-2.5 rounded-[2px]"
            style={{ backgroundColor: color }}
          />
        ))}
        <span className="ml-1">more</span>
      </div>
    </div>
  );
}
