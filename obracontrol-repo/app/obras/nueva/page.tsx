"use client";

import { useRouter } from "next/navigation";
import { ObraForm } from "@/components/forms";

export default function NuevaObraPage() {
  const router = useRouter();

  return (
    <section className="p-4 md:p-8">
      <h2 className="text-3xl font-bold">Nueva obra</h2>
      <p className="mb-6 text-slate-400">Los datos se guardan localmente para validar el flujo.</p>
      <div className="max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <ObraForm onDone={() => router.push("/obras")} />
      </div>
    </section>
  );
}
