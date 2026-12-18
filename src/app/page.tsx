import Link from "next/link";
import { GAMES } from "@/lib/games-meta";

const AGES = [
  { a: "7–9", t: "Kiçik kəşfiyyatçı", d: "Qısa, rəngli, toxunma əsaslı oyunlar", e: "🧸" },
  { a: "10–12", t: "Gənc tədqiqatçı", d: "Daha çox məntiq və hekayə seçimləri", e: "🧭" },
  { a: "13–17", t: "Yeniyetmə", d: "Kimlik, münasibət və qərar oyunları", e: "🎧" },
  { a: "18+", t: "Yetkin", d: "Dərin psixoloji və məntiq tapşırıqları", e: "🌿" },
];

export default function Home() {
  return (
    <main>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <div className="text-xl font-extrabold text-violet-800">🧠 Daxili Dünya</div>
        <nav className="flex gap-4 text-sm font-bold text-violet-700">
          <Link href="/seans">Seans rejimi</Link><Link href="/klientler">Klientlər</Link><Link href="/nefes">Sakitləşmə</Link>
        </nav>
      </header>

      <section className="mx-auto max-w-4xl px-5 pb-12 pt-8 text-center">
        <div className="floaty mb-4 text-7xl">🔮</div>
        <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
          Oyna, <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">özünü kəşf et</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
          Psixoloji və məntiq oyunları ilə xarakterin, keçmiş izlərin, bu günkü halın və gələcəkdə qarşılaşa biləcəyin vəziyyətlər ortaya çıxsın.
          Sonda <b>20 səhifəlik geniş analiz</b> və süni intellekt sintezi hazırlanır.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/basla" className="btn btn-primary text-lg">✨ Özüm üçün oynayım</Link>
          <Link href="/seans" className="btn btn-ghost text-lg">🛋️ Seans rejimi (mütəxəssis)</Link>
        </div>
        <p className="mt-4 text-sm text-slate-500">7 yaşdan yuxarı · 15–35 dəqiqə · söz tələb etməyən rejim də var</p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        {AGES.map((a) => (
          <div key={a.a} className="card p-5 text-center"><div className="text-4xl">{a.e}</div><div className="mt-2 text-2xl font-extrabold text-violet-700">{a.a}</div><div className="font-bold">{a.t}</div><div className="mt-1 text-sm text-slate-600">{a.d}</div></div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-12">
        <h2 className="mb-6 text-center text-3xl font-extrabold">15 oyun, hər biri bir pəncərə</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((g) => (
            <div key={g.id} className="card p-5">
              <div className="flex items-center gap-3"><span className="text-4xl">{g.emoji}</span><div><div className="font-extrabold">{g.title}</div><div className="text-xs font-semibold text-pink-600">{g.focus}</div></div></div>
              <p className="mt-2 text-sm text-slate-600">{g.desc}</p>
              <div className="mt-2 flex gap-2 text-xs font-bold text-violet-700"><span>{g.minAge}+ yaş</span>{g.nonVerbal && <span className="rounded-full bg-sky-100 px-2">sözsüz</span>}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="card p-6"><div className="text-3xl">🕰️</div><h3 className="mt-2 text-xl font-extrabold">Keçmiş · Bu gün · Gələcək</h3><p className="mt-1 text-slate-600">Oyunlar sözsüz obrazlar vasitəsilə keçmiş izləri, indiki ehtiyacları və gələcəkdə diqqət tələb edə biləcək halları üzə çıxarır.</p></div>
          <div className="card p-6"><div className="text-3xl">🛋️</div><h3 className="mt-2 text-xl font-extrabold">Seanslarda istifadə</h3><p className="mt-1 text-slate-600">Danışmayan pasiyentlər üçün toxunma və rəsm əsaslı rejim, canlı müşahidə qeydləri, klient qovluğu və seanslararası müqayisə.</p></div>
          <div className="card p-6"><div className="text-3xl">🤖</div><h3 className="mt-2 text-xl font-extrabold">Süni intellekt sintezi</h3><p className="mt-1 text-slate-600">Bütün oyunlardakı nümunələr çarpaz müqayisə olunur, təkrarlanan mövzular tapılır və 30 günlük plan hazırlanır.</p></div>
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-slate-500">Proqram klinik diaqnostika vasitəsi deyil. Nəticələr özünütanıma və mütəxəssislə söhbət üçün istiqamətverici xəritədir.</p>
      </section>
    </main>
  );
}
