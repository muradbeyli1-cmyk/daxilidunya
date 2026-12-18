"use client";
import { useRef, useState } from "react";
import type { GameProps } from "@/lib/types";

export default function Bart({ age, onComplete }: GameProps) {
  const total = age === "7-9" ? 6 : 8;
  const newLimit = () => 2 + Math.floor(Math.random() * 24);
  const [n, setN] = useState(1);
  const [pumps, setPumps] = useState(0);
  const [bank, setBank] = useState(0);
  const [burst, setBurst] = useState(false);
  const limit = useRef(newLimit());
  const log = useRef<{ pumps: number; burst: boolean }[]>([]);
  const t0 = useRef(Date.now());

  const next = (p: number, b: boolean) => {
    log.current.push({ pumps: p, burst: b });
    if (log.current.length >= total) {
      const safe = log.current.filter((x) => !x.burst).map((x) => x.pumps);
      const adj = safe.length ? safe.reduce((a, c) => a + c, 0) / safe.length : 3;
      const bursts = log.current.filter((x) => x.burst).length;
      const risk = Math.round(Math.max(8, Math.min(96, (adj / 12) * 50)));
      let afterBurst = "";
      const ab: number[] = [];
      log.current.forEach((x, i) => { if (x.burst && log.current[i + 1]) ab.push(log.current[i + 1].pumps - x.pumps); });
      if (ab.length) { const m = ab.reduce((a, c) => a + c, 0) / ab.length; afterBurst = m > 2 ? " Partlayışdan sonra daha da risk etdi (itkini qaytarmaq meyli)." : m < -3 ? " Partlayışdan sonra xeyli ehtiyatlı oldu." : ""; }
      onComplete({
        id: "bart", signals: { t_risk: risk, t_selfcontrol: Math.round(Math.max(20, 75 - bursts * 7)) },
        notes: [`Uğurlu balonlarda orta ${adj.toFixed(1)} dəfə şişirdi; ${bursts} balon partladı.${afterBurst}`],
        raw: { log: log.current }, durationMs: Date.now() - t0.current,
      });
      return;
    }
    setN(log.current.length + 1); setPumps(0); setBurst(false); limit.current = newLimit();
  };

  const pump = () => {
    if (burst) return;
    const p = pumps + 1;
    if (p >= limit.current) { setBurst(true); setPumps(p); window.setTimeout(() => next(p, true), 900); return; }
    setPumps(p);
  };
  const collect = () => { if (burst || pumps === 0) return; setBank(bank + pumps); next(pumps, false); };

  return (
    <div className="fade-up mx-auto max-w-sm text-center">
      <p className="mb-1 text-sm font-bold text-violet-500">Balon {n} / {total}</p>
      <p className="text-lg font-semibold">Hər şişirmə +1 💰. Amma balon istənilən an partlaya bilər!</p>
      <div className="flex h-64 items-center justify-center">
        <div style={{ fontSize: burst ? 120 : 50 + pumps * 5, transition: "font-size .12s" }}>{burst ? "💥" : "🎈"}</div>
      </div>
      <p className="mb-3 font-bold">Bu balonda: {burst ? 0 : pumps} 💰 · Yığılan: {bank} 💰</p>
      <div className="flex justify-center gap-3">
        <button className="btn btn-primary" onClick={pump} disabled={burst}>💨 Şişir</button>
        <button className="btn btn-ghost" onClick={collect} disabled={burst || pumps === 0}>💰 Topla</button>
      </div>
    </div>
  );
}
