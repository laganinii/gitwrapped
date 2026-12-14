/**
 * Official GitHub Linguist language colors (curated to the most common
 * primary languages). Fallback colors are deterministic per name.
 */
export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572a5",
  Java: "#b07219",
  Go: "#00add8",
  Rust: "#dea584",
  C: "#555555",
  "C++": "#f34b7d",
  "C#": "#178600",
  Ruby: "#701516",
  PHP: "#4f5d95",
  Swift: "#f05138",
  Kotlin: "#a97bff",
  Dart: "#00b4ab",
  "Objective-C": "#438eff",
  Shell: "#89e051",
  PowerShell: "#012456",
  HTML: "#e34c26",
  CSS: "#563d7c",
  SCSS: "#c6538c",
  Less: "#1d365d",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  Astro: "#ff5a03",
  Solidity: "#aa6746",
  Elixir: "#6e4a7e",
  Erlang: "#b83998",
  Haskell: "#5e5086",
  OCaml: "#3be133",
  Lua: "#000080",
  Perl: "#0298c3",
  R: "#198ce7",
  Julia: "#a270ba",
  MATLAB: "#e16737",
  Zig: "#ec915c",
  Nim: "#ffc200",
  Crystal: "#000100",
  Clojure: "#db5855",
  "Emacs Lisp": "#c065db",
  "Common Lisp": "#3fb68b",
  Nix: "#7e7eff",
  Dockerfile: "#384d54",
  Makefile: "#427819",
  Assembly: "#6e4c13",
  "Jupyter Notebook": "#da5b0b",
  MDX: "#fcb32c",
  Markdown: "#083fa1",
  TeX: "#3d6117",
  "Vim Script": "#199f4b",
  "Vim script": "#199f4b",
  CoffeeScript: "#244776",
  Groovy: "#4298b8",
  Scala: "#c22d40",
  HCL: "#844fba",
  SQL: "#e38c00",
  ActionScript: "#8892f0",
  Raku: "#0000fb",
  Fortran: "#4d41b1",
  COBOL: "#005ca5",
  Pascal: "#e3f171",
  Ada: "#02f88c",
  Smalltalk: "#596706",
  Prolog: "#74283c",
  Scheme: "#1e4aec",
  Racket: "#3c5caa",
  Tcl: "#e4cc98",
  Batchfile: "#c1f12e",
  AutoHotkey: "#6594b9",
  Arduino: "#e34c26",
  "F#": "#b845fc",
  "Objective-J": "#ff0c5a",
  Elm: "#60b5cc",
  PureScript: "#1d222d",
  Reason: "#ff5847",
  OCamlScript: "#ff0c5a",
  Haxe: "#df7900",
  GDScript: "#355570",
  "Game Maker Language": "#71b417",
  Perl6: "#0000fb",
  "Protocol Buffer": "#568dd9",
  Thrift: "#d121e1",
  SystemVerilog: "#dae1c2",
  Verilog: "#b2b7f8",
  VHDL: "#543978",
  "mIRC Script": "#3d57c3",
}

export const FALLBACK_COLORS = [
  "#f59e0b",
  "#ef4444",
  "#10b981",
  "#a855f7",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#84cc16",
  "#eab308",
  "#f43f5e",
];

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function languageColor(name: string | null | undefined): string {
  if (!name) return "#52525b";
  if (LANGUAGE_COLORS[name]) return LANGUAGE_COLORS[name];
  return FALLBACK_COLORS[hashString(name) % FALLBACK_COLORS.length];
}
