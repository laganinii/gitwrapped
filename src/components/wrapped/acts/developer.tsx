"use client";

import { CalendarDays, Link2, MapPin, Users } from "lucide-react";
import { formatMonthYear, formatNumber, yearsSince } from "@/lib/format";
import type { WrappedUser } from "@/lib/types";
import { Eyebrow, Reveal, Scene } from "../primitives";

function normalizeBlog(blog: string): string {
  return /^https?:\/\//i.test(blog) ? blog : `https://${blog}`;
}

function prettyBlog(blog: string): string {
  return blog.replace(/^https?:\/\//i, "").replace(/\/$/, "");
}

export function DeveloperAct({ user }: { user: WrappedUser }) {
  const joined = user.joinedAt ? new Date(user.joinedAt) : null;
  const years = joined ? yearsSince(joined) : 0;

  return (
    <Scene id="developer">
      <Reveal>
        <Eyebrow>act i · the developer</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id="developer-title"
          className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl"
        >
          Every story starts{" "}
          <span className="font-serif font-normal italic text-primary">
            somewhere
          </span>
          .
        </h2>
      </Reveal>
      <Reveal delay={0.16} className="mt-10">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-transparent p-6 sm:max-w-4xl sm:p-10">
          <div
            aria-hidden
            className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
          />
          <div className="relative flex flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:text-left">
            <div className="relative shrink-0">
              <div
                aria-hidden
                className="absolute inset-0 -z-10 rounded-full bg-primary/20 blur-2xl"
              />
              <img
                src={user.avatar}
                alt={`${user.login} avatar`}
                width={144}
                height={144}
                loading="lazy"
                className="h-28 w-28 rounded-full object-cover ring-2 ring-primary/50 sm:h-36 sm:w-36"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-3xl font-bold sm:text-4xl">
                {user.name}
              </h3>
              <a
                href={user.url}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block font-mono text-primary hover:underline"
              >
                @{user.login}
              </a>
              {user.bio && (
                <p className="mt-4 font-serif text-xl italic text-zinc-300">
                  &ldquo;{user.bio}&rdquo;
                </p>
              )}
              <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-xs text-zinc-400 sm:justify-start">
                {joined && (
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-primary/70" />
                    joined {formatMonthYear(joined)} · {formatNumber(years)}{" "}
                    year{years === 1 ? "" : "s"} on github
                  </span>
                )}
                {user.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-primary/70" />
                    {user.location}
                  </span>
                )}
                {user.blog && (
                  <a
                    href={normalizeBlog(user.blog)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-primary"
                  >
                    <Link2 className="h-3.5 w-3.5 text-primary/70" />
                    {prettyBlog(user.blog)}
                  </a>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-primary/70" />
                  {formatNumber(user.followers)} followers ·{" "}
                  {formatNumber(user.following)} following
                </span>
              </div>
              {!user.bio && !user.location && !user.blog && (
                <p className="mt-4 font-serif text-lg italic text-zinc-500">
                  No bio. The work speaks for itself.
                </p>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </Scene>
  );
}
