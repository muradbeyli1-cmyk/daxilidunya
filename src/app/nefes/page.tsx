import Link from "next/link";
import Breathing from "@/components/Breathing";

export default function Page() {
  return (
    <main className="mx-auto max-w-xl px-4 py-10 text-center">
      <Link href="/" className="text-sm font-bold text-violet-600">← Ana səhifə</Link>
      <h1 className="mt-4 text-3xl font-extrabold">🌬️ Sakitləşmə nəfəsi</h1>
      <p className="mt-2 text-slate-600">Seansın əvvəlində, oyunlar arasında və ya gərginlik anında istifadə edin.</p>
      <div className="card mt-6"><Breathing /></div>
    </main>
  );
}
