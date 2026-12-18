"use client";
import { useEffect, useRef, useState } from "react";
import type { AgeGroup, GameProps } from "@/lib/types";

const EXPECT: Record<AgeGroup, number> = { "7-9": 4, "10-12": 5, "13-17": 5.5, "18+": 6 };

export default function Memory({ age, onComplete }: GameProps) {
  const [len, setLen] = useState(age === "7-9" ? 2 : 3);
  const [phase, setPhase] = useState<"ready" | "show" | "input" | "ok" | "bad">("ready");
  const [lit, setLit] = useState<number | null>(null);
  const seq = useRef<number[]>([]);
  const pos = useRef(0);
  const strikes = useRef(0);
  const span = useRef(0);
  const timers = useRef<number[]>([]);
  const done = useRef(false);
  const t0 = useRef(Date.now());

  useEffect(() => () => { timers.current.forEach(clearTimeout); }, []);
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };

  const finish = () => {
    if (done.current) return;
    done.current = true;
    const s = span.current;
    const score = Math.max(5, Math.min(96, Math.round(50 + (s - EXPECT[age]) * 14)));
    onComplete({
      id: "memory", signals: { t_memory: score, t_attention: Math.round(40 + score * 0.25) },
      notes: [`İşıq ardıcıllığını ən çoxu ${s} xanalıq uzunluqda xatırladı (yaşa görə gözlənti ~${EXPECT[age]}).`],
      raw: { span: s }, durationMs: Date.now() - t0.current,
    });
  };

  const start = (n: number) => {
    seq.current = Array.from({ length: n }, () => Math.floor(Math.random() * 9));
    pos.current = 0;
    setPhase("show");
    seq.current.forEach((c, i) => {
      later(() => setLit(c), 600 + i * 800);
      later(() => setLit(null), 600 + i * 800 + 500);
    });
    later(() => setPhase("input"), 600 + n * 800);
  };

  const tap = (c: number) => {
    if (phase !== "input") return;
    setLit(c); later(() => setLit(null), 180);
    if (c === seq.current[pos.current]) {
      pos.current++;
      if (pos.current === seq.current.length) {
        span.current = Math.max(span.current, seq.current.length);
        setPhase("ok");
        if (seq.current.length >= 9) { later(finish, 700); return; }
        later(() => { setLen(seq.current.length + 1); start(seq.current.length + 1); }, 900);
      }
    } else {
      strikes.current++;
      setPhase("bad");
      if (strikes.current >= 2) { later(finish, 900); return; }
      later(() => start(seq.current.length), 1100);
    }
  };

  return (
    <div className="fade-up mx-auto max-w-sm text-center">
      <p className="mb-3 min-h-8 text-lg font-bold">
        {phase === "ready" && "Hazır olanda başla. İşıqlanan xanaları yadda saxla!"}
        {phase === "show" && "👀 Diqqətlə bax..."}
        {phase === "input" && "👆 İndi sən təkrar et!"}
        {phase === "ok" && "✅ Əla!"}
        {phase === "bad" && "❌ Səhv oldu, yenə cəhd edək"}
      </p>
      <div className="mx-auto grid w-72 grid-cols-3 gap-3">
        {Array.from({ length: 9 }, (_, c) => (
          <button key={c} onClick={() => tap(c)} className="aspect-square rounded-2xl shadow transition"
            style={{ background: lit === c ? "linear-gradient(135deg,#fde047,#f97316)" : "#ddd6fe", transform: lit === c ? "scale(1.08)" : "none" }} aria-label={`xana ${c + 1}`} />
        ))}
      </div>
      {phase === "ready" && <button className="btn btn-primary mt-6" onClick={() => start(len)}>Başla</button>}
      <p className="mt-4 text-sm text-slate-500">Uzunluq: {len}</p>
    </div>
  );
}
