import Link from "next/link";
import SetupForm from "@/components/SetupForm";

export default function Page() {
  return (
    <main className="px-4 py-10">
      <div className="mb-6 flex justify-center gap-6 text-sm font-bold text-violet-600">
        <Link href="/">← Ana səhifə</Link><Link href="/klientler">📂 Klientlər</Link><Link href="/nefes">🌬️ Sakitləşmə</Link>
      </div>
      <h1 className="mb-2 text-center text-3xl font-extrabold">Seans rejimi 🛋️</h1>
      <p className="mx-auto mb-8 max-w-xl text-center text-slate-600">Mütəxəssis üçün: söz tələb etməyən oyunlar, canlı müşahidə qeydləri, klient üzrə seanslararası müqayisə və seans xəritəsi.</p>
      <SetupForm mode="session" />
    </main>
  );
}
