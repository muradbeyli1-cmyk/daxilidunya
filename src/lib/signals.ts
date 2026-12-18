import type { GameResult, Signals } from "./types";
import { clamp } from "./age";

export const TRAITS = [
  "openness", "conscientiousness", "extraversion", "agreeableness", "sensitivity",
  "logic", "memory", "attention", "selfcontrol", "risk", "patience",
  "trust", "closeness", "moral", "stress", "resilience", "optimism", "creativity",
] as const;
export type Trait = (typeof TRAITS)[number];

export const PAST = ["loss", "pressure", "neglect", "conflict", "overprotect", "change", "rejection", "earlyresp"] as const;
export type PastTheme = (typeof PAST)[number];

export interface Aggregated {
  values: Record<string, number>;
  counts: Record<string, number>;
}

export function aggregate(results: GameResult[]): Aggregated {
  const sum: Record<string, number> = {};
  const counts: Record<string, number> = {};
  for (const r of results) {
    for (const [k, v] of Object.entries(r.signals)) {
      if (typeof v !== "number" || Number.isNaN(v)) continue;
      sum[k] = (sum[k] ?? 0) + clamp(v);
      counts[k] = (counts[k] ?? 0) + 1;
    }
  }
  const values: Record<string, number> = {};
  for (const k of Object.keys(sum)) values[k] = Math.round(sum[k] / counts[k]);
  return { values, counts };
}

export function trait(s: Signals, k: Trait): number {
  return s[`t_${k}`] ?? 50;
}
export function past(s: Signals, k: PastTheme): number {
  return s[`p_${k}`] ?? 20;
}

export type Level = "low" | "mid" | "high";
export const level = (v: number): Level => (v < 38 ? "low" : v > 62 ? "high" : "mid");
export const LEVEL_AZ: Record<Level, string> = { low: "aşağı", mid: "orta", high: "yüksək" };
