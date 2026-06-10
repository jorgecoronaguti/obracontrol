import Link from "next/link";
import { notFound } from "next/navigation";
import { clientes, obras } from "@/lib/mock-data";

export default async function ClienteDetallePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cliente = clientes.find((c) => c.id === id);
  if (!cliente) return notFound();
  const relacionadas = obras.filter((o) => o.clienteId === id);
  return <section className="p-4 md:p-8"><h2 className="text-3xl font-bold">{cliente.nombre}</h2><p className="text-slate-400">{cliente.cuit} · {cliente.telefono}</p><h3 className="mt-8 text-xl font-semibold">Obras</h3><div className="mt-4 space-y-3">{relacionadas.map(o=><Link className="block rounded-xl border border-slate-800 bg-slate-900 p-4" href={`/obras/${o.id}`} key={o.id}>{o.nombre}</Link>)}</div></section>;
}
