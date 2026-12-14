export type EventKind =
  | "push"
  | "pr"
  | "issue"
  | "review"
  | "star"
  | "create"
  | "other";

export interface SlimEvent {
  /** ISO timestamp of the event */
  t: string;
  /** normalized event kind */
  k: EventKind;
  /** commit count for push events */
  c?: number;
}

export interface WrappedUser {
  login: string;
  name: string;
  avatar: string;
  bio: string | null;
  location: string | null;
  company: string | null;
  blog: string | null;
  twitter: string | null;
  joinedAt: string;
  followers: number;
  following: number;
  publicRepos: number;
  url: string;
}

export interface LanguageSlice {
  name: string;
  count: number;
  pct: number;
  color: string;
}

export interface FlagshipRepo {
  name: string;
  owner: string;
  stars: number;
  forks: number;
  language: string | null;
  languageColor: string | null;
  description: string | null;
  url: string;
  pushedAt: string;
}

export interface EventCounts {
  pushes: number;
  prs: number;
  issues: number;
  reviews: number;
  starsGiven: number;
  created: number;
}

export interface WrappedData {
  user: WrappedUser;
  stats: {
    ownRepos: number;
    totalStars: number;
    totalForks: number;
    /** true when the account has more repos than we sampled (300 max) */
    sampled: boolean;
  };
  languages: LanguageSlice[];
  topRepos: FlagshipRepo[];
  events: SlimEvent[];
  eventCounts: EventCounts;
  activeRepos: number;
  generatedAt: string;
}

export type WrappedErrorCode =
  | "invalid"
  | "not_found"
  | "rate_limited"
  | "upstream";

export interface WrappedErrorBody {
  error: WrappedErrorCode;
  message?: string;
}
