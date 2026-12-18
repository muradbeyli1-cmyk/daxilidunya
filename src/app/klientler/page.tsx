import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { assessments } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function Page() {
  const rows = await db.select({ id: assessments.id, name: assessments.name, code: assessments.clientCode, at: assessments.createdAt, ageGroup: assessments.ageGroup })
    .from(assessments).where(eq(assessments.mode, "session")).orderBy(desc(assessments.createdAt));
  const groups = new Map<string, typeof rows>();
  for (const r of rows) { const k = r.code ?? "—"; groups.set(k, [...(groups.get(k) ?? []), r]); }
  const fmt = (d: Date) => d.toLocaleDateString("az-AZ", { day: "numeric", month: "long" });
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6 flex gap-6 text-sm font-bold text-violet-700"><Link href="/">← Ana səhifə</Link><Link href="/seans">+ Yeni seans</Link></div>
      <h1 className="mb-6 text-3xl font-extrabold">📂 Klient qovluqları</h1>
      {groups.size === 0 && <div className="card p-8 text-center text-slate-600">Hələ seans yoxdur. <Link href="/seans" className="font-bold text-violet-700 underline">İlk seansı başlat</Link>.</div>}
      <div className="space-y-3">
        {[...groups.entries()].map(([code, list]) => (
          <Link key={code} href={`/klientler/${encodeURIComponent(code)}`} className="card block p-5 transition hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <div><div className="text-lg font-extrabold">{list[0].name} <span className="ml-2 rounded-full bg-violet-100 px-2 py-0.5 text-xs">{code}</span></div>
                <div className="text-sm text-slate-500">Yaş qrupu: {list[0].ageGroup} · Son seans: {fmt(list[0].at)}</div></div>
              <div className="rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-3 py-1 text-sm font-bold text-white">{list.length} seans</div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
