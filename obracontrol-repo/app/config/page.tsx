export default function ConfigPage() {
  const categorias = ["Mano de obra", "Materiales", "Subcontratos", "Equipos", "Gastos generales"];
  return <section className="p-4 md:p-8"><h2 className="text-3xl font-bold">Configuración</h2><p className="text-slate-400">Categorías base de costos.</p><div className="mt-6 grid gap-3">{categorias.map(c=><div key={c} className="rounded-xl border border-slate-800 bg-slate-900 p-4">{c}</div>)}</div></section>;
}
