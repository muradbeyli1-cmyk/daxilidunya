"use client";
import { useMemo, useState } from "react";
import type { GameProps, Signals } from "@/lib/types";
import { avgSignals, mulberry32 } from "@/lib/util";

type Opt = { id: string; emoji: string; label: string; s: Signals };
const WHAT: Opt[] = [
  { id: "wing", emoji: "🦋", label: "Qanad / kəpənək", s: { t_openness: 66, t_creativity: 62, t_stress: 36 } },
  { id: "beast", emoji: "🐺", label: "Qorxulu canlı", s: { t_stress: 72, t_sensitivity: 62 } },
  { id: "people", emoji: "👥", label: "İnsanlar bir yerdə", s: { t_closeness: 70, t_extraversion: 62 } },
  { id: "flower", emoji: "🌸", label: "Çiçək / təbiət", s: { t_optimism: 66, t_stress: 34 } },
  { id: "blast", emoji: "💥", label: "Partlayış / alov", s: { t_stress: 66, p_conflict: 58, t_selfcontrol: 40 } },
  { id: "void", emoji: "🕳️", label: "Boşluq / maska", s: { p_neglect: 62, t_closeness: 40, t_sensitivity: 60 } },
  { id: "castle", emoji: "🏰", label: "Qala / divar", s: { p_overprotect: 58, t_closeness: 42, t_conscientiousness: 58 } },
];
const FEEL: Opt[] = [
  { id: "calm", emoji: "😌", label: "Sakit", s: { t_stress: 26 } },
  { id: "curious", emoji: "🤩", label: "Maraqlı", s: { t_openness: 72, t_optimism: 64 } },
  { id: "fear", emoji: "😨", label: "Qorxulu", s: { t_stress: 76 } },
  { id: "sad", emoji: "😢", label: "Kədərli", s: { p_loss: 56, t_stress: 62, t_sensitivity: 64 } },
  { id: "anger", emoji: "😠", label: "Hirsli", s: { t_stress: 62, p_conflict: 56 } },
  { id: "none", emoji: "😶", label: "Heç nə", s: { p_neglect: 56, t_sensitivity: 54 } },
];

function blobPath(seed: number) {
  const r = mulberry32(seed);
  const n = 9;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (Math.PI * i) / (n - 1);
    const rad = 28 + r() * 62;
    pts.push([Math.max(0, Math.cos(a) * rad), Math.sin(a) * rad * 1.15]);
  }
  pts[0][0] = 0; pts[n - 1][0] = 0;
  const mid = (a: [number, number], b: [number, number]) => `${(a[0] + b[0]) / 2},${(a[1] + b[1]) / 2}`;
  let d = `M0,${pts[0][1]} L${mid(pts[0], pts[1])}`;
  for (let i = 1; i < n - 1; i++) d += ` Q${pts[i][0]},${pts[i][1]} ${mid(pts[i], pts[i + 1])}`;
  d += ` L0,${pts[n - 1][1]} Z`;
  const holes = Array.from({ length: 3 }, () => ({ x: 10 + r() * 35, y: -50 + r() * 100, r: 4 + r() * 9 }));
  return { d, holes };
}

export default function Inkblots({ age, onComplete }: GameProps) {
  const count = age === "7-9" ? 3 : 4;
  const blobs = useMemo(() => Array.from({ length: count }, (_, i) => blobPath(11 + i * 37)), [count]);
  const [i, setI] = useState(0);
  const [what, setWhat] = useState<string | null>(null);
  const [picks, setPicks] = useState<{ what: string; feel: string }[]>([]);
  const t0 = useState(() => Date.now())[0];

  const choose = (feel: string) => {
    const np = [...picks, { what: what!, feel }];
    if (i + 1 < count) { setPicks(np); setI(i + 1); setWhat(null); return; }
    const sig = avgSignals(np.flatMap((p) => [WHAT.find((w) => w.id === p.what)!.s, FEEL.find((f) => f.id === p.feel)!.s]));
    const lbl = (p: { what: string; feel: string }) => `${WHAT.find((w) => w.id === p.what)!.label} (${FEEL.find((f) => f.id === p.feel)!.label.toLowerCase()} hiss)`;
    onComplete({
      id: "inkblots", signals: sig,
      notes: np.map((p, k) => `${k + 1}-ci ləkədə gördüyü: ${lbl(p)}.`),
      raw: { picks: np }, durationMs: Date.now() - t0,
    });
  };

  const b = blobs[i];
  return (
    <div className="fade-up mx-auto max-w-xl text-center">
      <p className="mb-2 text-sm font-bold text-violet-500">{i + 1} / {count}</p>
      <svg viewBox="-100 -100 200 200" className="mx-auto h-56 w-56 rounded-3xl bg-white shadow-inner">
        <g fill="#1f2937">
          <path d={b.d} />
          <path d={b.d} transform="scale(-1,1)" />
        </g>
        <g fill="white">
          {b.holes.map((h, k) => (<g key={k}><circle cx={h.x} cy={h.y} r={h.r} /><circle cx={-h.x} cy={h.y} r={h.r} /></g>))}
        </g>
      </svg>
      {!what ? (
        <>
          <p className="my-4 text-lg font-semibold">Bu forma sənə nəyi xatırladır?</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {WHAT.map((w) => (
              <button key={w.id} className="choice" onClick={() => setWhat(w.id)}>
                <div className="text-4xl">{w.emoji}</div><div className="mt-1 text-xs font-semibold">{w.label}</div>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="my-4 text-lg font-semibold">Ona baxanda nə hiss edirsən?</p>
          <div className="grid grid-cols-3 gap-3">
            {FEEL.map((f) => (
              <button key={f.id} className="choice" onClick={() => choose(f.id)}>
                <div className="text-4xl">{f.emoji}</div><div className="mt-1 text-xs font-semibold">{f.label}</div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
