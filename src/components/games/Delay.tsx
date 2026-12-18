"use client";
import { useState } from "react";
import type { GameProps } from "@/lib/types";

const T = [
  [2, 4, "sabah"], [3, 5, "3 gün sonra"], [4, 6, "1 həftə sonra"], [5, 6, "2 həftə sonra"],
  [2, 6, "1 həftə sonra"], [3, 4, "1 ay sonra"], [1, 5, "3 gün sonra"], [4, 8, "1 ay sonra"],
] as const;

export default function Delay({ age, onComplete }: GameProps) {
  const kid = age === "7-9" || age === "10-12";
  const unit = kid ? "🍬" : "💰";
  const mult = kid ? 1 : 10;
  const [i, setI] = useState(0);
  const [ch, setCh] = useState<boolean[]>([]);
  const t0 = useState(() => Date.now())[0];

  const pick = (later: boolean) => {
    const nc = [...ch, later];
    if (i + 1 < T.length) { setCh(nc); setI(i + 1); return; }
    const frac = nc.filter(Boolean).length / nc.length;
    const patience = Math.round(14 + frac * 80);
    onComplete({
      id: "delay", signals: { t_patience: patience, t_conscientiousness: Math.round(35 + frac * 40) },
      notes: [`8 seçimdən ${nc.filter(Boolean).length}-də gözləməyi seçdi; qazancın az, gözləmənin uzun olduğu hallarda ${nc[3] || nc[5] ? "yenə gözləməyi üstün tutdu" : "indiki mükafatı üstün tutdu"}.`],
      raw: { choices: nc }, durationMs: Date.now() - t0,
    });
  };
  const [now, later, wait] = T[i];
  return (
    <div className="fade-up mx-auto max-w-xl text-center">
      <p className="mb-1 text-sm font-bold text-violet-500">{i + 1} / {T.length}</p>
      <p className="mb-5 text-lg font-semibold">Hansını seçirsən?</p>
      <div className="grid grid-cols-2 gap-4">
        <button className="choice py-8" onClick={() => pick(false)}>
          <div className="text-xs font-bold uppercase text-pink-500">İndi</div>
          <div className="mt-2 text-3xl font-extrabold">{unit} {now * mult}</div>
        </button>
        <button className="choice py-8" onClick={() => pick(true)}>
          <div className="text-xs font-bold uppercase text-violet-600">{wait}</div>
          <div className="mt-2 text-3xl font-extrabold">{unit} {later * mult}</div>
        </button>
      </div>
    </div>
  );
}
