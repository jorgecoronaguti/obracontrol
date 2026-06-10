import { notFound } from "next/navigation";
import { obras, timeline } from "@/lib/mock-data";
import { desvioMargen, formatMoney, formatPct, margenEsperado, margenReal, saldoPendiente } from "@/lib/formulas";
import { StatusBadge } from "@/components/status-badge";

export default async function ObraDetallePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const obra = obras.find((o) => o.id === id);
  if (!obra) return notFound();
  const eventos = timeline.filter((e) => e.obraId === id);
  return (
    <section className="p-4 md:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div><h2 className="text-3xl font-bold">{obra.nombre}</h2><p className="text-slate-400">{obra.clienteNombre} · {obra.direccion}</p></div>
        <StatusBadge value={obra.estado} />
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
          <p className="mt-2 text-slate-400">Notas: {obra.notas || 'Sin notas cargadas.'}</p>
        </Panel>
        <Panel title="Timeline">
          {eventos.length ? eventos.map((e) => <div key={e.id} className="border-b border-slate-800 py-3"><p className="font-medium">{e.descripcion}</p><p className="text-xs text-slate-500">{e.createdAt}</p></div>) : <p className="text-slate-400">Sin eventos.</p>}
        </Panel>
        <Panel title="Parte diario"><Empty text="Carga rápida de fecha, descripción, cuadrilla, HH, materiales, observaciones y fotos." /></Panel>
        <Panel title="Costos"><Empty text="Tabla de costos reales por categoría, proveedor, monto y comprobante." /></Panel>
        <Panel title="Adicionales"><Empty text="Registro de adicionales pendientes, aprobados, facturados, cobrados o rechazados." /></Panel>
        <Panel title="Cobranzas"><Empty text="Plan de cuotas con fecha estimada y fecha real de cobro." /></Panel>
        <Panel title="Documentos"><Empty text="Cotización, contrato, planos, certificados, comprobantes y fotos." /></Panel>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) { return <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4"><p className="text-sm text-slate-400">{label}</p><p className="mt-2 text-xl font-bold">{value}</p></div>; }
function Panel({ title, children }: { title: string; children: React.ReactNode }) { return <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4"><h3 className="mb-3 text-xl font-semibold">{title}</h3>{children}</div>; }
function Empty({ text }: { text: string }) { return <p className="rounded-xl bg-slate-950 p-4 text-sm text-slate-400">{text}</p>; }
