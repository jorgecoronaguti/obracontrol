"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { Adicional, Cliente, Cobranza, CostoReal, Obra, ParteDiario, TimelineEvento } from "@/types";
import {
  adicionales as seedAdicionales,
  clientes as seedClientes,
  cobranzas as seedCobranzas,
  costos as seedCostos,
  obras as seedObras,
  partes as seedPartes,
  timeline as seedTimeline,
} from "@/lib/mock-data";

type State = {
  clientes: Cliente[];
  obras: Obra[];
  costos: CostoReal[];
  cobranzas: Cobranza[];
  adicionales: Adicional[];
  partes: ParteDiario[];
  timeline: TimelineEvento[];
};

const STORAGE_KEY = "obracontrol-data-v1";

const seed: State = {
  clientes: seedClientes,
  obras: seedObras,
  costos: seedCostos,
  cobranzas: seedCobranzas,
  adicionales: seedAdicionales,
  partes: seedPartes,
  timeline: seedTimeline,
};

const uid = (prefix: string) => `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const today = () => new Date().toISOString().slice(0, 10);

type ObraInput = Partial<Omit<Obra, "id" | "clienteNombre" | "montoFacturado" | "montoCobrado" | "costosReales" | "hhReales">> & {
  clienteId: string;
  nombre: string;
};

type Store = State & {
  ready: boolean;
  // clientes
  crearCliente: (data: Omit<Cliente, "id">) => Cliente;
  editarCliente: (id: string, data: Partial<Omit<Cliente, "id">>) => void;
  // obras
  crearObra: (data: ObraInput) => Obra;
  editarObra: (id: string, data: Partial<Obra>) => void;
  // movimientos
  cargarCosto: (data: Omit<CostoReal, "id">) => void;
  registrarCobranza: (data: Omit<Cobranza, "id">) => void;
  cargarAdicional: (data: Omit<Adicional, "id">) => void;
  cargarParte: (data: Omit<ParteDiario, "id">) => void;
  resetDatos: () => void;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(seed);
  const [ready, setReady] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...seed, ...JSON.parse(raw) });
    } catch {
      // ignore corrupt storage
    }
    loaded.current = true;
    setReady(true);
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const addTimeline = (obraId: string, tipo: string, descripcion: string): TimelineEvento => ({
    id: uid("t"),
    obraId,
    tipo,
    descripcion,
    createdAt: today(),
  });

  const crearCliente = useCallback((data: Omit<Cliente, "id">) => {
    const cliente: Cliente = { ...data, id: uid("c") };
    setState((s) => ({ ...s, clientes: [...s.clientes, cliente] }));
    return cliente;
  }, []);

  const editarCliente = useCallback((id: string, data: Partial<Omit<Cliente, "id">>) => {
    setState((s) => ({
      ...s,
      clientes: s.clientes.map((c) => (c.id === id ? { ...c, ...data } : c)),
      // mantener clienteNombre sincronizado en obras
      obras: data.nombre ? s.obras.map((o) => (o.clienteId === id ? { ...o, clienteNombre: data.nombre! } : o)) : s.obras,
    }));
  }, []);

  const crearObra = useCallback((data: ObraInput) => {
    const obra: Obra = {
      id: uid("o"),
      clienteId: data.clienteId,
      clienteNombre: seed.clientes.find((c) => c.id === data.clienteId)?.nombre ?? "",
      nombre: data.nombre,
      tipo: data.tipo ?? "obra_civil",
      estado: data.estado ?? "activa",
      direccion: data.direccion,
      fechaInicio: data.fechaInicio,
      fechaFinEstimada: data.fechaFinEstimada,
      montoCotizado: data.montoCotizado ?? 0,
      montoContratado: data.montoContratado ?? 0,
      montoFacturado: 0,
      montoCobrado: 0,
      costosPresupuestados: data.costosPresupuestados ?? 0,
      costosReales: 0,
      hhEstimadas: data.hhEstimadas ?? 0,
      hhReales: 0,
      avancePorcentaje: data.avancePorcentaje ?? 0,
      notas: data.notas,
    };
    setState((s) => ({
      ...s,
      obras: [...s.obras, { ...obra, clienteNombre: s.clientes.find((c) => c.id === data.clienteId)?.nombre ?? "" }],
    }));
    return obra;
  }, []);

  const editarObra = useCallback((id: string, data: Partial<Obra>) => {
    setState((s) => ({
      ...s,
      obras: s.obras.map((o) =>
        o.id === id
          ? {
              ...o,
              ...data,
              clienteNombre: data.clienteId
                ? s.clientes.find((c) => c.id === data.clienteId)?.nombre ?? o.clienteNombre
                : o.clienteNombre,
            }
          : o,
      ),
    }));
  }, []);

  const cargarCosto = useCallback((data: Omit<CostoReal, "id">) => {
    const costo: CostoReal = { ...data, id: uid("co") };
    setState((s) => ({
      ...s,
      costos: [costo, ...s.costos],
      obras: s.obras.map((o) => (o.id === data.obraId ? { ...o, costosReales: o.costosReales + data.monto } : o)),
      timeline: [addTimeline(data.obraId, "costo", `Costo cargado: ${data.descripcion}.`), ...s.timeline],
    }));
  }, []);

  const registrarCobranza = useCallback((data: Omit<Cobranza, "id">) => {
    const cobranza: Cobranza = { ...data, id: uid("cb") };
    setState((s) => ({
      ...s,
      cobranzas: [cobranza, ...s.cobranzas],
      obras: s.obras.map((o) =>
        o.id === data.obraId && data.estado === "cobrado" ? { ...o, montoCobrado: o.montoCobrado + data.monto } : o,
      ),
      timeline: [addTimeline(data.obraId, "cobranza", `Cobranza registrada por ${data.monto}.`), ...s.timeline],
    }));
  }, []);

  const cargarAdicional = useCallback((data: Omit<Adicional, "id">) => {
    const adicional: Adicional = { ...data, id: uid("ad") };
    setState((s) => ({
      ...s,
      adicionales: [adicional, ...s.adicionales],
      timeline: [addTimeline(data.obraId, "adicional", `Adicional cargado: ${data.descripcion}.`), ...s.timeline],
    }));
  }, []);

  const cargarParte = useCallback((data: Omit<ParteDiario, "id">) => {
    const parte: ParteDiario = { ...data, id: uid("pd") };
    setState((s) => ({
      ...s,
      partes: [parte, ...s.partes],
      obras: s.obras.map((o) =>
        o.id === data.obraId
          ? {
              ...o,
              hhReales: o.hhReales + (data.hh || 0),
              avancePorcentaje: typeof data.avance === "number" ? data.avance : o.avancePorcentaje,
            }
          : o,
      ),
      timeline: [addTimeline(data.obraId, "parte", `Parte diario: ${data.descripcion}.`), ...s.timeline],
    }));
  }, []);

  const resetDatos = useCallback(() => {
    setState(seed);
  }, []);

  const value: Store = {
    ...state,
    ready,
    crearCliente,
    editarCliente,
    crearObra,
    editarObra,
    cargarCosto,
    registrarCobranza,
    cargarAdicional,
    cargarParte,
    resetDatos,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore debe usarse dentro de StoreProvider");
  return ctx;
}
