import { NextRequest, NextResponse } from "next/server";
import { languageColor } from "@/lib/lang-colors";
import type {
  EventKind,
  FlagshipRepo,
  LanguageSlice,
  SlimEvent,
  WrappedData,
  WrappedErrorCode,
} from "@/lib/types";

export const dynamic = "force-dynamic";

const CACHE_TTL_MS = 10 * 60 * 1000;
const cache = new Map<string, { expires: number; data: WrappedData }>();

const USERNAME_PATTERN = /^[a-z0-9](?:[a-z0-9]|-(?=[a-z0-9])){0,38}$/i;

interface RawUser {
  login?: string;
  name?: string | null;
  avatar_url?: string;
  bio?: string | null;
  location?: string | null;
  company?: string | null;
  blog?: string | null;
  twitter_username?: string | null;
  created_at?: string;
  followers?: number;
  following?: number;
  public_repos?: number;
  html_url?: string;
}

interface RawRepo {
  name: string;
  owner?: { login?: string };
  fork?: boolean;
  stargazers_count?: number;
  forks_count?: number;
  language?: string | null;
  description?: string | null;
  html_url?: string;
  pushed_at?: string;
}

interface RawEvent {
  id?: number | string;
  type?: string;
  created_at?: string;
  repo?: { name?: string } | null;
  payload?: { size?: number } | null;
}

function githubHeaders(): HeadersInit {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    "User-Agent": "gitwrapped/1.0 (+https://github.com/laganinii/gitwrapped)",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function gh<T>(path: string): Promise<{ status: number; data: T | null }> {
  try {
    const response = await fetch(`https://api.github.com${path}`, {
      headers: githubHeaders(),
      cache: "no-store",
    });
    if (!response.ok) return { status: response.status, data: null };
    const data = (await response.json()) as T;
    return { status: response.status, data };
  } catch {
    return { status: 502, data: null };
  }
}

function eventKind(type: string | undefined): EventKind {
  switch (type) {
    case "PushEvent":
      return "push";
    case "PullRequestEvent":
      return "pr";
    case "IssuesEvent":
      return "issue";
    case "PullRequestReviewEvent":
      return "review";
    case "WatchEvent":
      return "star";
    case "CreateEvent":
      return "create";
    default:
      return "other";
  }
}

function errorResponse(code: WrappedErrorCode, status: number) {
  return NextResponse.json({ error: code }, { status });
}

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("username") ?? "";
  const username = raw.trim().replace(/^@/, "").toLowerCase();
  if (!username || !USERNAME_PATTERN.test(username)) {
    return errorResponse("invalid", 400);
  }

  const cached = cache.get(username);
  if (cached && cached.expires > Date.now()) {
    return NextResponse.json(cached.data, {
      headers: { "Cache-Control": "no-store" },
    });
  }

  const userResult = await gh<RawUser>(`/users/${username}`);
  if (userResult.status === 404) return errorResponse("not_found", 404);
  if (userResult.status === 403 || userResult.status === 429) {
    return errorResponse("rate_limited", 429);
  }
  if (userResult.status >= 400 || !userResult.data) {
    return errorResponse("upstream", 502);
  }
  const user = userResult.data;

  const [reposPage1, eventsPage1, eventsPage2, eventsPage3] = await Promise.all([
    gh<RawRepo[]>(
      `/users/${username}/repos?per_page=100&sort=pushed&direction=desc&page=1`
    ),
    gh<RawEvent[]>(`/users/${username}/events/public?per_page=100&page=1`),
    gh<RawEvent[]>(`/users/${username}/events/public?per_page=100&page=2`),
    gh<RawEvent[]>(`/users/${username}/events/public?per_page=100&page=3`),
  ]);

  const rateLimited = [reposPage1, eventsPage1, eventsPage2, eventsPage3].some(
    (result) => result.status === 403 || result.status === 429
  );
  if (rateLimited) return errorResponse("rate_limited", 429);
  if (reposPage1.status >= 500) return errorResponse("upstream", 502);

  let repos = reposPage1.data ?? [];
  if (repos.length === 100) {
    const [page2, page3] = await Promise.all([
      gh<RawRepo[]>(
        `/users/${username}/repos?per_page=100&sort=pushed&direction=desc&page=2`
      ),
      gh<RawRepo[]>(
        `/users/${username}/repos?per_page=100&sort=pushed&direction=desc&page=3`
      ),
    ]);
    if (page2.status === 403 || page3.status === 403) {
      return errorResponse("rate_limited", 429);
    }
    repos = repos.concat(page2.data ?? [], page3.data ?? []);
  }

  const eventsById = new Map<string, RawEvent>();
  for (const page of [eventsPage1, eventsPage2, eventsPage3]) {
    for (const event of page.data ?? []) {
      if (event && event.id) eventsById.set(String(event.id), event);
    }
  }
  const rawEvents = [...eventsById.values()];

  const own = repos.filter((repo) => !repo.fork);
  const totalStars = own.reduce(
    (sum, repo) => sum + (repo.stargazers_count ?? 0),
    0
  );
  const totalForks = own.reduce(
    (sum, repo) => sum + (repo.forks_count ?? 0),
    0
  );

  const languageCounts = new Map<string, number>();
  for (const repo of own) {
    if (repo.language) {
      languageCounts.set(
        repo.language,
        (languageCounts.get(repo.language) ?? 0) + 1
      );
    }
  }
  const languageTotal = [...languageCounts.values()].reduce(
    (a, b) => a + b,
    0
  );
  const languages: LanguageSlice[] = [...languageCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({
      name,
      count,
      pct: languageTotal ? Math.round((count / languageTotal) * 100) : 0,
      color: languageColor(name),
    }));

  const topRepos: FlagshipRepo[] = [...own]
    .sort(
      (a, b) =>
        (b.stargazers_count ?? 0) - (a.stargazers_count ?? 0) ||
        (b.forks_count ?? 0) - (a.forks_count ?? 0)
    )
    .slice(0, 5)
    .map((repo) => ({
      name: repo.name,
      owner: repo.owner?.login ?? username,
      stars: repo.stargazers_count ?? 0,
      forks: repo.forks_count ?? 0,
      language: repo.language ?? null,
      languageColor: repo.language ? languageColor(repo.language) : null,
      description: repo.description ?? null,
      url:
        repo.html_url ?? `https://github.com/${username}/${repo.name}`,
      pushedAt: repo.pushed_at ?? "",
    }));

  const slim: SlimEvent[] = rawEvents
    .filter((event) => event.created_at)
    .map((event) => ({
      t: event.created_at as string,
      k: eventKind(event.type),
      ...(event.type === "PushEvent" &&
      typeof event.payload?.size === "number"
        ? { c: Math.min(event.payload.size, 500) }
        : {}),
    }));

  const eventCounts = {
    pushes: 0,
    prs: 0,
    issues: 0,
    reviews: 0,
    starsGiven: 0,
    created: 0,
  };
  for (const event of rawEvents) {
    switch (eventKind(event.type)) {
      case "push":
        eventCounts.pushes += 1;
        break;
      case "pr":
        eventCounts.prs += 1;
        break;
      case "issue":
        eventCounts.issues += 1;
        break;
      case "review":
        eventCounts.reviews += 1;
        break;
      case "star":
        eventCounts.starsGiven += 1;
        break;
      case "create":
        eventCounts.created += 1;
        break;
      default:
        break;
    }
  }

  const data: WrappedData = {
    user: {
      login: user.login ?? username,
      name: user.name || user.login || username,
      avatar: user.avatar_url ?? "",
      bio: user.bio ?? null,
      location: user.location ?? null,
      company: user.company ?? null,
      blog: user.blog && user.blog.trim() ? user.blog.trim() : null,
      twitter: user.twitter_username ?? null,
      joinedAt: user.created_at ?? "",
      followers: user.followers ?? 0,
      following: user.following ?? 0,
      publicRepos: user.public_repos ?? 0,
      url: user.html_url ?? `https://github.com/${username}`,
    },
    stats: {
      ownRepos: own.length,
      totalStars,
      totalForks,
      sampled: (user.public_repos ?? 0) > repos.length,
    },
    languages,
    topRepos,
    events: slim,
    eventCounts,
    activeRepos: new Set(
      rawEvents
        .map((event) => event.repo?.name)
        .filter((name): name is string => Boolean(name))
    ).size,
    generatedAt: new Date().toISOString(),
  };

  cache.set(username, { expires: Date.now() + CACHE_TTL_MS, data });
  return NextResponse.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}
