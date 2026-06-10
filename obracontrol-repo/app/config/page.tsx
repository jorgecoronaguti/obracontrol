"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";

export default function ConfigPage() {
  const { resetDatos } = useStore();
  const [confirm, setConfirm] = useState(false);
  const categorias = ["Mano de obra", "Materiales", "Subcontratos", "Equipos", "Gastos generales"];

  return (
    <section className="p-4 md:p-8">
      <h2 className="text-3xl font-bold">Configuración</h2>
      <p className="text-slate-400">Categorías base de costos.</p>
      <div className="mt-6 grid gap-3">
        {categorias.map((c) => (
          <div key={c} className="rounded-xl border border-slate-800 bg-slate-900 p-4">{c}</div>
        ))}
      </div>

      <h3 className="mt-10 text-xl font-semibold">Datos locales</h3>
      <p className="mt-1 text-sm text-slate-400">Los datos se guardan en este navegador (localStorage) para validar el flujo.</p>
      <div className="mt-4 flex items-center gap-3">
        {confirm ? (
          <>
            <button onClick={() => { resetDatos(); setConfirm(false); }} className="rounded-xl bg-red-500 px-4 py-2 font-semibold text-white hover:bg-red-600">Confirmar reinicio</button>
            <button onClick={() => setConfirm(false)} className="rounded-xl border border-slate-700 px-4 py-2 font-medium text-slate-200 hover:bg-slate-800">Cancelar</button>
          </>
        ) : (
          <button onClick={() => setConfirm(true)} className="rounded-xl border border-slate-700 px-4 py-2 font-medium text-slate-200 hover:bg-slate-800">Reiniciar datos de ejemplo</button>
        )}
      </div>
    </section>
  );
}
