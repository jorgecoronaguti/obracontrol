"use client";

import Link from "next/link";
import { KpiCard } from "@/components/kpi-card";
import { MarginBadge, StatusBadge } from "@/components/status-badge";
import { useStore } from "@/lib/store";
import { formatMoney, formatPct, margenEsperado, margenReal, saldoPendiente, semaforoObra } from "@/lib/formulas";

export default function DashboardPage() {
  const { obras } = useStore();
  const activas = obras.filter((o) => o.estado === "activa");
  const contratado = activas.reduce((a, o) => a + o.montoContratado, 0);
  const facturado = activas.reduce((a, o) => a + o.montoFacturado, 0);
  const pendiente = activas.reduce((a, o) => a + saldoPendiente(o), 0);
  const costos = activas.reduce((a, o) => a + o.costosReales, 0);
  const riesgo = obras.filter((o) => semaforoObra(o) !== "verde");

  return (
    <section className="p-4 md:p-8">
      <div className="mb-6">
        <h2 className="text-3xl font-bold">Dashboard</h2>
        <p className="text-slate-400">Rentabilidad, cobranza y riesgo por obra.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Obras activas" value={String(activas.length)} subtitle="En ejecución" />
        <KpiCard title="Monto contratado activo" value={formatMoney(contratado)} />
        <KpiCard title="Costos reales activos" value={formatMoney(costos)} />
        <KpiCard title="Saldo pendiente" value={formatMoney(pendiente)} subtitle={`Facturado: ${formatMoney(facturado)}`} />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <h3 className="mb-4 text-xl font-semibold">Obras</h3>
          <div className="space-y-3">
            {obras.map((obra) => (
              <Link key={obra.id} href={`/obras/${obra.id}`} className="block rounded-xl border border-slate-800 bg-slate-950 p-4 hover:border-slate-600">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2"><MarginBadge value={semaforoObra(obra)} /><h4 className="font-semibold">{obra.nombre}</h4></div>
                    <p className="text-sm text-slate-400">{obra.clienteNombre}</p>
                  </div>
                  <StatusBadge value={obra.estado} />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm md:grid-cols-5">
                  <div><p className="text-slate-500">Avance</p><p>{obra.avancePorcentaje}%</p></div>
                  <div><p className="text-slate-500">Contratado</p><p>{formatMoney(obra.montoContratado)}</p></div>
                  <div><p className="text-slate-500">Pendiente</p><p>{formatMoney(saldoPendiente(obra))}</p></div>
                  <div><p className="text-slate-500">M. esperado</p><p>{formatPct(margenEsperado(obra))}</p></div>
                  <div><p className="text-slate-500">M. real</p><p>{formatPct(margenReal(obra))}</p></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <aside className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <h3 className="text-xl font-semibold">Alertas</h3>
          <div className="mt-4 space-y-3">
            {riesgo.length ? riesgo.map((obra) => (
              <Link key={obra.id} href={`/obras/${obra.id}`} className="block rounded-xl bg-slate-950 p-3 text-sm">
                <p className="font-medium">{obra.nombre}</p>
                <p className="text-slate-400">Margen real: {formatPct(margenReal(obra))}</p>
              </Link>
            )) : <p className="text-sm text-slate-400">Sin alertas de margen.</p>}
          </div>
        </aside>
      </div>
    </section>
  );
}
