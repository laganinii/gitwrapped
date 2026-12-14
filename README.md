<p align="center"><img src="docs/banner.svg" alt="gitwrapped — your code has a story" width="100%"></p>

<div align="center">

[![CI](https://github.com/laganinii/gitwrapped/actions/workflows/ci.yml/badge.svg)](https://github.com/laganinii/gitwrapped/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-F59E0B)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js%2016-black?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Stars](https://img.shields.io/github/stars/laganinii/gitwrapped)](https://github.com/laganinii/gitwrapped/stargazers)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](https://github.com/laganinii/gitwrapped/pulls)

**Your code has a story.**

Spotify Wrapped for GitHub: a self-hostable, scroll-driven, cinematic year-in-review of any public GitHub profile. No OAuth, no database, no tracking — it runs entirely on the public GitHub REST API. Type a username, press enter, scroll.

</div>

---

## Why another wrapped tool?

The category is crowded. Nearly everything in it is either an auth-walled SaaS that wants your token before it shows you anything, or a stat-card generator that renders the same three rectangles for everyone. gitwrapped is the open, self-hostable, design-first take: one route, one public API, zero config. There are no accounts and no data retention — every story is fetched live from public data, held in memory for ten minutes, and then it is gone.

## The experience

Seven scroll-snapped acts. Each one lands, plays, and hands you to the next.

| Act | What you see |
| --- | --- |
| **Act I — The Developer** | Identity, join date, bio, and avatar: the person behind the handle |
| **Act II — By the Numbers** | Animated counters for public repos, stars earned, followers, and forks |
| **Act III — The Languages** | A language census with official GitHub Linguist colors and animated bars |
| **Act IV — The Flagships** | Top repositories ranked by stars, with the #1 repo highlighted |
| **Act V — The Rhythm** | A 90-day commit heatmap, an hour-of-day radial dial, weekday bars — and a persona: The Night Architect, The Dawn Committer, The Daytime Craftsperson, or The Twilight Builder |
| **Act VI — The Pulse** | The event mix: commits pushed, PRs opened, issues opened, reviews given, stars given, repos touched |
| **The Finale** | A shareable ticket-style summary card with PNG download, a copyable markdown summary, and deep links via `?u=<login>` |

Three frames from the middle of the movie:

```text
   ACT I · THE DEVELOPER
   ┌───────────────────────────────────────────────────────────┐
   │        ╭─────────╮                                        │
   │        │  avatar │   @username                            │
   │        ╰─────────╯   Joined March 2015 · somewhere        │
   │                                                         │
   │        "I build things that build things."               │
   └───────────────────────────────────────────────────────────┘
                         │  scroll · snap
                         ▼
   ACT II · BY THE NUMBERS
   ┌───────────────────────────────────────────────────────────┐
   │      1,204         87          12.4k         342         │
   │      repos       forks       stars       followers        │
   └───────────────────────────────────────────────────────────┘
                         │  ▼  (Acts III – VI follow the same beat)
   THE FINALE · your story, ready to share
   ┌───────────────────────────────────────────────────────────┐
   │  ╭─────────────────────────────────────────────────╮     │
   │  │  GITWRAPPED · SEASON 2026      [ PNG ] [ COPY ] │     │
   │  ╰─────────────────────────────────────────────────╯     │
   └───────────────────────────────────────────────────────────┘
```

## Highlights

- **Zero-auth, zero-tracking.** No OAuth, no database, no cookies, no analytics. Just the public GitHub REST API.
- **Seven cinematic acts.** Scroll-snapped, keyboard-navigable sections choreographed with Framer Motion.
- **A persona engine.** Act V reads the commit clock and casts you as The Night Architect, The Dawn Committer, The Daytime Craftsperson, or The Twilight Builder.
- **Heatmap and radial dial.** A 90-day contribution heatmap, an hour-of-day radial dial, and weekday bars, all derived from the public event stream.
- **True language colors.** Every bar in the census wears its official GitHub Linguist color.
- **Flagship ranking.** Top repositories ranked by stars, with the #1 repo highlighted.
- **A ticket worth sharing.** The Finale renders a ticket-style card with one-click PNG export and a copyable markdown summary.
- **Cache- and rate-limit-aware.** A 10-minute in-memory cache per username, and clear, readable errors when the GitHub rate limit bites.
- **Deep links.** `?u=<login>` takes anyone straight to that profile's story.
- **Reduced-motion aware.** Respects `prefers-reduced-motion`, supports keyboard navigation, and marks up every act as a semantic section with ARIA labels.
- **Single route, zero config.** One page, one API route. Clone it, install, run.

## Quickstart

With [Bun](https://bun.sh), the native path:

```bash
git clone https://github.com/laganinii/gitwrapped.git
cd gitwrapped
bun install
bun run dev
```

Open http://localhost:3000, type any GitHub username, and scroll.

Prefer npm? Everything works the same:

```bash
npm install
npm run dev
```

No environment variables, no OAuth app, no migrations. The one optional knob:

| Variable | Required | Effect |
| --- | --- | --- |
| `GH_TOKEN` | No | Raises the GitHub API rate limit from 60 req/hr (unauthenticated, shared per IP) to 5,000 req/hr |

```bash
# .env.local
GH_TOKEN=ghp_your_token_here
```

A classic token with no scopes selected is enough — everything gitwrapped reads is public.

## How it works

One route does all the work:

```text
GET /api/wrapped?username=<login>
```

For each fresh username, the route fans out to three public GitHub REST endpoints and folds the results into a single JSON story:

| Upstream call | What it contributes |
| --- | --- |
| `GET /users/{u}` | The person: avatar, bio, join date, follower and repo counts |
| `GET /users/{u}/repos` | Up to 300 repositories, most recently pushed first |
| `GET /users/{u}/events/public` | Up to 300 public events — roughly the last 90 days |

Raw GitHub events are chatty, so the server distills them into a slim digest: event type, repository, timestamp, and the few payload counts that matter. The browser receives one compact document instead of hundreds of kilobytes of envelopes.

Act V's chronomics — the heatmap, the hour dial, the weekday rhythm — are computed on the client, in the viewer's timezone. That is an honest simplification: GitHub records events in UTC and does not expose an author's timezone, so gitwrapped shows your rhythm as the viewer's clock sees it.

Every response is cached in memory for ten minutes per username, so a room full of people sharing one story costs a single upstream fetch.

```text
browser -> GET /api/wrapped?username=x -> api.github.com (users, repos, events) -> 10-min cache
```

Rate limits, in plain terms:

- **No token:** 60 requests per hour, shared per IP. Plenty for personal use; tight for a public deployment.
- **With `GH_TOKEN`:** 5,000 requests per hour.
- When the ceiling is hit, gitwrapped says so — a clear error state, not a spinner that never resolves.

## Deploy

[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Flaganinii%2Fgitwrapped)

No environment variables are required — the app runs on public data alone. Set `GH_TOKEN` only if you expect enough traffic to want the 5,000 req/hr ceiling. Any host that runs a standard Next.js app will do; Vercel is the one-button path.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5, strict |
| Styling | Tailwind CSS 4 |
| UI primitives | shadcn/ui (New York) |
| Motion | Framer Motion 12 |
| Card export | html-to-image |
| Package manager | Bun (npm works too) |

## Project structure

```text
src/
├── app/
│   ├── page.tsx              # the single route — the whole experience
│   └── api/
│       └── wrapped/
│           └── route.ts      # GET /api/wrapped?username=<login>
├── components/
│   ├── wrapped/              # the seven acts, charts, and the ticket
│   └── ui/                   # shadcn/ui primitives
├── hooks/
│   └── use-wrapped.ts        # fetching, deriving, and replaying the story
└── lib/
    ├── types.ts              # shared domain types
    ├── insights.ts           # personas, rankings, chronomics
    ├── lang-colors.ts        # official GitHub Linguist colors
    └── format.ts             # number and date formatting
```

## Roadmap

- Full-year contribution history via the GitHub GraphQL API, unlocked with an optional personal access token.
- More personas and seasonal act themes.
- i18n — the story should read as well in your language as it scrolls.
- A per-repo deep dive: pick a flagship and watch its own story.
- PDF export alongside PNG.

## Contributing

Issues and pull requests are both welcome. For anything larger than a typo, open an issue first so it can be shaped before it is built; keep PRs focused; and match the house tone — dark, cinematic, restrained. `bun install && bun run lint` should pass before you push.

## License

[MIT](LICENSE) — Copyright (c) 2026 laganinii

## Credits

- Language colors are sourced from GitHub's [Linguist](https://github.com/github-linguist/linguist).
- The format is an homage to Spotify Wrapped, the best annual tradition on the internet.
- Crafted end-to-end by Z.ai Code as a single-session flagship build.
