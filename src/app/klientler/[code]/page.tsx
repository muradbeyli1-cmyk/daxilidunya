import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { assessments } from "@/db/schema";
import { rowToInput } from "@/lib/rows";
import { buildProfile, rankFuture } from "@/lib/profile";
import { FUTURE_TEXT, TRAIT_TEXT } from "@/lib/content";
import type { Trait } from "@/lib/signals";

export const dynamic = "force-dynamic";

const KEYS: Trait[] = ["stress", "optimism", "resilience", "closeness", "trust", "sensitivity", "attention", "selfcontrol", "logic", "memory"];

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const { code: raw } = await params;
  const code = decodeURIComponent(raw);
  const rows = await db.select().from(assessments).where(and(eq(assessments.clientCode, code), eq(assessments.mode, "session"))).orderBy(asc(assessments.createdAt));
  if (rows.length === 0) notFound();
  const items = rows.map((r) => { const inp = rowToInput(r); return { row: r, inp, prof: buildProfile(inp) }; });
  const fmt = (d: Date) => d.toLocaleDateString("az-AZ", { day: "numeric", month: "short" });
  const first = items[0], last = items[items.length - 1];
  const good = (k: Trait, delta: number) => (k === "stress" || k === "sensitivity" ? delta < 0 : delta > 0);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6 flex gap-6 text-sm font-bold text-violet-700"><Link href="/klientler">← Klientlər</Link><Link href="/seans">+ Yeni seans</Link></div>
      <h1 className="text-3xl font-extrabold">{first.row.name} <span className="rounded-full bg-violet-100 px-2 py-0.5 align-middle text-sm">{code}</span></h1>
      <p className="mb-6 text-slate-600">{items.length} seans · yaş qrupu {first.row.ageGroup}</p>

      <div className="card mb-6 overflow-x-auto p-5">
        <h2 className="mb-3 text-lg font-extrabold">Seanslararası dinamika</h2>
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead><tr className="border-b-2 border-violet-200"><th className="py-2">Ölçü</th>{items.map((it, i) => <th key={i} className="px-2">{fmt(it.row.createdAt)}</th>)}{items.length > 1 && <th className="px-2">Dəyişiklik</th>}</tr></thead>
          <tbody>
            {KEYS.map((k) => {
              const vals = items.map((it) => (it.prof.measured[k] ? it.prof.t[k] : null));
              const a = vals.find((v) => v !== null), b = [...vals].reverse().find((v) => v !== null);
              const delta = a != null && b != null ? b - a : 0;
              return (
                <tr key={k} className="border-b border-violet-100">
                  <td className="py-2 font-semibold">{TRAIT_TEXT[k].name}</td>
                  {vals.map((v, i) => <td key={i} className="px-2">{v ?? "—"}</td>)}
                  {items.length > 1 && <td className={`px-2 font-bold ${Math.abs(delta) < 5 ? "text-slate-400" : good(k, delta) ? "text-emerald-600" : "text-rose-600"}`}>{delta > 0 ? "▲" : delta < 0 ? "▼" : "•"} {Math.abs(delta)}</td>}
                </tr>
              );
            })}
          </tbody>
        </table>
        {items.length === 1 && <p className="mt-3 text-sm text-slate-500">Müqayisə üçün ən azı iki seans lazımdır. Eyni klientlə yenidən eyni kodla seans keçirin.</p>}
      </div>

      <h2 className="mb-3 text-lg font-extrabold">Seanslar</h2>
      <div className="space-y-3">
        {[...items].reverse().map((it) => (
          <div key={it.row.id} className="card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-extrabold">{fmt(it.row.createdAt)} · {it.inp.results.length} oyun {it.row.nonVerbal && <span className="ml-1 rounded-full bg-sky-100 px-2 py-0.5 text-xs">danışıqsız</span>}</div>
                <div className="text-sm text-slate-500">Ən diqqətli sahə: {FUTURE_TEXT[rankFuture(it.prof)[0].k].name}{it.row.sessionNote ? ` · Qeyd: ${it.row.sessionNote}` : ""}</div>
                {it.inp.observations.length > 0 && <div className="text-xs text-slate-500">{it.inp.observations.length} müşahidə qeydi</div>}
              </div>
              <Link href={`/hesabat/${it.row.id}`} className="btn btn-primary !py-2 text-sm">Hesabat →</Link>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs text-slate-500">Son seans ilə ilk seans arasındakı fərq: {fmt(first.row.createdAt)} → {fmt(last.row.createdAt)}. Rəqəmlər klinik qiymət deyil, oyun davranışının göstəricisidir.</p>
    </main>
  );
}
