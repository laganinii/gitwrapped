"use client";

import { useWrapped } from "@/hooks/use-wrapped";
import { ErrorState } from "@/components/wrapped/error-state";
import { Landing } from "@/components/wrapped/landing";
import { Loading } from "@/components/wrapped/loading";
import { Story } from "@/components/wrapped/story";

const OWNER_LOGIN = "laganinii";

export default function Page() {
  const { phase, run, restart } = useWrapped();

  return (
    <div className="relative min-h-dvh">
      <div
        aria-hidden
        className="grain pointer-events-none fixed inset-0 z-50 opacity-[0.05]"
      />
      {phase.kind === "landing" && (
        <Landing onRun={run} ownerLogin={OWNER_LOGIN} />
      )}
      {phase.kind === "loading" && <Loading username={phase.username} />}
      {phase.kind === "story" && (
        <Story data={phase.data} onRestart={restart} />
      )}
      {phase.kind === "error" && (
        <ErrorState
          code={phase.code}
          username={phase.username}
          onRetry={() => run(phase.username)}
          onBack={restart}
        />
      )}
    </div>
  );
}
