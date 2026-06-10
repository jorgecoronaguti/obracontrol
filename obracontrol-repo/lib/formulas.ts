import type { Obra } from "@/types";

export function pct(value: number, total: number): number {
  if (!total || total <= 0) return 0;
  return (value / total) * 100;
}

export function saldoPendiente(obra: Pick<Obra, "montoFacturado" | "montoCobrado">): number {
  return Math.max(obra.montoFacturado - obra.montoCobrado, 0);
}

export function margenEsperado(obra: Pick<Obra, "montoContratado" | "costosPresupuestados">): number {
  if (!obra.montoContratado) return 0;
  return ((obra.montoContratado - obra.costosPresupuestados) / obra.montoContratado) * 100;
}

export function margenReal(obra: Pick<Obra, "montoContratado" | "costosReales">): number {
  if (!obra.montoContratado) return 0;
  return ((obra.montoContratado - obra.costosReales) / obra.montoContratado) * 100;
}

export function desvioMargen(obra: Pick<Obra, "montoContratado" | "costosPresupuestados" | "costosReales">): number {
  return margenReal(obra) - margenEsperado(obra);
}

export function semaforoObra(obra: Pick<Obra, "montoContratado" | "costosPresupuestados" | "costosReales">): "verde" | "amarillo" | "rojo" {
  const esperado = margenEsperado(obra);
  const real = margenReal(obra);
  if (real < 0 || real < esperado * 0.7) return "rojo";
  if (real < esperado * 0.9) return "amarillo";
  return "verde";
}

export function formatMoney(value: number): string {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(value || 0);
}

export function formatPct(value: number): string {
  return `${(value || 0).toFixed(1)}%`;
}
