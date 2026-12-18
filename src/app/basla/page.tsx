import Link from "next/link";
import SetupForm from "@/components/SetupForm";

export default function Page() {
  return (
    <main className="px-4 py-10">
      <Link href="/" className="mb-6 block text-center text-sm font-bold text-violet-600">← Ana səhifə</Link>
      <h1 className="mb-2 text-center text-3xl font-extrabold">Özünü kəşf etməyə hazırsan? ✨</h1>
      <p className="mx-auto mb-8 max-w-lg text-center text-slate-600">Əvvəlcə səni tanıyaq. Sonra oyunlar başlayır — düzgün və ya yanlış cavab yoxdur, sadəcə ilk hiss etdiyini seç.</p>
      <SetupForm mode="self" />
    </main>
  );
}
