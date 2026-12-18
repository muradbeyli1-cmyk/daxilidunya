"use client";
import { useState } from "react";
import type { GameProps, Signals } from "@/lib/types";

const EMO = [
  { id: "joy", e: "😊", l: "Sevinc" },
  { id: "calm", e: "😌", l: "Sakitlik" },
  { id: "sad", e: "😢", l: "Kədər" },
  { id: "anger", e: "😠", l: "Hirs" },
  { id: "fear", e: "😨", l: "Qorxu" },
  { id: "shame", e: "😳", l: "Utanc" },
  { id: "numb", e: "😶", l: "Heç nə" },
];
const SIT = ["🏠 Evdə olanda", "🏫 Məktəbdə / işdə", "🛋️ Tək qalanda", "🧑‍🤝‍🧑 Dostlarla", "🗯️ Kimsə səni tənqid edəndə", "🙈 Səhv edəndə", "🔮 Gələcəyi düşünəndə", "🌙 Gecə yatmazdan əvvəl"];

export default function Emotions({ onComplete }: GameProps) {
  const [i, setI] = useState(0);
  const [a, setA] = useState<string[]>([]);
  const t0 = useState(() => Date.now())[0];

  const pick = (id: string) => {
    const na = [...a, id];
    if (i + 1 < SIT.length) { setA(na); setI(i + 1); return; }
    const neg = ["sad", "anger", "fear", "shame"];
    const negN = na.filter((x) => neg.includes(x)).length;
    const numbN = na.filter((x) => x === "numb").length;
    const s: Signals = {};
    s.t_stress = Math.min(92, 22 + (negN / 8) * 85 + numbN * 3);
    s.t_sensitivity = Math.min(90, 38 + na.filter((x) => ["sad", "shame", "fear"].includes(x)).length * 8 + numbN * 3);
    s.p_neglect = Math.min(85, 16 + numbN * 20);
    const [home, work, alone, friends, crit, mist, fut, night] = na;
    if (["anger", "fear", "sad"].includes(home)) s.p_conflict = 62; else if (home === "numb") s.p_neglect = Math.max(s.p_neglect, 62);
    if (["fear", "shame"].includes(work)) s.p_pressure = 62; else if (work === "sad") s.p_rejection = 55;
    if (["fear", "sad"].includes(alone)) { s.f_isolation = 68; s.t_closeness = 40; } else if (["calm", "joy"].includes(alone)) s.t_extraversion = 44;
    if (friends === "joy") s.t_extraversion = 68; else if (["fear", "shame"].includes(friends)) { s.t_extraversion = 36; s.p_rejection = 58; }
    if (crit === "anger") s.t_agreeableness = 40; else if (["shame", "sad"].includes(crit)) s.t_sensitivity = 70; else if (crit === "calm") s.t_resilience = 68;
    if (mist === "shame") s.p_pressure = Math.max(s.p_pressure ?? 0, 66); else if (mist === "calm" || mist === "joy") s.t_resilience = Math.max(s.t_resilience ?? 0, 66);
    s.t_optimism = fut === "joy" ? 80 : fut === "calm" ? 64 : fut === "fear" ? 28 : fut === "sad" ? 38 : 48;
    if (["fear", "sad"].includes(night)) s.t_stress = Math.min(95, s.t_stress + 8);
    Object.keys(s).forEach((k) => (s[k] = Math.round(s[k])));
    onComplete({
      id: "emotions", signals: s,
      notes: na.map((x, k) => `${SIT[k].replace(/^\S+\s/, "")}: ${EMO.find((e) => e.id === x)!.l.toLowerCase()}.`),
      raw: { answers: na }, durationMs: Date.now() - t0,
    });
  };

  return (
    <div className="fade-up mx-auto max-w-xl text-center">
      <p className="mb-1 text-sm font-bold text-violet-500">{i + 1} / {SIT.length}</p>
      <p className="mb-5 text-2xl font-extrabold">{SIT[i]} <span className="block text-base font-semibold text-slate-600">ən çox hansı hissi yaşayırsan?</span></p>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {EMO.map((e) => (
          <button key={e.id} className="choice" onClick={() => pick(e.id)}>
            <div className="text-4xl">{e.e}</div><div className="mt-1 text-xs font-semibold">{e.l}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
