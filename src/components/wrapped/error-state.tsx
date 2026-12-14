"use client";

import type { LucideIcon } from "lucide-react";
import { AlertTriangle, CloudOff, Ghost, Hourglass } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { WrappedErrorCode } from "@/lib/types";
import { Eyebrow, GlowBackdrop } from "./primitives";

const VARIANTS: Record<
  WrappedErrorCode,
  { icon: LucideIcon; title: string; body: string }
> = {
  not_found: {
    icon: Ghost,
    title: "This developer does not exist.",
    body: "Either the username is wrong, or they value their privacy more than their stats.",
  },
  rate_limited: {
    icon: Hourglass,
    title: "GitHub is catching its breath.",
    body: "The public API rate limit for this IP is exhausted. It resets within the hour — or self-host with a GH_TOKEN for 5,000 requests an hour.",
  },
  invalid: {
    icon: AlertTriangle,
    title: "That doesn't look like a username.",
    body: "GitHub usernames use letters, digits and single hyphens. Thirty-nine characters, max.",
  },
  upstream: {
    icon: CloudOff,
    title: "The upstream went dark.",
    body: "Something failed between here and api.github.com. It is usually temporary.",
  },
};

export function ErrorState({
  code,
  username,
  onRetry,
  onBack,
}: {
  code: WrappedErrorCode;
  username: string;
  onRetry: () => void;
  onBack: () => void;
}) {
  const variant = VARIANTS[code] ?? VARIANTS.upstream;
  const Icon = variant.icon;

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5">
      <GlowBackdrop />
      <div className="w-full max-w-md rounded-3xl border border-white/[0.06] bg-card/60 p-8 text-center backdrop-blur">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <Eyebrow className="mt-5">error {code.replace("_", " ")}</Eyebrow>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight">
          {variant.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {variant.body}
        </p>
        <p className="mt-4 font-mono text-[11px] text-zinc-600">
          tried: @{username}
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button onClick={onRetry} className="rounded-full px-6">
            Try again
          </Button>
          <Button
            onClick={onBack}
            variant="outline"
            className="rounded-full px-6"
          >
            Start over
          </Button>
        </div>
      </div>
    </div>
  );
}
