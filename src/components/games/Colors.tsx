"use client";
import { useState } from "react";
import type { GameProps, Signals } from "@/lib/types";
import { avgSignals } from "@/lib/util";

type Col = { id: string; name: string; hex: string; meaning: string; like: Signals; avoid: Signals };
const COLORS: Col[] = [
  { id: "blue", name: "Mavi", hex: "#2563eb", meaning: "sakitlik, bağlılıq və arxayınlıq ehtiyacı", like: { t_closeness: 70, t_stress: 38 }, avoid: { t_closeness: 36 } },
  { id: "green", name: "Yaşıl", hex: "#16a34a", meaning: "özünə hörmət, davamlılıq və öz iradəsinə söykənmə", like: { t_conscientiousness: 66, t_resilience: 66 }, avoid: { t_resilience: 38 } },
  { id: "red", name: "Qırmızı", hex: "#dc2626", meaning: "enerji, istək və fəal olmaq ehtiyacı", like: { t_extraversion: 68, t_risk: 62 }, avoid: { t_extraversion: 36, t_risk: 38 } },
  { id: "yellow", name: "Sarı", hex: "#facc15", meaning: "ümid, açıqlıq və yeni şeylərə can atma", like: { t_optimism: 76, t_openness: 68 }, avoid: { t_optimism: 36 } },
  { id: "violet", name: "Bənövşəyi", hex: "#7c3aed", meaning: "həssaslıq, xəyal və daxili dünyaya meyl", like: { t_sensitivity: 70, t_creativity: 72 }, avoid: { t_creativity: 40 } },
  { id: "brown", name: "Qəhvəyi", hex: "#92400e", meaning: "rahatlıq, təhlükəsizlik və köklərə bağlılıq ehtiyacı", like: { t_stress: 58, t_conscientiousness: 58 }, avoid: {} },
  { id: "grey", name: "Boz", hex: "#9ca3af", meaning: "geri çəkilmə, neytral qalma və özünü qorumaq istəyi", like: { t_extraversion: 34, t_stress: 62, t_optimism: 42 }, avoid: {} },
  { id: "black", name: "Qara", hex: "#111827", meaning: "etiraz, gizlətmə və ya içdə yığılmış gərginlik", like: { t_stress: 72, t_optimism: 36 }, avoid: { t_stress: 34 } },
];

const PAST_MAP: Record<string, Signals> = {
  red: { p_conflict: 78, p_rejection: 55 },
  black: { p_loss: 76, p_neglect: 55 },
  grey: { p_neglect: 70, p_loss: 50 },
  brown: { p_pressure: 62, p_earlyresp: 58 },
};
const PRESENT_MAP: Record<string, number> = { black: 80, grey: 68, red: 66, brown: 58, violet: 46, blue: 30, green: 28, yellow: 30 };
const FUTURE_MAP: Record<string, number> = { yellow: 86, green: 76, blue: 70, violet: 66, red: 62, brown: 46, grey: 30, black: 20 };

export default function Colors({ onComplete }: GameProps) {
  const [step, setStep] = useState(0);
  const [rank, setRank] = useState<string[]>([]);
  const [time, setTime] = useState<{ past?: string; present?: string; future?: string }>({});
  const t0 = useState(() => Date.now())[0];

  const finish = (t: typeof time) => {
    const parts: Signals[] = [];
    rank.slice(0, 2).forEach((id) => parts.push(COLORS.find((c) => c.id === id)!.like));
    rank.slice(-2).forEach((id) => parts.push(COLORS.find((c) => c.id === id)!.avoid));
    if (t.past && PAST_MAP[t.past]) parts.push(PAST_MAP[t.past]);
    if (t.present) parts.push({ t_stress: PRESENT_MAP[t.present] });
    if (t.future) parts.push({ t_optimism: FUTURE_MAP[t.future] });
    const nm = (id?: string) => COLORS.find((c) => c.id === id);
    const first = nm(rank[0])!;
    const last = nm(rank[7])!;
    onComplete({
      id: "colors",
      signals: avgSignals(parts),
      notes: [
        `Ən çox seçdiyi rəng: ${first.name} — ${first.meaning}.`,
        `Ən axırda qoyduğu rəng: ${last.name} — bu sahədən müvəqqəti uzaqlaşma və ya qaçma ola bilər (${last.meaning}).`,
        `Keçmişi ${nm(t.past)?.name}, bu günü ${nm(t.present)?.name}, gələcəyi ${nm(t.future)?.name} rəngi ilə ifadə etdi.`,
      ],
      raw: { rank, time: t },
      durationMs: Date.now() - t0,
    });
  };

  if (step === 0) {
    return (
      <div className="fade-up">
        <p className="mb-4 text-center text-lg font-semibold">Ən çox xoşuna gələn rəngdən başlayaraq hamısına sıra ilə toxun.</p>
        <div className="mx-auto grid max-w-xl grid-cols-4 gap-3">
          {COLORS.map((c) => {
            const idx = rank.indexOf(c.id);
            return (
              <button key={c.id} disabled={idx >= 0} onClick={() => setRank([...rank, c.id])}
                className="relative aspect-square rounded-2xl shadow-md transition hover:scale-105" style={{ background: c.hex, opacity: idx >= 0 ? 0.35 : 1 }} aria-label={c.name}>
                {idx >= 0 && <span className="absolute inset-0 flex items-center justify-center text-3xl font-black text-white drop-shadow">{idx + 1}</span>}
              </button>
            );
          })}
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <button className="btn btn-ghost" onClick={() => setRank([])} disabled={!rank.length}>Yenidən</button>
          <button className="btn btn-primary" disabled={rank.length < 8} onClick={() => setStep(1)}>Davam →</button>
        </div>
      </div>
    );
  }

  const rows: { key: "past" | "present" | "future"; label: string; emoji: string }[] = [
    { key: "past", label: "Keçmişim bu rəngdədir", emoji: "🕰️" },
    { key: "present", label: "Bu gün özümü bu rəngdə hiss edirəm", emoji: "🌤️" },
    { key: "future", label: "Gələcəyim bu rəngdədir", emoji: "🚀" },
  ];
  const ready = time.past && time.present && time.future;
  return (
    <div className="fade-up mx-auto max-w-xl space-y-5">
      {rows.map((r) => (
        <div key={r.key}>
          <p className="mb-2 font-bold">{r.emoji} {r.label}</p>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((c) => (
              <button key={c.id} onClick={() => setTime({ ...time, [r.key]: c.id })} aria-label={c.name}
                className="h-12 w-12 rounded-xl shadow transition hover:scale-110"
                style={{ background: c.hex, outline: time[r.key] === c.id ? "4px solid #7c3aed" : "none", outlineOffset: 2 }} />
            ))}
          </div>
        </div>
      ))}
      <div className="text-center">
        <button className="btn btn-primary" disabled={!ready} onClick={() => finish(time)}>Bitir ✓</button>
      </div>
    </div>
  );
}
