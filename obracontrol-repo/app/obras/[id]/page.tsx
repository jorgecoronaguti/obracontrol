"use client";

import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { desvioMargen, formatMoney, formatPct, margenEsperado, margenReal, saldoPendiente } from "@/lib/formulas";
import { StatusBadge } from "@/components/status-badge";
import { Modal } from "@/components/modal";
import { AdicionalForm, CobranzaForm, CostoForm, ObraForm, ParteForm } from "@/components/forms";

type ModalKey = "editar" | "costo" | "cobranza" | "adicional" | "parte" | null;

const estadoLabel: Record<string, string> = {
  pendiente_aprobacion: "Pendiente aprobación",
  aprobado: "Aprobado",
  facturado: "Facturado",
  cobrado: "Cobrado",
  rechazado: "Rechazado",
  pendiente: "Pendiente",
  vencido: "Vencido",
};

export default function ObraDetallePage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const { obras, timeline, costos, cobranzas, adicionales, partes, ready } = useStore();
  const [modal, setModal] = useState<ModalKey>(null);

  const obra = obras.find((o) => o.id === id);
  if (ready && !obra) return notFound();
  if (!obra) return null;

  const eventos = timeline.filter((e) => e.obraId === id);
  const costosObra = costos.filter((c) => c.obraId === id);
  const cobranzasObra = cobranzas.filter((c) => c.obraId === id);
  const adicionalesObra = adicionales.filter((a) => a.obraId === id);
  const partesObra = partes.filter((p) => p.obraId === id);
  const close = () => setModal(null);

  return (
    <section className="p-4 md:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div><h2 className="text-3xl font-bold">{obra.nombre}</h2><p className="text-slate-400">{obra.clienteNombre} · {obra.direccion}</p></div>
        <div className="flex items-center gap-3">
          <StatusBadge value={obra.estado} />
          <button onClick={() => setModal("editar")} className="rounded-xl border border-slate-700 px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">Editar obra</button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric label="Monto cotizado" value={formatMoney(obra.montoCotizado)} />
        <Metric label="Monto contratado" value={formatMoney(obra.montoContratado)} />
        <Metric label="Saldo pendiente" value={formatMoney(saldoPendiente(obra))} />
        <Metric label="Costos reales" value={formatMoney(obra.costosReales)} />
        <Metric label="Margen esperado" value={formatPct(margenEsperado(obra))} />
        <Metric label="Margen real" value={formatPct(margenReal(obra))} />
        <Metric label="Desvío margen" value={formatPct(desvioMargen(obra))} />
        <Metric label="HH reales / estimadas" value={`${obra.hhReales} / ${obra.hhEstimadas}`} />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <Panel title="Seguimiento">
          <p>Avance manual: <strong>{obra.avancePorcentaje}%</strong></p>
          <p className="mt-2 text-slate-400">Notas: {obra.notas || "Sin notas cargadas."}</p>
        </Panel>

        <Panel title="Timeline">
          {eventos.length ? eventos.map((e) => <div key={e.id} className="border-b border-slate-800 py-3"><p className="font-medium">{e.descripcion}</p><p className="text-xs text-slate-500">{e.createdAt}</p></div>) : <Empty text="Sin eventos." />}
        </Panel>

        <Panel title="Parte diario" action={<AddBtn onClick={() => setModal("parte")} />}>
          {partesObra.length ? (
            <div className="space-y-3">
              {partesObra.map((p) => (
                <Row key={p.id} title={p.descripcion} subtitle={`${p.fecha} · ${p.cuadrilla || "Sin cuadrilla"} · ${p.hh} HH${typeof p.avance === "number" ? ` · ${p.avance}%` : ""}`} />
              ))}
            </div>
          ) : <Empty text="Carga rápida de fecha, descripción, cuadrilla, HH, materiales y observaciones." />}
        </Panel>

        <Panel title="Costos" action={<AddBtn onClick={() => setModal("costo")} />}>
          {costosObra.length ? (
            <div className="space-y-3">
              {costosObra.map((c) => (
                <Row key={c.id} title={c.descripcion} subtitle={`${c.fecha} · ${c.categoria}${c.proveedor ? ` · ${c.proveedor}` : ""}`} right={formatMoney(c.monto)} />
              ))}
            </div>
          ) : <Empty text="Tabla de costos reales por categoría, proveedor, monto y comprobante." />}
        </Panel>

        <Panel title="Adicionales" action={<AddBtn onClick={() => setModal("adicional")} />}>
          {adicionalesObra.length ? (
            <div className="space-y-3">
              {adicionalesObra.map((a) => (
                <Row key={a.id} title={a.descripcion} subtitle={`${a.fecha} · ${estadoLabel[a.estado] ?? a.estado}`} right={formatMoney(a.monto)} />
              ))}
            </div>
          ) : <Empty text="Registro de adicionales pendientes, aprobados, facturados, cobrados o rechazados." />}
        </Panel>

        <Panel title="Cobranzas" action={<AddBtn onClick={() => setModal("cobranza")} />}>
          {cobranzasObra.length ? (
            <div className="space-y-3">
              {cobranzasObra.map((c) => (
                <Row key={c.id} title={formatMoney(c.monto)} subtitle={`${c.fecha} · ${c.metodo || ""} · ${estadoLabel[c.estado] ?? c.estado}`} />
              ))}
            </div>
          ) : <Empty text="Plan de cuotas con fecha estimada y fecha real de cobro." />}
        </Panel>
      </div>

      <Modal open={modal === "editar"} onClose={close} title="Editar obra">
        <ObraForm obra={obra} onDone={close} />
      </Modal>
      <Modal open={modal === "costo"} onClose={close} title="Cargar costo real">
        <CostoForm obraId={obra.id} onDone={close} />
      </Modal>
      <Modal open={modal === "cobranza"} onClose={close} title="Registrar cobranza">
        <CobranzaForm obraId={obra.id} onDone={close} />
      </Modal>
      <Modal open={modal === "adicional"} onClose={close} title="Cargar adicional">
        <AdicionalForm obraId={obra.id} onDone={close} />
      </Modal>
      <Modal open={modal === "parte"} onClose={close} title="Cargar parte diario">
        <ParteForm obraId={obra.id} onDone={close} />
      </Modal>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4"><p className="text-sm text-slate-400">{label}</p><p className="mt-2 text-xl font-bold">{value}</p></div>;
}
function Panel({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}
function AddBtn({ onClick }: { onClick: () => void }) {
  return <button onClick={onClick} className="rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-slate-950 hover:bg-slate-200">+ Agregar</button>;
}
function Row({ title, subtitle, right }: { title: string; subtitle?: string; right?: string }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl bg-slate-950 p-3">
      <div>
        <p className="font-medium">{title}</p>
        {subtitle ? <p className="text-xs text-slate-500">{subtitle}</p> : null}
      </div>
      {right ? <p className="font-semibold">{right}</p> : null}
    </div>
  );
}
function Empty({ text }: { text: string }) {
  return <p className="rounded-xl bg-slate-950 p-4 text-sm text-slate-400">{text}</p>;
}
