export default function NuevaObraPage() {
  return (
    <section className="p-4 md:p-8">
      <h2 className="text-3xl font-bold">Nueva obra</h2>
      <p className="mb-6 text-slate-400">Formulario base del MVP. Conectar a Supabase en la siguiente iteración.</p>
      <form className="grid max-w-2xl gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-4">
        {['Cliente', 'Nombre de obra', 'Dirección', 'Monto cotizado', 'Monto contratado', 'Monto facturado', 'Monto cobrado', 'Costos presupuestados', 'HH estimadas'].map((label) => (
          <label key={label} className="grid gap-2 text-sm"><span className="text-slate-300">{label}</span><input className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2" /></label>
        ))}
        <button type="button" className="rounded-xl bg-white px-4 py-3 font-semibold text-slate-950">Guardar obra</button>
      </form>
    </section>
  );
}
