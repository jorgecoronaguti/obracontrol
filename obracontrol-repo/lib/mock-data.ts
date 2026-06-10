import type { Adicional, Cliente, Cobranza, CostoReal, Obra, ParteDiario, TimelineEvento } from "@/types";

export const clientes: Cliente[] = [
  { id: "c1", nombre: "San Francisco", tipo: "empresa", cuit: "30-00000000-1", telefono: "2640000000" },
  { id: "c2", nombre: "La Estrella", tipo: "empresa", cuit: "30-00000000-2", telefono: "2640000001" },
  { id: "c3", nombre: "MESS", tipo: "empresa", cuit: "30-00000000-3" }
];

export const obras: Obra[] = [
  {
    id: "o1",
    clienteId: "c1",
    clienteNombre: "San Francisco",
    nombre: "Galpón San Francisco",
    tipo: "obra_civil",
    estado: "activa",
    direccion: "San Juan",
    fechaInicio: "2026-06-01",
    fechaFinEstimada: "2026-08-15",
    montoCotizado: 52000000,
    montoContratado: 50700000,
    montoFacturado: 30000000,
    montoCobrado: 18000000,
    costosPresupuestados: 49900000,
    costosReales: 28500000,
    hhEstimadas: 820,
    hhReales: 430,
    avancePorcentaje: 48
  },
  {
    id: "o2",
    clienteId: "c2",
    clienteNombre: "La Estrella",
    nombre: "Remodelación La Estrella B",
    tipo: "remodelacion",
    estado: "activa",
    direccion: "San Juan",
    fechaInicio: "2026-05-20",
    fechaFinEstimada: "2026-07-10",
    montoCotizado: 18500000,
    montoContratado: 18000000,
    montoFacturado: 11000000,
    montoCobrado: 7000000,
    costosPresupuestados: 13200000,
    costosReales: 11800000,
    hhEstimadas: 360,
    hhReales: 310,
    avancePorcentaje: 65
  },
  {
    id: "o3",
    clienteId: "c3",
    clienteNombre: "MESS",
    nombre: "Mantenimiento MESS",
    tipo: "mantenimiento",
    estado: "pausada",
    direccion: "San Juan",
    fechaInicio: "2026-05-01",
    fechaFinEstimada: "2026-06-30",
    montoCotizado: 8500000,
    montoContratado: 8500000,
    montoFacturado: 8500000,
    montoCobrado: 4500000,
    costosPresupuestados: 5100000,
    costosReales: 6200000,
    hhEstimadas: 120,
    hhReales: 155,
    avancePorcentaje: 80
  }
];

export const timeline: TimelineEvento[] = [
  { id: "t1", obraId: "o1", tipo: "parte", descripcion: "Se cargó parte diario con avance de estructura.", createdAt: "2026-06-10" },
  { id: "t2", obraId: "o1", tipo: "costo", descripcion: "Costo cargado: materiales de obra.", createdAt: "2026-06-09" },
  { id: "t3", obraId: "o2", tipo: "adicional", descripcion: "Adicional pendiente de aprobación.", createdAt: "2026-06-08" }
];

export const costos: CostoReal[] = [
  { id: "co1", obraId: "o1", fecha: "2026-06-09", categoria: "Materiales", proveedor: "Corralón Sur", descripcion: "Cemento y hierro", monto: 4200000 },
  { id: "co2", obraId: "o1", fecha: "2026-06-05", categoria: "Mano de obra", descripcion: "Cuadrilla estructura", monto: 3100000 },
  { id: "co3", obraId: "o2", fecha: "2026-06-04", categoria: "Subcontratos", proveedor: "Electric SRL", descripcion: "Instalación eléctrica", monto: 2800000 }
];

export const cobranzas: Cobranza[] = [
  { id: "cb1", obraId: "o1", fecha: "2026-06-01", monto: 18000000, metodo: "Transferencia", estado: "cobrado" },
  { id: "cb2", obraId: "o2", fecha: "2026-05-28", monto: 7000000, metodo: "Cheque", estado: "cobrado" }
];

export const adicionales: Adicional[] = [
  { id: "ad1", obraId: "o2", fecha: "2026-06-08", descripcion: "Refuerzo de losa no contemplado", monto: 1500000, estado: "pendiente_aprobacion" }
];

export const partes: ParteDiario[] = [
  { id: "pd1", obraId: "o1", fecha: "2026-06-10", cuadrilla: "Cuadrilla A", hh: 48, avance: 48, descripcion: "Avance de estructura", materiales: "Cemento, hierro", observaciones: "Sin novedades" }
];
