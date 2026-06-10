export function StatusBadge({ value }: { value: string }) {
  const color = value === "activa" ? "bg-emerald-500/15 text-emerald-300" : value === "pausada" ? "bg-amber-500/15 text-amber-300" : "bg-slate-500/15 text-slate-300";
  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${color}`}>{value}</span>;
}

export function MarginBadge({ value }: { value: "verde" | "amarillo" | "rojo" }) {
  const cls = value === "verde" ? "bg-emerald-500" : value === "amarillo" ? "bg-amber-500" : "bg-red-500";
  return <span className={`inline-block h-3 w-3 rounded-full ${cls}`} title={value} />;
}
