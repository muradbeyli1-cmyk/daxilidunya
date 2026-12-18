import type { Signals } from "./types";

/** Average a list of signal objects key-by-key (only over objects that define the key). */
export function avgSignals(list: Signals[]): Signals {
  const sum: Record<string, number> = {};
  const n: Record<string, number> = {};
  for (const s of list) {
    for (const [k, v] of Object.entries(s)) {
      sum[k] = (sum[k] ?? 0) + v;
      n[k] = (n[k] ?? 0) + 1;
    }
  }
  const out: Signals = {};
  for (const k of Object.keys(sum)) out[k] = Math.round(sum[k] / n[k]);
  return out;
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
