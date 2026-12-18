"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ageGroupOf, AGE_LABEL, calcAge, isValidDate } from "@/lib/age";
import { gamesFor } from "@/lib/games-meta";
import type { Setup } from "@/lib/types";

const MONTHS = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "İyun", "İyul", "Avqust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"];
const pad = (n: number) => String(n).padStart(2, "0");

export default function SetupForm({ mode }: { mode: "self" | "session" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [clientCode, setClientCode] = useState("");
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [preset, setPreset] = useState<"quick" | "full">("quick");
  const [nonVerbal, setNonVerbal] = useState(false);
  const [note, setNote] = useState("");
  const [custom, setCustom] = useState<string[] | null>(null);
  const [err, setErr] = useState("");

  const date = day && month && year.length === 4 ? `${year}-${pad(+month)}-${pad(+day)}` : "";
  const valid = date && isValidDate(date);
  const age = valid ? calcAge(date) : null;
  const group = age !== null && age >= 7 && age < 110 ? ageGroupOf(age) : null;

  const available = useMemo(() => (group ? gamesFor(group, { nonVerbal }) : []), [group, nonVerbal]);
  const defaults = useMemo(() => (group ? gamesFor(group, { nonVerbal, preset: mode === "self" ? preset : "full" }).map((g) => g.id) : []), [group, nonVerbal, preset, mode]);
  const selected = (custom ?? defaults).filter((id) => available.some((g) => g.id === id));
  const minutes = available.filter((g) => selected.includes(g.id)).reduce((s, g) => s + g.minutes, 0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setErr("Zəhmət olmasa adı daxil edin.");
    if (!valid) return setErr("Doğum tarixini (gün, ay, il) düzgün daxil edin.");
    if (!group) return setErr("Proqram 7 yaşdan yuxarı üçün nəzərdə tutulub.");
    if (mode === "session" && !clientCode.trim()) return setErr("Klient kodu (məsələn: K-014) daxil edin.");
    if (selected.length === 0) return setErr("Ən azı bir oyun seçin.");
    const setup: Setup = { name: name.trim(), birthDate: date, mode, clientCode: clientCode.trim() || undefined, nonVerbal, games: selected, sessionNote: note || undefined };
    sessionStorage.setItem("psy_setup", JSON.stringify(setup));
    router.push("/oyun");
  };

  const input = "w-full rounded-2xl border-2 border-violet-100 bg-white px-4 py-3 outline-none focus:border-violet-400";
  return (
    <form onSubmit={submit} className="card mx-auto max-w-2xl space-y-5 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="mb-1 block text-sm font-bold">{mode === "session" ? "Klientin adı / ləqəbi" : "Adın"}</span>
          <input className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ad" /></label>
        {mode === "session" && (
          <label className="block"><span className="mb-1 block text-sm font-bold">Klient kodu</span>
            <input className={input} value={clientCode} onChange={(e) => setClientCode(e.target.value)} placeholder="K-014" /></label>
        )}
      </div>
      <div>
        <span className="mb-1 block text-sm font-bold">Doğum tarixi</span>
        <div className="grid grid-cols-3 gap-3">
          <select className={input} value={day} onChange={(e) => setDay(e.target.value)} aria-label="Gün"><option value="">Gün</option>{Array.from({ length: 31 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select>
          <select className={input} value={month} onChange={(e) => setMonth(e.target.value)} aria-label="Ay"><option value="">Ay</option>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select>
          <input className={input} inputMode="numeric" maxLength={4} value={year} onChange={(e) => setYear(e.target.value.replace(/\D/g, ""))} placeholder="İl (məs. 1998)" aria-label="İl" />
        </div>
        {group && <p className="mt-2 text-sm font-semibold text-violet-600">✔ Yaş qrupu: {AGE_LABEL[group]} — oyunlar bu yaşa uyğunlaşdırılacaq.</p>}
        {age !== null && age < 7 && <p className="mt-2 text-sm font-semibold text-rose-600">Proqram 7 yaşdan yuxarı üçündür.</p>}
      </div>

      {mode === "self" ? (
        <div>
          <span className="mb-2 block text-sm font-bold">Səyahətin uzunluğu</span>
          <div className="grid gap-3 sm:grid-cols-2">
            {([["quick", "⚡ Qısa səyahət", "7 əsas oyun · ~20 dəqiqə"], ["full", "🌍 Tam səyahət", "Bütün oyunlar · ən dərin analiz"]] as const).map(([k, t, d]) => (
              <button type="button" key={k} onClick={() => { setPreset(k); setCustom(null); }} className={`choice text-left ${preset === k ? "selected" : ""}`}>
                <div className="font-extrabold">{t}</div><div className="text-sm text-slate-600">{d}</div></button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-violet-50 p-4">
            <input type="checkbox" className="mt-1 h-5 w-5" checked={nonVerbal} onChange={(e) => { setNonVerbal(e.target.checked); setCustom(null); }} />
            <span><b>Danışmayan / söz tələb etməyən rejim</b><br /><span className="text-sm text-slate-600">Yalnız toxunma, rəng, şəkil və rəsm əsaslı oyunlar. Pasiyentin danışması və ya oxuması vacib deyil.</span></span>
          </label>
          <div>
            <span className="mb-2 block text-sm font-bold">Seansın oyunları ({selected.length} oyun · ~{minutes} dəq)</span>
            {!group ? <p className="text-sm text-slate-500">Əvvəlcə doğum tarixini daxil edin.</p> : (
              <div className="grid gap-2 sm:grid-cols-2">
                {available.map((g) => {
                  const on = selected.includes(g.id);
                  return (
                    <label key={g.id} className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 ${on ? "border-violet-500 bg-violet-50" : "border-violet-100 bg-white"}`}>
                      <input type="checkbox" checked={on} onChange={() => setCustom(on ? selected.filter((x) => x !== g.id) : [...selected, g.id])} />
                      <span className="text-2xl">{g.emoji}</span><span className="text-sm font-bold">{g.title}<br /><span className="font-normal text-slate-500">{g.focus}</span></span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
          <label className="block"><span className="mb-1 block text-sm font-bold">Seans qeydi / məqsəd (ixtiyari)</span>
            <textarea className={input} rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Məs.: ilk tanışlıq, sosial qaçınma, travma sonrası stabilləşmə..." /></label>
        </>
      )}

      {err && <p className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{err}</p>}
      <button className="btn btn-primary w-full text-lg">Oyunlara başla →</button>
      <p className="text-center text-xs text-slate-500">Nəticələr klinik diaqnoz deyil — özünütanıma və söhbət üçün istiqamətverici xəritədir.</p>
    </form>
  );
}
