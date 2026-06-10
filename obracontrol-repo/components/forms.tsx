"use client";

import { useState } from "react";
import { Field, GhostButton, PrimaryButton, Select, TextArea, TextInput } from "@/components/form";
import { useStore } from "@/lib/store";
import type { Adicional, Cliente, CategoriaCosto, EstadoCobranza, Obra } from "@/types";

const today = () => new Date().toISOString().slice(0, 10);
const num = (v: string) => Number(v.replace(/[^\d.-]/g, "")) || 0;

const categorias: CategoriaCosto[] = ["Mano de obra", "Materiales", "Subcontratos", "Equipos", "Gastos generales"];

function Actions({ onCancel, label }: { onCancel: () => void; label: string }) {
  return (
    <div className="mt-2 flex gap-3">
      <PrimaryButton type="submit">{label}</PrimaryButton>
      <GhostButton type="button" onClick={onCancel}>
        Cancelar
      </GhostButton>
    </div>
  );
}

/* ---------------- Cliente ---------------- */
export function ClienteForm({ cliente, onDone }: { cliente?: Cliente; onDone: () => void }) {
  const { crearCliente, editarCliente } = useStore();
  const [form, setForm] = useState({
    nombre: cliente?.nombre ?? "",
    tipo: cliente?.tipo ?? "empresa",
    cuit: cliente?.cuit ?? "",
    email: cliente?.email ?? "",
    telefono: cliente?.telefono ?? "",
    direccion: cliente?.direccion ?? "",
    notas: cliente?.notas ?? "",
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const data = { ...form, tipo: form.tipo as Cliente["tipo"] };
        if (cliente) editarCliente(cliente.id, data);
        else crearCliente(data);
        onDone();
      }}
    >
      <Field label="Nombre">
        <TextInput required value={form.nombre} onChange={(e) => set("nombre", e.target.value)} />
      </Field>
      <Field label="Tipo">
        <Select value={form.tipo} onChange={(e) => set("tipo", e.target.value)}>
          <option value="empresa">Empresa</option>
          <option value="persona_fisica">Persona física</option>
        </Select>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="CUIT">
          <TextInput value={form.cuit} onChange={(e) => set("cuit", e.target.value)} />
        </Field>
        <Field label="Teléfono">
          <TextInput value={form.telefono} onChange={(e) => set("telefono", e.target.value)} />
        </Field>
      </div>
      <Field label="Email">
        <TextInput type="email" value={form.email} onChange={(e) => set("email", e.target.value)} />
      </Field>
      <Field label="Dirección">
        <TextInput value={form.direccion} onChange={(e) => set("direccion", e.target.value)} />
      </Field>
      <Field label="Notas">
        <TextArea value={form.notas} onChange={(e) => set("notas", e.target.value)} />
      </Field>
      <Actions onCancel={onDone} label={cliente ? "Guardar cambios" : "Crear cliente"} />
    </form>
  );
}

/* ---------------- Obra ---------------- */
export function ObraForm({ obra, onDone }: { obra?: Obra; onDone: () => void }) {
  const { clientes, crearObra, editarObra } = useStore();
  const [form, setForm] = useState({
    clienteId: obra?.clienteId ?? clientes[0]?.id ?? "",
    nombre: obra?.nombre ?? "",
    tipo: obra?.tipo ?? "obra_civil",
    estado: obra?.estado ?? "activa",
    direccion: obra?.direccion ?? "",
    fechaInicio: obra?.fechaInicio ?? "",
    fechaFinEstimada: obra?.fechaFinEstimada ?? "",
    montoCotizado: String(obra?.montoCotizado ?? ""),
    montoContratado: String(obra?.montoContratado ?? ""),
    costosPresupuestados: String(obra?.costosPresupuestados ?? ""),
    hhEstimadas: String(obra?.hhEstimadas ?? ""),
    avancePorcentaje: String(obra?.avancePorcentaje ?? ""),
    notas: obra?.notas ?? "",
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const base = {
          clienteId: form.clienteId,
          nombre: form.nombre,
          tipo: form.tipo as Obra["tipo"],
          estado: form.estado as Obra["estado"],
          direccion: form.direccion,
          fechaInicio: form.fechaInicio || undefined,
          fechaFinEstimada: form.fechaFinEstimada || undefined,
          montoCotizado: num(form.montoCotizado),
          montoContratado: num(form.montoContratado),
          costosPresupuestados: num(form.costosPresupuestados),
          hhEstimadas: num(form.hhEstimadas),
          avancePorcentaje: num(form.avancePorcentaje),
          notas: form.notas,
        };
        if (obra) editarObra(obra.id, base);
        else crearObra(base);
        onDone();
      }}
    >
      <Field label="Cliente">
        <Select value={form.clienteId} onChange={(e) => set("clienteId", e.target.value)}>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Nombre de obra">
        <TextInput required value={form.nombre} onChange={(e) => set("nombre", e.target.value)} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Tipo">
          <Select value={form.tipo} onChange={(e) => set("tipo", e.target.value)}>
            <option value="obra_civil">Obra civil</option>
            <option value="remodelacion">Remodelación</option>
            <option value="mantenimiento">Mantenimiento</option>
          </Select>
        </Field>
        <Field label="Estado">
          <Select value={form.estado} onChange={(e) => set("estado", e.target.value)}>
            <option value="activa">Activa</option>
            <option value="pausada">Pausada</option>
            <option value="terminada">Terminada</option>
            <option value="cancelada">Cancelada</option>
          </Select>
        </Field>
      </div>
      <Field label="Dirección">
        <TextInput value={form.direccion} onChange={(e) => set("direccion", e.target.value)} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Fecha inicio">
          <TextInput type="date" value={form.fechaInicio} onChange={(e) => set("fechaInicio", e.target.value)} />
        </Field>
        <Field label="Fecha fin estimada">
          <TextInput type="date" value={form.fechaFinEstimada} onChange={(e) => set("fechaFinEstimada", e.target.value)} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Monto cotizado">
          <TextInput inputMode="numeric" value={form.montoCotizado} onChange={(e) => set("montoCotizado", e.target.value)} />
        </Field>
        <Field label="Monto contratado">
          <TextInput inputMode="numeric" value={form.montoContratado} onChange={(e) => set("montoContratado", e.target.value)} />
        </Field>
        <Field label="Costos presupuestados">
          <TextInput inputMode="numeric" value={form.costosPresupuestados} onChange={(e) => set("costosPresupuestados", e.target.value)} />
        </Field>
        <Field label="HH estimadas">
          <TextInput inputMode="numeric" value={form.hhEstimadas} onChange={(e) => set("hhEstimadas", e.target.value)} />
        </Field>
      </div>
      <Field label="Avance (%)">
        <TextInput inputMode="numeric" value={form.avancePorcentaje} onChange={(e) => set("avancePorcentaje", e.target.value)} />
      </Field>
      <Field label="Notas">
        <TextArea value={form.notas} onChange={(e) => set("notas", e.target.value)} />
      </Field>
      <Actions onCancel={onDone} label={obra ? "Guardar cambios" : "Crear obra"} />
    </form>
  );
}

/* ---------------- Costo ---------------- */
export function CostoForm({ obraId, onDone }: { obraId: string; onDone: () => void }) {
  const { cargarCosto } = useStore();
  const [form, setForm] = useState({
    fecha: today(),
    categoria: "Materiales" as CategoriaCosto,
    proveedor: "",
    descripcion: "",
    monto: "",
    comprobante: "",
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        cargarCosto({ obraId, ...form, monto: num(form.monto) });
        onDone();
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Fecha">
          <TextInput type="date" value={form.fecha} onChange={(e) => set("fecha", e.target.value)} />
        </Field>
        <Field label="Categoría">
          <Select value={form.categoria} onChange={(e) => set("categoria", e.target.value)}>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field label="Proveedor">
        <TextInput value={form.proveedor} onChange={(e) => set("proveedor", e.target.value)} />
      </Field>
      <Field label="Descripción">
        <TextInput required value={form.descripcion} onChange={(e) => set("descripcion", e.target.value)} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Monto">
          <TextInput required inputMode="numeric" value={form.monto} onChange={(e) => set("monto", e.target.value)} />
        </Field>
        <Field label="Comprobante">
          <TextInput value={form.comprobante} onChange={(e) => set("comprobante", e.target.value)} />
        </Field>
      </div>
      <Actions onCancel={onDone} label="Cargar costo" />
    </form>
  );
}

/* ---------------- Cobranza ---------------- */
export function CobranzaForm({ obraId, onDone }: { obraId: string; onDone: () => void }) {
  const { registrarCobranza } = useStore();
  const [form, setForm] = useState({
    fecha: today(),
    monto: "",
    metodo: "Transferencia",
    estado: "cobrado" as EstadoCobranza,
    nota: "",
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        registrarCobranza({ obraId, ...form, monto: num(form.monto) });
        onDone();
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Fecha">
          <TextInput type="date" value={form.fecha} onChange={(e) => set("fecha", e.target.value)} />
        </Field>
        <Field label="Monto">
          <TextInput required inputMode="numeric" value={form.monto} onChange={(e) => set("monto", e.target.value)} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Método">
          <Select value={form.metodo} onChange={(e) => set("metodo", e.target.value)}>
            <option>Transferencia</option>
            <option>Cheque</option>
            <option>Efectivo</option>
            <option>Otro</option>
          </Select>
        </Field>
        <Field label="Estado">
          <Select value={form.estado} onChange={(e) => set("estado", e.target.value)}>
            <option value="cobrado">Cobrado</option>
            <option value="pendiente">Pendiente</option>
            <option value="vencido">Vencido</option>
          </Select>
        </Field>
      </div>
      <Field label="Nota">
        <TextArea value={form.nota} onChange={(e) => set("nota", e.target.value)} />
      </Field>
      <Actions onCancel={onDone} label="Registrar cobranza" />
    </form>
  );
}

/* ---------------- Adicional ---------------- */
export function AdicionalForm({ obraId, onDone }: { obraId: string; onDone: () => void }) {
  const { cargarAdicional } = useStore();
  const [form, setForm] = useState({
    fecha: today(),
    descripcion: "",
    monto: "",
    estado: "pendiente_aprobacion" as Adicional["estado"],
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        cargarAdicional({ obraId, ...form, monto: num(form.monto) });
        onDone();
      }}
    >
      <Field label="Fecha">
        <TextInput type="date" value={form.fecha} onChange={(e) => set("fecha", e.target.value)} />
      </Field>
      <Field label="Descripción">
        <TextInput required value={form.descripcion} onChange={(e) => set("descripcion", e.target.value)} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Monto">
          <TextInput required inputMode="numeric" value={form.monto} onChange={(e) => set("monto", e.target.value)} />
        </Field>
        <Field label="Estado">
          <Select value={form.estado} onChange={(e) => set("estado", e.target.value)}>
            <option value="pendiente_aprobacion">Pendiente aprobación</option>
            <option value="aprobado">Aprobado</option>
            <option value="facturado">Facturado</option>
            <option value="cobrado">Cobrado</option>
            <option value="rechazado">Rechazado</option>
          </Select>
        </Field>
      </div>
      <Actions onCancel={onDone} label="Cargar adicional" />
    </form>
  );
}

/* ---------------- Parte diario ---------------- */
export function ParteForm({ obraId, onDone }: { obraId: string; onDone: () => void }) {
  const { cargarParte } = useStore();
  const [form, setForm] = useState({
    fecha: today(),
    cuadrilla: "",
    hh: "",
    avance: "",
    descripcion: "",
    materiales: "",
    observaciones: "",
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        cargarParte({
          obraId,
          fecha: form.fecha,
          cuadrilla: form.cuadrilla,
          hh: num(form.hh),
          avance: form.avance === "" ? undefined : num(form.avance),
          descripcion: form.descripcion,
          materiales: form.materiales,
          observaciones: form.observaciones,
        });
        onDone();
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Fecha">
          <TextInput type="date" value={form.fecha} onChange={(e) => set("fecha", e.target.value)} />
        </Field>
        <Field label="Cuadrilla">
          <TextInput value={form.cuadrilla} onChange={(e) => set("cuadrilla", e.target.value)} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="HH trabajadas">
          <TextInput inputMode="numeric" value={form.hh} onChange={(e) => set("hh", e.target.value)} />
        </Field>
        <Field label="Avance (%)">
          <TextInput inputMode="numeric" value={form.avance} onChange={(e) => set("avance", e.target.value)} />
        </Field>
      </div>
      <Field label="Descripción">
        <TextInput required value={form.descripcion} onChange={(e) => set("descripcion", e.target.value)} />
      </Field>
      <Field label="Materiales">
        <TextInput value={form.materiales} onChange={(e) => set("materiales", e.target.value)} />
      </Field>
      <Field label="Observaciones">
        <TextArea value={form.observaciones} onChange={(e) => set("observaciones", e.target.value)} />
      </Field>
      <Actions onCancel={onDone} label="Cargar parte" />
    </form>
  );
}
