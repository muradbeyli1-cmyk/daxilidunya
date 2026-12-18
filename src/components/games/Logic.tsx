"use client";
import { useState } from "react";
import type { AgeGroup, GameProps } from "@/lib/types";
import { shuffle } from "@/lib/util";

interface Q { seq: string[]; opts: string[]; ans: string }
const mk = (seq: string, opts: string, ans: string): Q => ({ seq: seq.split(" "), opts: opts.split(" "), ans });
const POOL: Q[][] = [
  [
    mk("🔴 🔵 🔴 🔵 🔴", "🔴 🔵 🟢 🟡", "🔵"),
    mk("🐱 🐶 🐶 🐱 🐶 🐶 🐱", "🐱 🐶 🐭 🐰", "🐶"),
    mk("⭐ ⭐⭐ ⭐⭐⭐", "⭐⭐ ⭐⭐⭐⭐ ⭐⭐⭐⭐⭐ ⭐", "⭐⭐⭐⭐"),
    mk("🌞 🌙 🌞 🌙 🌞", "🌞 🌙 ⭐ ☁️", "🌙"),
    mk("🍎 🍎 🍌 🍎 🍎 🍌 🍎 🍎", "🍎 🍌 🍇 🍒", "🍌"),
  ],
  [
    mk("2 4 6 8", "9 10 12 11", "10"),
    mk("1 3 5 7", "8 9 10 11", "9"),
    mk("5 10 15 20", "22 25 30 24", "25"),
    mk("3 6 12 24", "36 48 30 42", "48"),
    mk("10 9 8 7", "5 6 4 8", "6"),
  ],
  [
    mk("1 4 9 16", "20 24 25 36", "25"),
    mk("2 3 5 8 13", "18 20 21 26", "21"),
    mk("1 2 4 7 11", "15 16 17 18", "16"),
    mk("81 27 9 3", "0 1 2 6", "1"),
    mk("2 6 18 54", "108 162 148 216", "162"),
  ],
  [
    mk("1 1 2 6 24", "48 100 120 144", "120"),
    mk("2 5 10 17 26", "35 36 37 38", "37"),
    mk("3 5 9 17 33", "49 57 65 66", "65"),
    mk("1 8 27 64", "100 125 121 216", "125"),
    mk("2 10 4 8 6 6 8", "2 4 5 10", "4"),
  ],
];
const START: Record<AgeGroup, number> = { "7-9": 0, "10-12": 1, "13-17": 2, "18+": 2 };
const EXPECT: Record<AgeGroup, number> = { "7-9": 1.3, "10-12": 1.9, "13-17": 2.3, "18+": 2.5 };

export default function Logic({ age, onComplete }: GameProps) {
  const total = age === "7-9" ? 6 : 8;
  const [used, setUsed] = useState<string[]>([]);
  const [hist, setHist] = useState<{ tier: number; ok: boolean; ms: number }[]>([]);
  const [t1, setT1] = useState(Date.now());
  const t0 = useState(() => Date.now())[0];

  const draw = (tr: number, u: string[]) => {
    for (const t of [tr, tr - 1, tr + 1, tr - 2, tr + 2, tr - 3, tr + 3]) {
      if (t < 0 || t > 3) continue;
      const idx = POOL[t].findIndex((_, k) => !u.includes(`${t}-${k}`));
      if (idx >= 0) return { q: POOL[t][idx], key: `${t}-${idx}`, opts: shuffle(POOL[t][idx].opts), tier: t };
    }
    return null;
  };
  const [cur, setCur] = useState(() => { const d = draw(START[age], []); return d; });

  const answer = (o: string) => {
    if (!cur) return;
    const ok = o === cur.q.ans;
    const nh = [...hist, { tier: cur.tier, ok, ms: Date.now() - t1 }];
    const nu = [...used, cur.key];
    if (nh.length >= total) {
      const ability = nh.reduce((s, h) => s + (h.ok ? h.tier + 1 : 0), 0) / nh.length;
      const score = Math.max(5, Math.min(97, Math.round(50 + (ability - EXPECT[age]) * 28)));
      const correct = nh.filter((h) => h.ok).length;
      const avgSec = nh.reduce((s, h) => s + h.ms, 0) / nh.length / 1000;
      const maxTier = Math.max(0, ...nh.filter((h) => h.ok).map((h) => h.tier));
      onComplete({
        id: "logic", signals: { t_logic: score },
        notes: [`${nh.length} məntiq tapşırığından ${correct}-ni düzgün həll etdi; çatdığı ən yüksək çətinlik səviyyəsi: ${maxTier + 1}/4.`, `Orta qərar müddəti: ${avgSec.toFixed(1)} saniyə.`],
        raw: { hist: nh }, durationMs: Date.now() - t0,
      });
      return;
    }
    const nt = Math.max(0, Math.min(3, cur.tier + (ok ? 1 : -1)));
    setHist(nh); setUsed(nu);
    setCur(draw(nt, nu)); setT1(Date.now());
  };

  if (!cur) return null;
  return (
    <div className="fade-up mx-auto max-w-xl text-center">
      <p className="mb-1 text-sm font-bold text-violet-500">{hist.length + 1} / {total}</p>
      <p className="mb-4 text-lg font-semibold">Növbəti nədir?</p>
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-3xl bg-white p-4 shadow-inner">
        {cur.q.seq.map((s, k) => <span key={k} className="min-w-12 rounded-xl bg-violet-50 px-3 py-2 text-2xl font-extrabold">{s}</span>)}
        <span className="min-w-12 rounded-xl border-2 border-dashed border-pink-400 px-3 py-2 text-2xl font-extrabold text-pink-500">?</span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cur.opts.map((o) => <button key={o} className="choice text-2xl font-extrabold" onClick={() => answer(o)}>{o}</button>)}
      </div>
    </div>
  );
}
