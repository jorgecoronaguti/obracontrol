"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { Modal } from "@/components/modal";
import { ClienteForm } from "@/components/forms";

export default function ClienteDetallePage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const { clientes, obras, ready } = useStore();
  const [open, setOpen] = useState(false);

  const cliente = clientes.find((c) => c.id === id);
  if (ready && !cliente) return notFound();
  if (!cliente) return null;

  const relacionadas = obras.filter((o) => o.clienteId === id);

  return (
    <section className="p-4 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">{cliente.nombre}</h2>
          <p className="text-slate-400">{[cliente.cuit, cliente.telefono, cliente.email].filter(Boolean).join(" · ") || "Sin datos de contacto"}</p>
        </div>
        <button onClick={() => setOpen(true)} className="rounded-xl border border-slate-700 px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">Editar cliente</button>
      </div>

      {cliente.direccion || cliente.notas ? (
        <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
          {cliente.direccion ? <p>Dirección: {cliente.direccion}</p> : null}
          {cliente.notas ? <p className="mt-1 text-slate-400">{cliente.notas}</p> : null}
        </div>
      ) : null}

      <h3 className="mt-8 text-xl font-semibold">Obras</h3>
      <div className="mt-4 space-y-3">
        {relacionadas.length ? relacionadas.map((o) => (
          <Link className="block rounded-xl border border-slate-800 bg-slate-900 p-4 hover:border-slate-600" href={`/obras/${o.id}`} key={o.id}>{o.nombre}</Link>
        )) : <p className="text-slate-400">Este cliente no tiene obras todavía.</p>}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Editar cliente">
        <ClienteForm cliente={cliente} onDone={() => setOpen(false)} />
      </Modal>
    </section>
  );
}
