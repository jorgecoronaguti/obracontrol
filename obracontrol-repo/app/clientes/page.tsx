import Link from "next/link";
import { clientes, obras } from "@/lib/mock-data";
import { formatMoney } from "@/lib/formulas";

export default function ClientesPage() {
  return (
    <section className="p-4 md:p-8">
      <h2 className="text-3xl font-bold">Clientes</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {clientes.map((cliente) => {
          const obrasCliente = obras.filter((o) => o.clienteId === cliente.id);
          const total = obrasCliente.reduce((a,o)=>a+o.montoContratado,0);
          return <Link href={`/clientes/${cliente.id}`} key={cliente.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-4"><h3 className="font-semibold">{cliente.nombre}</h3><p className="text-sm text-slate-400">{obrasCliente.length} obras · {formatMoney(total)}</p></Link>;
        })}
      </div>
    </section>
  );
}
