"use client";
import { useState } from "react";
import type { GameProps, Signals } from "@/lib/types";

const FIGS = [
  { id: "mother", e: "👩", l: "Ana" },
  { id: "father", e: "👨", l: "Ata" },
  { id: "sibling", e: "🧒", l: "Qardaş / Bacı" },
  { id: "friend", e: "🧑‍🤝‍🧑", l: "Ən yaxın dost" },
  { id: "authority", e: "🧑‍🏫", l: "Müəllim / Rəhbər" },
  { id: "hurt", e: "💔", l: "Mənə ağrı verən biri" },
  { id: "wish", e: "⭐", l: "Yanımda olmasını istədiyim biri" },
];
const R = 190;
const dlabel = (d: number | null) => (d === null ? "həyatında yoxdur / yer vermədi" : d < 0.25 ? "çox yaxın" : d < 0.5 ? "yaxın" : d < 0.75 ? "orta məsafədə" : "uzaq");

export default function Closeness({ onComplete }: GameProps) {
  const [i, setI] = useState(0);
  const [pl, setPl] = useState<Record<string, { x: number; y: number; d: number } | null>>({});
  const t0 = useState(() => Date.now())[0];
  const fig = FIGS[i];

  const advance = (np: typeof pl) => {
    if (i + 1 < FIGS.length) { setPl(np); setI(i + 1); return; }
    const D = (id: string) => (np[id] ? np[id]!.d : null);
    const sig: Signals = {};
    const notes = FIGS.map((f) => `${f.l}: ${dlabel(D(f.id))}.`);
    const fam = ["mother", "father", "sibling", "friend"].map(D).filter((d): d is number => d !== null);
    const avg = fam.length ? fam.reduce((a, b) => a + b, 0) / fam.length : 1;
    sig.t_closeness = Math.round(Math.max(10, Math.min(92, 100 - avg * 95)));
    const m = D("mother"), f = D("father");
    if (m === null) sig.p_loss = 62; else if (m > 0.7) sig.p_neglect = 64;
    if (f === null) sig.p_loss = Math.max(sig.p_loss ?? 0, 62); else if (f > 0.7) sig.p_neglect = Math.max(sig.p_neglect ?? 0, 64);
    if (m !== null && f !== null && Math.abs(m - f) > 0.45) notes.push("Ana və ata figurları arasında məsafə fərqi böyükdür — valideyn münasibətlərində qeyri-bərabərlik hissi.");
    const h = D("hurt");
    if (h !== null && h < 0.45) { sig.p_conflict = 70; sig.p_rejection = 56; notes.push("Ağrı verən insan hələ də yaxın məsafədədir — həll olunmamış münasibət mövzusu."); }
    else sig.p_conflict = 24;
    const w = D("wish");
    if (w === null || w > 0.55) sig.f_isolation = 64;
    const fr = D("friend");
    if (fr === null || fr > 0.7) { sig.t_extraversion = 38; sig.f_isolation = Math.max(sig.f_isolation ?? 0, 62); }
    else if (fr < 0.4) sig.t_extraversion = 62;
    const a = D("authority");
    if (a !== null && a < 0.4) sig.p_pressure = 56;
    onComplete({ id: "closeness", signals: sig, notes, raw: { placements: np }, durationMs: Date.now() - t0 });
  };

  const place = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    let x = ((e.clientX - rect.left) / rect.width) * 400 - 200;
    let y = ((e.clientY - rect.top) / rect.height) * 400 - 200;
    const dist = Math.hypot(x, y);
    if (dist > R) { x = (x / dist) * R; y = (y / dist) * R; }
    const d = Math.min(1, Math.max(0.06, Math.hypot(x, y) / R));
    advance({ ...pl, [fig.id]: { x, y, d } });
  };

  return (
    <div className="fade-up mx-auto max-w-xl text-center">
      <p className="mb-1 text-sm font-bold text-violet-500">{i + 1} / {FIGS.length}</p>
      <p className="mb-3 text-lg font-semibold">Mərkəzdə sənsən. <span className="text-2xl">{fig.e}</span> <b>{fig.l}</b> səndən nə qədər uzaqdadır? Dairənin istənilən yerinə toxun.</p>
      <svg viewBox="-200 -200 400 400" className="mx-auto w-full max-w-md cursor-pointer rounded-full bg-white shadow-inner" onClick={place}>
        {[190, 140, 90, 45].map((r, k) => <circle key={r} r={r} fill={`rgba(167,139,250,${0.06 + k * 0.05})`} stroke="#c4b5fd" strokeDasharray="4 4" />)}
        <circle r="18" fill="#7c3aed" /><text textAnchor="middle" dy="5" fill="white" fontSize="13" fontWeight="800">Mən</text>
        {FIGS.slice(0, i).map((f) => pl[f.id] && (
          <g key={f.id}><text x={pl[f.id]!.x} y={pl[f.id]!.y} fontSize="26" textAnchor="middle" dominantBaseline="middle">{f.e}</text></g>
        ))}
      </svg>
      <button className="btn btn-ghost mt-4" onClick={() => advance({ ...pl, [fig.id]: null })}>Bu insan yoxdur / yer vermək istəmirəm</button>
    </div>
  );
}
