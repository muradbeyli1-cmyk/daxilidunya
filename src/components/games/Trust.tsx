"use client";
import { useState } from "react";
import type { GameProps, Signals } from "@/lib/types";

const RETURN = [0.5, 0.5, 0, 0.4, 0.4];
const OFFERS = [5, 3, 1];

export default function Trust({ onComplete }: GameProps) {
  const [phase, setPhase] = useState<"trust" | "ult">("trust");
  const [r, setR] = useState(0);
  const [amt, setAmt] = useState(5);
  const [sent, setSent] = useState<number[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [u, setU] = useState(0);
  const [acc, setAcc] = useState<boolean[]>([]);
  const t0 = useState(() => Date.now())[0];

  const send = () => {
    const back = Math.round(amt * 3 * RETURN[r]);
    setSent([...sent, amt]);
    setMsg(amt === 0 ? "Heç nə göndərmədin. Rəfiq heç nə ala bilmədi." : back === 0 ? `😞 Göndərdiyin ${amt} 💎 üçləndi (${amt * 3}), amma Rəfiq <b>heç nə qaytarmadı</b>.` : `Göndərdiyin ${amt} 💎 üçləndi (${amt * 3}). Rəfiq sənə ${back} 💎 qaytardı.`);
  };
  const nextRound = () => {
    setMsg(null);
    if (r + 1 < RETURN.length) { setR(r + 1); setAmt(5); } else setPhase("ult");
  };

  const decide = (a: boolean) => {
    const na = [...acc, a];
    if (u + 1 < OFFERS.length) { setAcc(na); setU(u + 1); return; }
    const s = sent;
    const early = (s[0] + s[1]) / 2;
    const sig: Signals = {};
    sig.t_trust = Math.round(Math.max(10, Math.min(95, early * 6 + s[4] * 4 + 8)));
    const notes = [`Etibar mərhələsində göndərdiyi məbləğlər: ${s.join(" → ")} (maks. 10). Üçüncü raundda partnyor etibarı pozdu.`];
    if (s[3] <= early * 0.4 && s[4] <= early * 0.4) { sig.t_closeness = 40; sig.f_isolation = 62; notes.push("Xəyanətdən sonra etibarı kəskin azaltdı və bərpa etmədi — qorunma refleksi güclüdür."); }
    else if (s[4] >= early * 0.75) { sig.t_resilience = 68; notes.push("Xəyanətdən sonra etibarı tədricən bərpa etdi — bağışlama və yenidən cəhd etmə qabiliyyəti."); }
    else { sig.t_resilience = 52; notes.push("Xəyanətdən sonra ehtiyatlı oldu, amma əlaqəni tam kəsmədi."); }
    const rej = [!na[1], !na[2]].filter(Boolean).length;
    sig.t_agreeableness = rej === 2 ? 42 : rej === 1 ? 54 : 66;
    if (rej === 2) sig.t_sensitivity = 62;
    notes.push(`Ədalətsiz təkliflərdən ${rej}-ni rədd etdi — ${rej === 2 ? "ədalətsizliyə qarşı kəskin reaksiya" : rej === 1 ? "balanslı ədalət hissi" : "razılaşmaya və münaqişədən qaçmağa meyl"}.`);
    onComplete({ id: "trust", signals: sig, notes, raw: { sent: s, ultimatum: na }, durationMs: Date.now() - t0 });
  };

  if (phase === "ult") {
    return (
      <div className="fade-up mx-auto max-w-md text-center">
        <p className="mb-1 text-sm font-bold text-violet-500">Bölüşdürmə {u + 1} / {OFFERS.length}</p>
        <p className="mb-4 text-lg font-semibold">Rəfiq 10 💎 bölür. O, özünə {10 - OFFERS[u]}, sənə <b>{OFFERS[u]}</b> 💎 təklif edir. Qəbul etsən, hər kəs payını alır. Rədd etsən, <b>heç kim heç nə almır</b>.</p>
        <div className="grid grid-cols-2 gap-3">
          <button className="choice py-6 text-lg font-bold" onClick={() => decide(true)}>✅ Qəbul</button>
          <button className="choice py-6 text-lg font-bold" onClick={() => decide(false)}>🚫 Rədd</button>
        </div>
      </div>
    );
  }
  return (
    <div className="fade-up mx-auto max-w-md text-center">
      <p className="mb-1 text-sm font-bold text-violet-500">Raund {r + 1} / {RETURN.length}</p>
      <p className="mb-4 text-lg font-semibold">Sənin 10 💎-in var. Rəfiqə nə qədər göndərmək istəyirsən? Göndərdiyin hər şey <b>3 qat</b> olur və Rəfiq istədiyi qədərini sənə qaytara bilər.</p>
      {msg ? (
        <>
          <p className="my-6 rounded-2xl bg-violet-50 p-4 text-lg" dangerouslySetInnerHTML={{ __html: msg }} />
          <button className="btn btn-primary" onClick={nextRound}>Davam →</button>
        </>
      ) : (
        <>
          <div className="text-5xl font-extrabold">{amt} 💎</div>
          <input type="range" min={0} max={10} value={amt} onChange={(e) => setAmt(+e.target.value)} className="my-4 w-full" />
          <button className="btn btn-primary" onClick={send}>Göndər</button>
        </>
      )}
    </div>
  );
}
