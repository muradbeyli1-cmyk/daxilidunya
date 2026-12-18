"use client";
import { useState } from "react";
import type { GameProps, Signals } from "@/lib/types";
import { avgSignals } from "@/lib/util";

interface Opt { e: string; l: string; m: string; s: Signals }
const STEPS: { q: string; intro: string; opts: Opt[] }[] = [
  { q: "Yol", intro: "Sehrli meşəyə girirsən. Qarşında hansı yol açılır?", opts: [
    { e: "🛣️", l: "Geniş düz yol", m: "aydın plan və qaydaya güvənmə", s: { t_conscientiousness: 62, t_openness: 42 } },
    { e: "🌀", l: "Dolaşıq dar cığır", m: "kəşf və yaradıcı yol axtarışı", s: { t_openness: 70, t_creativity: 62 } },
    { e: "🌑", l: "Qaranlıq yol", m: "gələcəyə qarşı qeyri-müəyyənlik hissi", s: { t_stress: 66, t_optimism: 38 } },
    { e: "☀️", l: "İşıqlı yol", m: "ümidli və açıq baxış", s: { t_optimism: 76, t_stress: 32 } },
  ] },
  { q: "Açar", intro: "Yolda bir açar tapırsan. O necə görünür?", opts: [
    { e: "🗝️", l: "Qızıl açar", m: "öz potensialına inam", s: { t_optimism: 68, t_resilience: 62 } },
    { e: "🔑", l: "Paslı açar", m: "açılmamış köhnə mövzu hissi", s: { p_neglect: 55, t_stress: 58 } },
    { e: "🧷", l: "Çox kiçik açar", m: "həssas, diqqətlə saxlanan daxili sirr", s: { t_sensitivity: 60, t_closeness: 44 } },
    { e: "🏋️", l: "Çox ağır açar", m: "məsuliyyət yükü və öhdəlik hissi", s: { p_pressure: 58, p_earlyresp: 56 } },
  ] },
  { q: "Heyvan", intro: "Qarşına böyük bir ayı çıxır. Nə edirsən?", opts: [
    { e: "🏃", l: "Qaçıram", m: "qarşıdurmadan qaçma", s: { t_agreeableness: 60, t_stress: 64, t_resilience: 42 } },
    { e: "🗣️", l: "Danışıb sakitləşdirirəm", m: "dialoq və sülh yolu", s: { t_resilience: 68, t_agreeableness: 66 } },
    { e: "🧍", l: "Dayanıb gözləyirəm", m: "soyuqqanlılıq və nəzarət", s: { t_selfcontrol: 70, t_resilience: 62 } },
    { e: "🤗", l: "Yaxınlaşıb dostlaşıram", m: "etibar və cəsarət", s: { t_openness: 66, t_trust: 72, t_risk: 60 } },
    { e: "⚔️", l: "Mübarizə edirəm", m: "güc və müdafiə refleksi", s: { t_agreeableness: 30, t_risk: 70, t_selfcontrol: 40 } },
  ] },
  { q: "Fincan", intro: "Bir ağacın altında fincan tapırsan. İçində nə var?", opts: [
    { e: "🥛", l: "Dolu təmiz su", m: "daxili doyum hissi", s: { t_stress: 32, p_neglect: 14 } },
    { e: "🫗", l: "Boş fincan", m: "emosional boşluq, dəstəyə ehtiyac", s: { p_neglect: 66, t_closeness: 42 } },
    { e: "🍵", l: "İsti çay", m: "qayğı və isti münasibət ehtiyacı", s: { t_closeness: 68 } },
    { e: "🫧", l: "Bulanıq su", m: "çaşqınlıq və qərarsızlıq", s: { t_stress: 64, f_indecision: 64 } },
  ] },
  { q: "Divar", intro: "Qarşında hündür bir divar var. Necə keçirsən?", opts: [
    { e: "🧗", l: "Dırmanıram", m: "israrlılıq", s: { t_resilience: 72, t_risk: 60 } },
    { e: "🚶", l: "Dolanıb keçirəm", m: "yaradıcı həll", s: { t_creativity: 64, t_openness: 60 } },
    { e: "🔍", l: "Qapı axtarıram", m: "analitik yanaşma", s: { t_conscientiousness: 66, t_logic: 62 } },
    { e: "↩️", l: "Geri qayıdıram", m: "çətinlikdən geri çəkilmə", s: { t_resilience: 38, p_overprotect: 50 } },
    { e: "🙋", l: "Kömək çağırıram", m: "dəstək istəyə bilmə", s: { t_closeness: 66, t_trust: 66 } },
  ] },
  { q: "Ev", intro: "Uzaqda bir ev görünür. O necədir?", opts: [
    { e: "🏡", l: "İşığı yanır, qapısı açıq", m: "qəbul olunma gözləntisi", s: { t_closeness: 72, t_trust: 66 } },
    { e: "🔐", l: "Qapalı, girə bilmirəm", m: "kənarda qalma hissi", s: { p_rejection: 64, t_closeness: 38 } },
    { e: "🏚️", l: "Boş və tərk edilmiş", m: "itki və boşluq izləri", s: { p_loss: 68, p_neglect: 62 } },
    { e: "🏰", l: "Hündür hasarlı", m: "qorunma ehtiyacı və etibarsızlıq", s: { p_overprotect: 64, t_trust: 38 } },
  ] },
  { q: "Göl", intro: "Meşənin sonunda göl var. Suya baxanda nə görürsən?", opts: [
    { e: "🙂", l: "Özümü aydın görürəm", m: "özünü tanıma", s: { t_resilience: 66, t_optimism: 62 } },
    { e: "👤", l: "Başqasının üzünü görürəm", m: "başqalarına uyğunlaşma, öz kimliyini axtarma", s: { p_rejection: 56, t_sensitivity: 60 } },
    { e: "🌫️", l: "Bulanıq, tanımıram", m: "kimlik qarışıqlığı", s: { f_indecision: 66, t_stress: 58 } },
    { e: "⬛", l: "Heç nə görmürəm", m: "hisslərdən ayrılma", s: { p_neglect: 58, t_sensitivity: 56 } },
  ] },
];

export default function Forest({ onComplete }: GameProps) {
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<Opt[]>([]);
  const t0 = useState(() => Date.now())[0];
  const step = STEPS[i];

  const pick = (o: Opt) => {
    const np = [...picks, o];
    if (i + 1 < STEPS.length) { setPicks(np); setI(i + 1); return; }
    onComplete({
      id: "forest", signals: avgSignals(np.map((p) => p.s)),
      notes: np.map((p, k) => `${STEPS[k].q}: ${p.l} — ${p.m}.`),
      raw: { picks: np.map((p) => p.l) }, durationMs: Date.now() - t0,
    });
  };
  return (
    <div className="fade-up mx-auto max-w-2xl rounded-3xl bg-gradient-to-b from-emerald-100 via-emerald-50 to-white p-5 text-center">
      <div className="mb-3 flex justify-center gap-1">{STEPS.map((_, k) => <span key={k} className={`h-2 w-8 rounded-full ${k <= i ? "bg-emerald-500" : "bg-emerald-200"}`} />)}</div>
      <p className="mb-4 text-xl font-bold">🌲 {step.intro}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {step.opts.map((o) => (
          <button key={o.l} className="choice" onClick={() => pick(o)}>
            <div className="text-4xl">{o.e}</div><div className="mt-1 text-sm font-semibold">{o.l}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
