"use client";
import { useEffect, useState } from "react";

export default function Breathing({ onClose }: { onClose?: () => void }) {
  const [label, setLabel] = useState("Nəfəs al");
  useEffect(() => {
    const id = window.setInterval(() => setLabel((l) => (l === "Nəfəs al" ? "Nəfəsi burax" : "Nəfəs al")), 4000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-6 text-center">
      <div className="relative flex h-64 w-64 items-center justify-center">
        <div className="absolute h-full w-full rounded-full bg-gradient-to-br from-sky-300 to-violet-400 opacity-80" style={{ animation: "breathe 8s ease-in-out infinite" }} />
        <span className="relative text-2xl font-extrabold text-white drop-shadow">{label}</span>
      </div>
      <p className="max-w-sm text-slate-600">Çiyinlərini boşalt. 4 saniyə nəfəs al, 4 saniyə burax. Yalnız dairəni izləmək kifayətdir — danışmağa ehtiyac yoxdur.</p>
      {onClose && <button className="btn btn-primary" onClick={onClose}>Davam edək</button>}
    </div>
  );
}
