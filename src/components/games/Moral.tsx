"use client";
import { useState } from "react";
import type { GameProps, Signals } from "@/lib/types";
import { avgSignals } from "@/lib/util";

interface Opt { l: string; s: Signals }
const D: { q: string; o: Opt[] }[] = [
  { q: "🚋 Idarəsiz qatar 5 nəfərə doğru gedir. Qolu çəksən, qatar başqa yola keçir və orada 1 nəfər var. Nə edərsən?", o: [
    { l: "Qolu çəkərəm — az itki daha yaxşıdır", s: { t_moral: 66, t_selfcontrol: 62, t_agreeableness: 46 } },
    { l: "Heç nə etmərəm — bu, mənim məsuliyyətim deyil", s: { t_moral: 44, t_risk: 30 } },
    { l: "Qışqırıb insanları xəbərdar etməyə çalışaram", s: { t_agreeableness: 70, t_moral: 60 } },
  ] },
  { q: "💊 Bir insanın anası ağır xəstədir. Dərman var, amma aptek çox bahalı satır və ona pul çatmır. O, nə etməlidir?", o: [
    { l: "Dərmanı oğurlamalıdır — həyat qaydalardan vacibdir", s: { t_moral: 62, t_agreeableness: 66, t_conscientiousness: 34 } },
    { l: "Pul toplamağa çalışmalı, oğurlamamalıdır", s: { t_conscientiousness: 72, t_moral: 58 } },
    { l: "Aptekçini razı salmağa çalışmalıdır", s: { t_agreeableness: 66, t_openness: 58, t_moral: 64 } },
  ] },
  { q: "🤫 Ən yaxın dostun yoxlamada/yarışda fırıldaq çevirdi və bunu yalnız sən bilirsən.", o: [
    { l: "Müəllimə/rəhbərə deyərəm", s: { t_conscientiousness: 72, t_closeness: 42, t_moral: 62 } },
    { l: "Dostumla təkbaşına danışaram", s: { t_agreeableness: 70, t_trust: 62, t_moral: 66 } },
    { l: "Heç nə demərəm", s: { t_closeness: 62, t_moral: 40, t_agreeableness: 54 } },
  ] },
  { q: "👛 Küçədə içində pul və sənədlər olan pulqabı tapdın.", o: [
    { l: "Sahibini tapıb qaytararam", s: { t_moral: 78, t_agreeableness: 66 } },
    { l: "Polisə/təhlükəsizlik xidmətinə təhvil verərəm", s: { t_conscientiousness: 70, t_moral: 66 } },
    { l: "Pulun bir hissəsini götürüb qalanını qaytararam", s: { t_moral: 30, t_risk: 62 } },
  ] },
];

export default function Moral({ onComplete }: GameProps) {
  const [i, setI] = useState(0);
  const [p, setP] = useState<Opt[]>([]);
  const t0 = useState(() => Date.now())[0];
  const pick = (o: Opt) => {
    const np = [...p, o];
    if (i + 1 < D.length) { setP(np); setI(i + 1); return; }
    onComplete({ id: "moral", signals: avgSignals(np.map((x) => x.s)), notes: np.map((x, k) => `Dilemma ${k + 1}: «${x.l}»`), raw: { picks: np.map((x) => x.l) }, durationMs: Date.now() - t0 });
  };
  return (
    <div className="fade-up mx-auto max-w-xl text-center">
      <p className="mb-1 text-sm font-bold text-violet-500">{i + 1} / {D.length}</p>
      <p className="mb-5 rounded-2xl bg-white p-4 text-lg font-semibold shadow-inner">{D[i].q}</p>
      <div className="space-y-3">
        {D[i].o.map((o) => <button key={o.l} className="choice w-full font-semibold" onClick={() => pick(o)}>{o.l}</button>)}
      </div>
    </div>
  );
}
