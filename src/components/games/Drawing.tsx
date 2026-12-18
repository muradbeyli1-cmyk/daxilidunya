"use client";
import { useEffect, useRef, useState } from "react";
import type { GameProps, Signals } from "@/lib/types";

const PALETTE = ["#111827", "#dc2626", "#2563eb", "#16a34a", "#facc15", "#7c3aed", "#92400e", "#ec4899"];
const W = 640;
const H = 420;

export default function Drawing({ onComplete }: GameProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState(PALETTE[0]);
  const [size, setSize] = useState(5);
  const state = useRef({ drawing: false, strokes: 0, length: 0, last: [0, 0] as [number, number], colors: new Set<string>() });
  const t0 = useRef(Date.now());

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, W, H);
  }, []);

  const pos = (e: React.PointerEvent): [number, number] => {
    const r = ref.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
  };
  const down = (e: React.PointerEvent) => {
    ref.current!.setPointerCapture(e.pointerId);
    const s = state.current;
    s.drawing = true; s.strokes++; s.colors.add(color);
    s.last = pos(e);
    const ctx = ref.current!.getContext("2d")!;
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(s.last[0], s.last[1], size / 2, 0, Math.PI * 2); ctx.fill();
  };
  const move = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.drawing) return;
    const p = pos(e);
    const ctx = ref.current!.getContext("2d")!;
    ctx.strokeStyle = color; ctx.lineWidth = size; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(s.last[0], s.last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
    s.length += Math.hypot(p[0] - s.last[0], p[1] - s.last[1]);
    s.last = p;
  };
  const up = () => { state.current.drawing = false; };

  const clear = () => {
    const ctx = ref.current!.getContext("2d")!;
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H);
    state.current.strokes = 0; state.current.length = 0; state.current.colors = new Set();
  };

  const finish = (skip: boolean) => {
    const dur = Date.now() - t0.current;
    if (skip || state.current.strokes === 0) {
      onComplete({ id: "drawing", signals: {}, notes: ["Rəsm çəkilmədi və ya keçildi."], raw: { skipped: true }, durationMs: dur });
      return;
    }
    const ctx = ref.current!.getContext("2d")!;
    const data = ctx.getImageData(0, 0, W, H).data;
    let n = 0, sx = 0, sy = 0, left = 0, top = 0;
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) {
      const i = (y * W + x) * 4;
      if (data[i] < 245 || data[i + 1] < 245 || data[i + 2] < 245) { n++; sx += x; sy += y; if (x < W / 2) left++; if (y < H / 2) top++; }
    }
    const total = (W / 2) * (H / 2);
    const coverage = (n / total) * 100;
    const cx = n ? sx / n / W : 0.5;
    const cy = n ? sy / n / H : 0.5;
    const s = state.current;
    const sig: Signals = {};
    const notes: string[] = [];
    if (coverage < 2.5) { sig.t_extraversion = 36; sig.t_sensitivity = 62; notes.push("Rəsm vərəqin kiçik hissəsini tutdu — ehtiyatlılıq, özünü az yer tutmağa tərəf yönəltmə ola bilər."); }
    else if (coverage > 11) { sig.t_extraversion = 66; sig.t_selfcontrol = 44; notes.push("Rəsm vərəqi geniş doldurdu — enerji və ifadə ehtiyacı yüksək görünür."); }
    else notes.push("Rəsmin həcmi orta səviyyədədir — ifadə ilə ehtiyatlılıq arasında balans.");
    if (cx < 0.4) notes.push("Ağırlıq sol tərəfdədir — keçmişə, tanış olana və geridə qalanlara yönəlmə.");
    else if (cx > 0.6) { sig.t_optimism = 62; notes.push("Ağırlıq sağ tərəfdədir — gələcəyə, yeni şeylərə doğru hərəkət meyli."); }
    else notes.push("Ağırlıq mərkəzdədir — bu ana və indiki vəziyyətə fokuslanma.");
    if (cy < 0.42) { sig.t_optimism = Math.max(sig.t_optimism ?? 0, 62); notes.push("Ağırlıq yuxarıdadır — xəyal, ideya və ümid enerjisi."); }
    else if (cy > 0.6) { sig.t_stress = 58; notes.push("Ağırlıq aşağıdadır — yorğunluq, yük hissi və ya yerə möhkəm bağlanma ehtiyacı."); }
    if (s.colors.size >= 4) { sig.t_creativity = 72; sig.t_openness = 62; notes.push(`${s.colors.size} fərqli rəng işlətdi — yaradıcı ifadə və açıqlıq.`); }
    else if (s.colors.size === 1) { sig.t_creativity = 40; notes.push("Yalnız bir rəng işlətdi — nəzarətli, qapalı və ya sadələşdirilmiş ifadə."); }
    if (s.strokes > 45) { sig.t_conscientiousness = 62; sig.t_sensitivity = 58; notes.push("Çoxlu kiçik cizgi — detala və mükəmməlliyə meyl, gərginlik ola bilər."); }
    else if (s.strokes < 10) { sig.t_conscientiousness = 44; notes.push("Az sayda sürətli cizgi — qısa, qərarlı və ya tez bitirməyə meyilli üslub."); }
    const img = ref.current!.toDataURL("image/jpeg", 0.7);
    onComplete({
      id: "drawing", signals: sig, notes,
      raw: { image: img, coverage: +coverage.toFixed(1), cx: +cx.toFixed(2), cy: +cy.toFixed(2), strokes: s.strokes, colors: s.colors.size, left: n ? +(left / n).toFixed(2) : 0, top: n ? +(top / n).toFixed(2) : 0 },
      durationMs: dur,
    });
  };

  return (
    <div className="fade-up mx-auto max-w-2xl text-center">
      <p className="mb-3 text-lg font-semibold">Vərəqə bir <b>ev</b>, bir <b>ağac</b> və bir <b>yol</b> çək. İstədiyin qədər rəng işlət.</p>
      <canvas ref={ref} width={W} height={H} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}
        className="w-full touch-none rounded-2xl border-2 border-violet-200 bg-white shadow-inner" style={{ cursor: "crosshair" }} />
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        {PALETTE.map((c) => (
          <button key={c} onClick={() => setColor(c)} aria-label="rəng" className="h-9 w-9 rounded-full shadow" style={{ background: c, outline: color === c ? "3px solid #7c3aed" : "none", outlineOffset: 2 }} />
        ))}
        <input type="range" min={2} max={16} value={size} onChange={(e) => setSize(+e.target.value)} className="ml-3 w-28" aria-label="qalınlıq" />
      </div>
      <div className="mt-4 flex justify-center gap-3">
        <button className="btn btn-ghost" onClick={clear}>🧽 Təmizlə</button>
        <button className="btn btn-ghost" onClick={() => finish(true)}>Keç</button>
        <button className="btn btn-primary" onClick={() => finish(false)}>Bitirdim ✓</button>
      </div>
    </div>
  );
}
