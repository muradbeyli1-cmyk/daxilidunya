/* eslint-disable @next/next/no-img-element */
import type { Block, Page } from "@/lib/report";

function Radar({ items }: { items: { label: string; v: number }[] }) {
  const n = items.length;
  if (n < 3) return null;
  const R = 90;
  const pt = (i: number, r: number) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return [Math.cos(a) * r, Math.sin(a) * r] as const;
  };
  const poly = items.map((it, i) => pt(i, (R * it.v) / 100).join(",")).join(" ");
  return (
    <svg viewBox="-150 -125 300 250" className="mx-auto my-3 h-64 w-full max-w-md">
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <polygon key={f} points={items.map((_, i) => pt(i, R * f).join(",")).join(" ")} fill="none" stroke="#ddd6fe" />
      ))}
      {items.map((_, i) => <line key={i} x1={0} y1={0} x2={pt(i, R)[0]} y2={pt(i, R)[1]} stroke="#ede9fe" />)}
      <polygon points={poly} fill="rgba(124,58,237,0.28)" stroke="#7c3aed" strokeWidth={2} />
      {items.map((it, i) => {
        const [x, y] = pt(i, R + 20);
        return <text key={i} x={x} y={y} fontSize="9.5" textAnchor="middle" dominantBaseline="middle" fill="#4c1d95" fontWeight="700">{it.label}</text>;
      })}
    </svg>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p": return <p>{b.x}</p>;
    case "h": return <h3>{b.x}</h3>;
    case "list": return <ul className="my-2 list-disc space-y-1 pl-6 text-[0.95rem] text-[#2b2850]">{b.items.map((x, i) => <li key={i}>{x}</li>)}</ul>;
    case "bars":
      return (
        <div className="my-3 space-y-2">
          {b.items.map((it, i) => (
            <div key={i}>
              <div className="flex justify-between text-xs font-bold text-slate-600"><span>{it.label}</span><span>{it.hint ? `${it.hint} · ` : ""}{it.v}</span></div>
              <div className="h-2.5 overflow-hidden rounded-full bg-violet-100">
                <div className="h-full rounded-full" style={{ width: `${it.v}%`, background: it.warn ? "linear-gradient(90deg,#fb923c,#e11d48)" : "linear-gradient(90deg,#8b5cf6,#ec4899)" }} />
              </div>
            </div>
          ))}
        </div>
      );
    case "radar": return <Radar items={b.items} />;
    case "callout": {
      const tone = b.tone === "warn" ? "bg-amber-50 border-amber-300" : b.tone === "good" ? "bg-emerald-50 border-emerald-300" : "bg-violet-50 border-violet-300";
      return <div className={`my-3 rounded-xl border-l-4 px-4 py-2 text-[0.93rem] ${tone}`}>{b.x}</div>;
    }
    case "image": return <figure className="my-3 text-center"><img src={b.src} alt={b.caption} className="mx-auto max-h-64 rounded-xl border border-violet-100" /><figcaption className="mt-1 text-xs text-slate-500">{b.caption}</figcaption></figure>;
    case "table":
      return (
        <div className="my-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead><tr>{b.head.map((h) => <th key={h} className="border-b-2 border-violet-200 px-2 py-1 text-violet-800">{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="border-b border-violet-100 px-2 py-1 align-top">{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
  }
}

export default function ReportView({ pages }: { pages: Page[] }) {
  return (
    <div>
      {pages.map((pg, i) => (
        <section key={i} className="report-page">
          <div className="kicker">{pg.kicker}</div>
          <h2 className="mb-3 mt-1">{pg.title}</h2>
          {pg.blocks.map((b, j) => <BlockView key={j} b={b} />)}
          <div className="pageno">Səhifə {i + 1} / {pages.length}</div>
        </section>
      ))}
    </div>
  );
}
