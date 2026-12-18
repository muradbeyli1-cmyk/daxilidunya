import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { assessments } from "@/db/schema";
import { buildReport } from "@/lib/report";
import { rowToInput } from "@/lib/rows";
import ReportView from "@/components/ReportView";
import PrintButton from "@/components/PrintButton";

export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const [row] = await db.select().from(assessments).where(eq(assessments.id, id)).limit(1);
  if (!row) notFound();
  const { pages } = buildReport(rowToInput(row));
  return (
    <main className="px-3 py-6">
      <div className="no-print mx-auto mb-5 flex max-w-[820px] flex-wrap items-center justify-between gap-3">
        <Link href="/" className="text-sm font-bold text-violet-700">← Ana səhifə</Link>
        <div className="flex gap-2">
          {row.mode === "session" && row.clientCode && <Link href={`/klientler/${encodeURIComponent(row.clientCode)}`} className="btn btn-ghost !py-2 text-sm">📂 Klient qovluğu</Link>}
          <PrintButton />
        </div>
      </div>
      <ReportView pages={pages} />
    </main>
  );
}
