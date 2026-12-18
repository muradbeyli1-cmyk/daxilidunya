"use client";
import { useState } from "react";
import type { GameProps, Signals } from "@/lib/types";
import { avgSignals } from "@/lib/util";

interface Obj { e: string; l: string; s: Signals }
const ROOMS: { key: "past" | "present" | "future"; title: string; sub: string; bg: string; items: Obj[] }[] = [
  { key: "past", title: "🕰️ Köhnə otaq", sub: "Tozlu bir otağa girdin. Səni özünə çəkən iki əşyanı seç.", bg: "from-amber-100 to-orange-50", items: [
    { e: "🧸", l: "Köhnə oyuncaq", s: { t_closeness: 62 } },
    { e: "🔒", l: "Kilidli qutu", s: { p_neglect: 70, t_sensitivity: 60 } },
    { e: "🕰️", l: "Dayanmış saat", s: { p_loss: 80 } },
    { e: "🖼️", l: "Üzü cızılmış şəkil", s: { p_conflict: 70, p_rejection: 58 } },
    { e: "🪑", l: "Boş stul", s: { p_loss: 70, p_neglect: 60 } },
    { e: "📚", l: "Ağır kitablar", s: { p_pressure: 80 } },
    { e: "🧳", l: "Yığılmış çamadan", s: { p_change: 82 } },
    { e: "🛡️", l: "Qalxan", s: { p_overprotect: 70, p_earlyresp: 60 } },
    { e: "🎭", l: "Maska", s: { p_rejection: 76 } },
    { e: "👕", l: "Böyük adamın paltarı", s: { p_earlyresp: 78 } },
  ] },
  { key: "present", title: "🌤️ Bu günkü otaq", sub: "İndi sənin yaşadığın otaqdasan. Hansı iki şey səni çəkir?", bg: "from-sky-100 to-indigo-50", items: [
    { e: "🕯️", l: "Sönməkdə olan şam", s: { t_stress: 72, t_resilience: 38 } },
    { e: "🪞", l: "Güzgü", s: { t_sensitivity: 60 } },
    { e: "📱", l: "Telefon", s: { t_closeness: 46 } },
    { e: "🌱", l: "Boy atan bitki", s: { t_resilience: 72, t_optimism: 66 } },
    { e: "⚖️", l: "Tərəzi", s: { f_indecision: 76 } },
    { e: "🧱", l: "Divar", s: { t_closeness: 34, f_isolation: 74 } },
    { e: "☕", l: "İsti fincan", s: { t_stress: 56 } },
    { e: "🎒", l: "Ağır çanta", s: { t_stress: 62, p_pressure: 56 } },
    { e: "🎧", l: "Qulaqlıq", s: { f_isolation: 62, t_closeness: 42 } },
    { e: "🎲", l: "Zər", s: { t_risk: 68 } },
  ] },
  { key: "future", title: "🌅 Gələcək qapısı", sub: "Qarşında qapı var. Arxasında səni gözləyən iki şeyi seç.", bg: "from-violet-100 to-pink-50", items: [
    { e: "🚪", l: "Açıq qapı", s: { t_optimism: 82, t_openness: 66 } },
    { e: "🌫️", l: "Duman", s: { f_indecision: 78, t_stress: 60 } },
    { e: "🌉", l: "Körpü", s: { t_resilience: 70, t_openness: 62 } },
    { e: "🗝️", l: "Açar", s: { t_optimism: 70, t_conscientiousness: 62 } },
    { e: "⛈️", l: "Fırtına", s: { t_optimism: 25, t_stress: 72, f_fear: 78 } },
    { e: "🚀", l: "Raket", s: { t_risk: 66, t_extraversion: 60, t_optimism: 75 } },
    { e: "🏠", l: "Kiçik isti ev", s: { t_closeness: 68, t_stress: 36 } },
    { e: "🧭", l: "Kompas", s: { t_conscientiousness: 66, f_indecision: 30 } },
    { e: "🪜", l: "Pilləkən", s: { t_conscientiousness: 64, t_optimism: 66 } },
    { e: "🌑", l: "Qaranlıq tunel", s: { t_optimism: 28, f_fear: 72 } },
  ] },
];
const PAST_KEYS = ["loss", "pressure", "neglect", "conflict", "overprotect", "change", "rejection", "earlyresp"];

export default function TimeRooms({ onComplete }: GameProps) {
  const [r, setR] = useState(0);
  const [sel, setSel] = useState<string[]>([]);
  const [all, setAll] = useState<Record<string, string[]>>({});
  const t0 = useState(() => Date.now())[0];
  const room = ROOMS[r];

  const next = () => {
    const na = { ...all, [room.key]: sel };
    if (r + 1 < ROOMS.length) { setAll(na); setR(r + 1); setSel([]); return; }
    const parts: Signals[] = [];
    const notes: string[] = [];
    const pastSig: Signals = {};
    for (const rm of ROOMS) {
      const chosen = rm.items.filter((o) => na[rm.key].includes(o.e));
      notes.push(`${rm.title.replace(/^\S+\s/, "")}: ${chosen.map((c) => c.l).join(", ")} seçdi.`);
      if (rm.key === "past") {
        for (const k of PAST_KEYS) {
          const vals = chosen.map((c) => c.s[`p_${k}`]).filter((v) => v !== undefined);
          pastSig[`p_${k}`] = vals.length ? Math.max(...vals) : 14;
        }
        parts.push(pastSig);
        chosen.forEach((c) => { for (const [k, v] of Object.entries(c.s)) if (!k.startsWith("p_")) parts.push({ [k]: v }); });
      } else chosen.forEach((c) => parts.push(c.s));
    }
    onComplete({ id: "timerooms", signals: avgSignals(parts), notes, raw: { picks: na }, durationMs: Date.now() - t0 });
  };

  return (
    <div className={`fade-up mx-auto max-w-2xl rounded-3xl bg-gradient-to-br p-5 text-center ${room.bg}`}>
      <h3 className="text-2xl font-extrabold">{room.title}</h3>
      <p className="mb-4 mt-1 font-semibold">{room.sub}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {room.items.map((o) => {
          const on = sel.includes(o.e);
          return (
            <button key={o.e} className={`choice ${on ? "selected" : ""}`} onClick={() => setSel(on ? sel.filter((x) => x !== o.e) : sel.length < 2 ? [...sel, o.e] : sel)}>
              <div className="text-4xl">{o.e}</div><div className="mt-1 text-xs font-semibold">{o.l}</div>
            </button>
          );
        })}
      </div>
      <button className="btn btn-primary mt-5" disabled={sel.length !== 2} onClick={next}>{r < 2 ? "Növbəti otaq →" : "Bitir ✓"}</button>
    </div>
  );
}
