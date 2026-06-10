"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { formatMoney } from "@/lib/formulas";
import { Modal } from "@/components/modal";
import { ClienteForm } from "@/components/forms";

export default function ClientesPage() {
  const { clientes, obras } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <section className="p-4 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-3xl font-bold">Clientes</h2>
        <button onClick={() => setOpen(true)} className="rounded-xl bg-white px-4 py-2 font-semibold text-slate-950 hover:bg-slate-200">Nuevo cliente</button>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {clientes.map((cliente) => {
          const obrasCliente = obras.filter((o) => o.clienteId === cliente.id);
          const total = obrasCliente.reduce((a, o) => a + o.montoContratado, 0);
          return (
            <Link href={`/clientes/${cliente.id}`} key={cliente.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-4 hover:border-slate-600">
              <h3 className="font-semibold">{cliente.nombre}</h3>
              <p className="text-sm text-slate-400">{obrasCliente.length} obras · {formatMoney(total)}</p>
            </Link>
          );
        })}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Nuevo cliente">
        <ClienteForm onDone={() => setOpen(false)} />
      </Modal>
    </section>
  );
}
