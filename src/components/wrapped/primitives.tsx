"use client";

import { animate, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { formatCompact, formatNumber } from "@/lib/format";

export const EASE: [number, number, number, number] = [0.21, 0.6, 0.35, 1];

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Scene({
  id,
  className,
  innerClassName,
  children,
}: {
  id: string;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "relative flex min-h-dvh snap-start flex-col justify-center px-5 pb-24 pt-36 sm:px-10 lg:px-20",
        className
      )}
    >
      <div className={cn("mx-auto w-full max-w-6xl", innerClassName)}>
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] uppercase tracking-[0.35em] text-primary/90",
        className
      )}
    >
      {children}
    </p>
  );
}

export function CountUp({
  value,
  compact = false,
  className,
  duration = 1.8,
  delay = 0,
}: {
  value: number;
  compact?: boolean;
  className?: string;
  duration?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const render = (v: number) => {
      node.textContent = compact ? formatCompact(v) : formatNumber(v);
    };
    if (reduce || value <= 0) {
      render(value);
      return;
    }
    const controls = animate(0, value, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => render(Math.round(v)),
    });
    return () => controls.stop();
  }, [value, compact, duration, delay, reduce]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {compact ? formatCompact(0) : formatNumber(0)}
    </span>
  );
}

export function GlowBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div className="animate-gw-breathe absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-[120px]" />
      <div className="absolute -bottom-52 -right-40 h-[420px] w-[560px] rounded-full bg-orange-700/[0.08] blur-[130px]" />
    </div>
  );
}
