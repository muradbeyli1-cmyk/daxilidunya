"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { GameProps } from "@/lib/types";
import { shuffle } from "@/lib/util";

export default function GoNoGo({ age, onComplete }: GameProps) {
  const N = age === "7-9" ? 24 : 36;
  const trials = useMemo(() => shuffle([...Array(Math.round(N * 0.7)).fill(true), ...Array(N - Math.round(N * 0.7)).fill(false)]) as boolean[], [N]);
  const [idx, setIdx] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [fb, setFb] = useState<"" | "good" | "bad">("");
  const rec = useRef<{ go: boolean; resp: boolean; rt: number }[]>([]);
  const cur = useRef({ resp: false, rt: 0, shown: 0 });
  const done = useRef(false);
  const t0 = useRef(Date.now());
  const cb = useRef(onComplete);
  cb.current = onComplete;

  useEffect(() => {
    if (idx < 0) return;
    if (idx >= N) {
      if (done.current) return;
      done.current = true;
      const r = rec.current;
      const go = r.filter((x) => x.go), ng = r.filter((x) => !x.go);
      const commission = ng.filter((x) => x.resp).length / Math.max(1, ng.length);
      const omission = go.filter((x) => !x.resp).length / Math.max(1, go.length);
      const rts = go.filter((x) => x.resp).map((x) => x.rt);
      const mean = rts.reduce((a, b) => a + b, 0) / Math.max(1, rts.length);
      const sd = Math.sqrt(rts.reduce((a, b) => a + (b - mean) ** 2, 0) / Math.max(1, rts.length));
      const cv = mean ? sd / mean : 0;
      const selfc = Math.round(Math.max(5, Math.min(96, 95 - commission * 120)));
      const att = Math.round(Math.max(5, Math.min(96, 95 - omission * 150 - Math.max(0, cv - 0.25) * 100)));
      cb.current({
        id: "gonogo", signals: { t_selfcontrol: selfc, t_attention: att },
        notes: [`Bombaya səhvən toxunma: ${(commission * 100).toFixed(0)}% (impuls nəzarətini göstərir).`, `Ulduzları qaçırma: ${(omission * 100).toFixed(0)}%; orta reaksiya ${Math.round(mean)} ms.`],
        raw: { commission, omission, meanRt: Math.round(mean), cv: +cv.toFixed(2) }, durationMs: Date.now() - t0.current,
      });
      return;
    }
    cur.current = { resp: false, rt: 0, shown: performance.now() };
    setFb(""); setVisible(true);
    const t1 = window.setTimeout(() => {
      rec.current.push({ go: trials[idx], resp: cur.current.resp, rt: cur.current.rt });
      setVisible(false);
    }, 900);
    const t2 = window.setTimeout(() => setIdx((i) => i + 1), 1250 + Math.random() * 350);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [idx, N, trials]);

  const tap = () => {
    if (idx < 0 || !visible || cur.current.resp) return;
    cur.current.resp = true;
    cur.current.rt = performance.now() - cur.current.shown;
    setFb(trials[idx] ? "good" : "bad");
  };

  return (
    <div className="fade-up mx-auto max-w-sm text-center">
      {idx < 0 ? (
        <>
          <p className="mb-4 text-lg font-semibold">⭐ görəndə tez toxun. 💣 görəndə <b>toxunma</b>!</p>
          <button className="btn btn-primary" onClick={() => setIdx(0)}>Başla</button>
        </>
      ) : (
        <>
          <p className="mb-2 text-sm font-bold text-violet-500">{Math.min(idx + 1, N)} / {N}</p>
          <button onPointerDown={tap} className="mx-auto flex h-64 w-64 items-center justify-center rounded-[2.5rem] bg-white text-8xl shadow-inner select-none"
            style={{ outline: fb === "good" ? "6px solid #22c55e" : fb === "bad" ? "6px solid #ef4444" : "none" }}>
            {visible ? (trials[idx] ? "⭐" : "💣") : ""}
          </button>
        </>
      )}
    </div>
  );
}
