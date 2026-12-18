"use client";
import { useState } from "react";
import type { GameProps, Signals } from "@/lib/types";

// [A, B, signal key, high side, high value, low value]
const P: [string, string, string, "a" | "b", number, number][] = [
  ["Yeni insanlarla tanış olmaq", "Yaxın dostlarla sakit vaxt keçirmək", "t_extraversion", "a", 76, 28],
  ["Planı əvvəlcədən qurmaq", "Anın axınına uymaq", "t_conscientiousness", "a", 76, 28],
  ["Yeni, qəribə şeyləri sınamaq", "Tanış, sevdiyim şeylərə sadiq qalmaq", "t_openness", "a", 76, 28],
  ["Başqası kədərlənəndə mən də təsirlənirəm", "Başqasının kədərini kənardan başa düşürəm", "t_agreeableness", "a", 74, 36],
  ["Səhvim olanda uzun müddət düşünürəm", "Tez unudub davam edirəm", "t_sensitivity", "a", 76, 28],
  ["Problemi təkbaşıma həll etməyi sevirəm", "Problemdə kömək istəməyi sevirəm", "t_closeness", "b", 70, 38],
  ["Sakit yerdə təkliklə enerji toplayıram", "İnsanlar arasında enerji alıram", "t_extraversion", "b", 76, 28],
  ["Mükəmməl nəticə üçün çox vaxt sərf edirəm", "«Yaxşı olsun, bəs edər» deyirəm", "p_pressure", "a", 62, 22],
  ["Hirslənəndə içimdə saxlayıram", "Hirslənəndə dərhal deyirəm", "t_sensitivity", "a", 70, 34],
  ["Gələcək məni həyəcanlandırır", "Gələcək məni narahat edir", "t_optimism", "a", 78, 30],
  ["Qaydalar məni rahat edir", "Qaydalar məni sıxır", "t_conscientiousness", "a", 72, 30],
  ["Sirrimi çətin paylaşıram", "Sirrimi etibar etdiyim insana danışıram", "t_trust", "b", 72, 34],
  ["Başqalarının məndən nə gözlədiyini çox düşünürəm", "Başqalarının fikri məni az maraqlandırır", "p_pressure", "a", 64, 22],
];

export default function Quick({ onComplete }: GameProps) {
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<("a" | "b")[]>([]);
  const t0 = useState(() => Date.now())[0];
  const pick = (c: "a" | "b") => {
    const na = [...ans, c];
    if (i + 1 < P.length) { setAns(na); setI(i + 1); return; }
    const sum: Record<string, number[]> = {};
    na.forEach((a, k) => { const [, , key, hi, h, l] = P[k]; (sum[key] ??= []).push(a === hi ? h : l); });
    const sig: Signals = {};
    for (const [k, v] of Object.entries(sum)) sig[k] = Math.round(v.reduce((a, b) => a + b, 0) / v.length);
    onComplete({ id: "quick", signals: sig, notes: [`${P.length} cüt seçimdə ən çox seçilən istiqamətlər şəxsiyyət ölçülərinə əlavə edildi.`], raw: { answers: na }, durationMs: Date.now() - t0 });
  };
  return (
    <div className="fade-up mx-auto max-w-xl text-center">
      <p className="mb-1 text-sm font-bold text-violet-500">{i + 1} / {P.length}</p>
      <p className="mb-5 text-lg font-semibold">Hansı sənə daha yaxındır?</p>
      <div className="space-y-4">
        <button className="choice w-full py-6 text-lg font-semibold" onClick={() => pick("a")}>{P[i][0]}</button>
        <div className="text-sm font-bold text-slate-400">— və ya —</div>
        <button className="choice w-full py-6 text-lg font-semibold" onClick={() => pick("b")}>{P[i][1]}</button>
      </div>
    </div>
  );
}
