"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { WrappedData, WrappedErrorCode } from "@/lib/types";

export type WrappedPhase =
  | { kind: "landing" }
  | { kind: "loading"; username: string }
  | { kind: "story"; data: WrappedData }
  | { kind: "error"; username: string; code: WrappedErrorCode };

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function fetchWrapped(username: string): Promise<WrappedData> {
  const response = await fetch(
    `/api/wrapped?username=${encodeURIComponent(username)}`
  );
  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  if (!response.ok) {
    const code = (body as { error?: string } | null)?.error;
    if (
      code === "not_found" ||
      code === "rate_limited" ||
      code === "invalid" ||
      code === "upstream"
    ) {
      throw new Error(code);
    }
    throw new Error("upstream");
  }
  return body as WrappedData;
}

export function useWrapped() {
  const [phase, setPhase] = useState<WrappedPhase>({ kind: "landing" });
  const startedRef = useRef(false);

  const run = useCallback(async (raw: string) => {
    const username = raw.trim().replace(/^@/, "");
    if (!username) return;
    setPhase({ kind: "loading", username });
    try {
      // Hold the curtain for at least a beat so the loading act can breathe.
      const [data] = await Promise.all([fetchWrapped(username), sleep(1700)]);
      setPhase({ kind: "story", data });
    } catch (error) {
      const code = error instanceof Error ? error.message : "upstream";
      setPhase({
        kind: "error",
        username,
        code: (["not_found", "rate_limited", "invalid", "upstream"] as const).includes(
          code as WrappedErrorCode
        )
          ? (code as WrappedErrorCode)
          : "upstream",
      });
    }
  }, []);

  const restart = useCallback(() => {
    setPhase({ kind: "landing" });
  }, []);

  // Deep links: /?u=<login> auto-runs the experience.
  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    const candidate = new URLSearchParams(window.location.search).get("u");
    if (candidate && candidate.trim()) {
      // Defer so we never call setState synchronously inside the effect.
      const id = window.setTimeout(() => void run(candidate), 0);
      return () => window.clearTimeout(id);
    }
  }, [run]);

  return { phase, run, restart };
}
