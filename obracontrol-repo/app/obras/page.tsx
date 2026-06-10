"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { formatMoney, margenReal } from "@/lib/formulas";
import { StatusBadge } from "@/components/status-badge";
import { Modal } from "@/components/modal";
import { ObraForm } from "@/components/forms";

export default function ObrasPage() {
  const { obras } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <section className="p-4 md:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div><h2 className="text-3xl font-bold">Obras</h2><p className="text-slate-400">Listado general de obras.</p></div>
        <button onClick={() => setOpen(true)} className="rounded-xl bg-white px-4 py-2 font-semibold text-slate-950 hover:bg-slate-200">Nueva obra</button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {obras.map((obra) => (
          <Link href={`/obras/${obra.id}`} key={obra.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-4 hover:border-slate-600">
            <div className="flex justify-between gap-4"><h3 className="font-semibold">{obra.nombre}</h3><StatusBadge value={obra.estado} /></div>
            <p className="text-sm text-slate-400">{obra.clienteNombre}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div><p className="text-slate-500">Contratado</p><p>{formatMoney(obra.montoContratado)}</p></div>
              <div><p className="text-slate-500">Margen real</p><p>{margenReal(obra).toFixed(1)}%</p></div>
              <div><p className="text-slate-500">HH</p><p>{obra.hhReales}/{obra.hhEstimadas}</p></div>
              <div><p className="text-slate-500">Avance</p><p>{obra.avancePorcentaje}%</p></div>
            </div>
          </Link>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Nueva obra">
        <ObraForm onDone={() => setOpen(false)} />
      </Modal>
    </section>
  );
}
