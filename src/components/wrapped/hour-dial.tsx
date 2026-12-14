"use client";

import { motion, useReducedMotion } from "framer-motion";
import { hourLabel } from "@/lib/format";

const SIZE = 300;
const CENTER = SIZE / 2;
const R_MIN = 56;
const R_MAX = 118;

export function HourDial({ hours }: { hours: number[] }) {
  const reduce = useReducedMotion();
  const max = Math.max(...hours, 1);
  let peak = 0;
  hours.forEach((value, index) => {
    if (value > hours[peak]) peak = index;
  });

  const spokes = hours.map((value, hour) => {
    const angle = (hour / 24) * Math.PI * 2 - Math.PI / 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const span = value / max;
    const inner = R_MIN;
    const outer = R_MIN + Math.max(span * (R_MAX - R_MIN), value > 0 ? 6 : 0);
    return {
      hour,
      value,
      span,
      isPeak: hour === peak && value > 0,
      x1: CENTER + cos * inner,
      y1: CENTER + sin * inner,
      x2: CENTER + cos * outer,
      y2: CENTER + sin * outer,
      opacity: value === 0 ? 0.14 : 0.3 + 0.7 * span,
    };
  });

  const labelPos = (hour: number, radius: number) => {
    const angle = (hour / 24) * Math.PI * 2 - Math.PI / 2;
    return { x: CENTER + Math.cos(angle) * radius, y: CENTER + Math.sin(angle) * radius };
  };

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="img"
      aria-label={`Activity by hour of day, peaking at ${hourLabel(peak)}`}
      className="mx-auto mt-4 block w-full max-w-[300px]"
    >
      <circle
        cx={CENTER}
        cy={CENTER}
        r={R_MIN - 8}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
      />
      <circle
        cx={CENTER}
        cy={CENTER}
        r={R_MAX + 4}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeDasharray="2 6"
      />
      {spokes.map((spoke) => (
        <motion.line
          key={spoke.hour}
          x1={spoke.x1}
          y1={spoke.y1}
          x2={spoke.x2}
          y2={spoke.y2}
          stroke={spoke.isPeak ? "#fbbf24" : "#f59e0b"}
          strokeWidth={spoke.isPeak ? 10 : 6}
          strokeLinecap="round"
          initial={reduce ? { opacity: spoke.opacity } : { opacity: 0 }}
          whileInView={{ opacity: spoke.opacity }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{
            duration: 0.6,
            delay: reduce ? 0 : spoke.hour * 0.02,
          }}
        />
      ))}
      {[0, 6, 12, 18].map((hour) => {
        const pos = labelPos(hour, R_MAX + 22);
        return (
          <text
            key={hour}
            x={pos.x}
            y={pos.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="11"
            fill="#71717a"
            style={{
              fontFamily: "var(--font-jbmono), ui-monospace, monospace",
              letterSpacing: 1,
            }}
          >
            {hour.toString().padStart(2, "0")}
          </text>
        );
      })}
      <text
        x={CENTER}
        y={CENTER - 14}
        textAnchor="middle"
        fontSize="10"
        fill="#71717a"
        style={{
          fontFamily: "var(--font-jbmono), ui-monospace, monospace",
          letterSpacing: 3,
        }}
      >
        PEAK
      </text>
      <text
        x={CENTER}
        y={CENTER + 16}
        textAnchor="middle"
        fontSize="22"
        fill="#fafafa"
        style={{ fontFamily: "var(--font-jbmono), ui-monospace, monospace" }}
      >
        {hourLabel(peak)}
      </text>
    </svg>
  );
}
