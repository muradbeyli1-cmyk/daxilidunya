"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GAMES } from "@/lib/games-meta";
import { GAME_COMPONENTS } from "@/components/games";
import Breathing from "@/components/Breathing";
import { ageGroupOf, calcAge } from "@/lib/age";
import type { GameResult, Observation, Setup } from "@/lib/types";

const TAGS = ["Tərəddüd etdi", "Gülümsədi", "Ağladı", "Əsəbiləşdi", "Qaçındı", "Diqqəti yayındı", "Tez qərar verdi", "Kömək istədi", "Susdu / donub qaldı", "Gərgin görünür", "Rahatdır"];

export default function PlayPage() {
  const router = useRouter();
  const [setup, setSetup] = useState<Setup | null>(null);
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"intro" | "play" | "saving">("intro");
  const [results, setResults] = useState<GameResult[]>([]);
  const [obs, setObs] = useState<Observation[]>([]);
  const [showObs, setShowObs] = useState(false);
  const [showBreath, setShowBreath] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const raw = sessionStorage.getItem("psy_setup");
    if (raw) setSetup(JSON.parse(raw));
    else router.replace("/");
  }, [router]);

  if (!setup) return <main className="p-10 text-center">Yüklənir...</main>;
  const age = ageGroupOf(calcAge(setup.birthDate));
  const list = setup.games.map((id) => GAMES.find((g) => g.id === id)!).filter(Boolean);
  const meta = list[idx];

  const save = async (final: GameResult[], finalObs: Observation[]) => {
    setPhase("saving");
    setError("");
    try {
      const res = await fetch("/api/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: setup.name, birthDate: setup.birthDate, mode: setup.mode, clientCode: setup.clientCode, nonVerbal: setup.nonVerbal, results: final, observations: finalObs, sessionNote: setup.sessionNote }),
      });
      if (!res.ok) throw new Error("save failed");
      const { id } = await res.json();
      sessionStorage.removeItem("psy_setup");
      router.push(`/hesabat/${id}`);
    } catch {
      setError("Nəticəni saxlamaq alınmadı. Yenidən cəhd edin.");
      setPhase("intro");
      setIdx(list.length);
    }
  };

  const advance = (final: GameResult[]) => {
    if (idx + 1 >= list.length) save(final, obs);
    else { setIdx(idx + 1); setPhase("intro"); }
  };
  const complete = (r: GameResult) => { const nr = [...results, r]; setResults(nr); advance(nr); };
  const skip = () => advance(results);

  const addObs = () => {
    if (!tags.length && !text.trim()) return;
    setObs([...obs, { game: meta?.title ?? "—", tags, text: text.trim(), at: new Date().toISOString() }]);
    setTags([]); setText(""); setShowObs(false);
  };

  if (phase === "saving") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="floaty text-7xl">🧠</div>
        <h1 className="text-2xl font-extrabold">Analiz hazırlanır...</h1>
        <p className="max-w-sm text-slate-600">Bütün cavablar birləşdirilir, xarakter xəritəsi, keçmiş izləri və gələcək ehtimalları hesablanır. Bu bir neçə saniyə çəkə bilər.</p>
      </main>
    );
  }
  if (idx >= list.length) {
    return <main className="p-10 text-center"><p>{error || "Oyun seçilməyib."}</p><button className="btn btn-primary mt-4" onClick={() => save(results, obs)}>Yenidən saxla</button> <Link href="/" className="btn btn-ghost mt-4">Ana səhifə</Link></main>;
  }

  const Game = GAME_COMPONENTS[meta.id];
  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-violet-100"><div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-pink-500 transition-all" style={{ width: `${(idx / list.length) * 100}%` }} /></div>
        <span className="text-sm font-bold text-violet-700">{idx + 1}/{list.length}</span>
        <button className="btn btn-ghost !px-3 !py-1.5 text-sm" onClick={() => setShowBreath(true)}>🌬️ Fasilə</button>
        {setup.mode === "session" && <button className="btn btn-ghost !px-3 !py-1.5 text-sm" onClick={() => setShowObs(true)}>📝 Qeyd</button>}
      </div>

      {phase === "intro" ? (
        <div className="card fade-up p-8 text-center">
          <div className="floaty text-7xl">{meta.emoji}</div>
          <h1 className="mt-3 text-3xl font-extrabold">{meta.title}</h1>
          <p className="mx-auto mt-2 max-w-md text-lg text-slate-600">{meta.desc}</p>
          <p className="mt-2 text-sm text-slate-400">≈ {meta.minutes} dəqiqə</p>
          <div className="mt-6 flex justify-center gap-3">
            <button className="btn btn-ghost" onClick={skip}>Keç</button>
            <button className="btn btn-primary" onClick={() => setPhase("play")}>Başla ▶</button>
          </div>
        </div>
      ) : (
        <div className="card p-4 sm:p-6">
          <Game key={meta.id} age={age} onComplete={complete} />
        </div>
      )}

      {showBreath && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/60 p-4">
          <div className="card max-w-md"><Breathing onClose={() => setShowBreath(false)} /></div>
        </div>
      )}
      {showObs && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-indigo-950/50 p-4 sm:items-center">
          <div className="card w-full max-w-lg space-y-3 p-5">
            <h2 className="text-lg font-extrabold">📝 Müşahidə — {meta?.title}</h2>
            <div className="flex flex-wrap gap-2">
              {TAGS.map((t) => <button key={t} onClick={() => setTags(tags.includes(t) ? tags.filter((x) => x !== t) : [...tags, t])} className={`rounded-full border-2 px-3 py-1 text-sm font-semibold ${tags.includes(t) ? "border-violet-600 bg-violet-100" : "border-violet-100 bg-white"}`}>{t}</button>)}
            </div>
            <textarea className="w-full rounded-2xl border-2 border-violet-100 p-3" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Əlavə qeyd..." />
            <div className="flex justify-end gap-2"><button className="btn btn-ghost" onClick={() => setShowObs(false)}>Bağla</button><button className="btn btn-primary" onClick={addObs}>Saxla</button></div>
            {obs.length > 0 && <p className="text-xs text-slate-500">Bu seansda {obs.length} qeyd saxlanıb.</p>}
          </div>
        </div>
      )}
    </main>
  );
}
