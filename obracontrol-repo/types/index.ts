export type EstadoObra = "activa" | "pausada" | "terminada" | "cancelada";
export type TipoObra = "obra_civil" | "remodelacion" | "mantenimiento";
export type EstadoAdicional = "pendiente_aprobacion" | "aprobado" | "facturado" | "cobrado" | "rechazado";
export type EstadoCobranza = "pendiente" | "cobrado" | "vencido";

export type Cliente = {
  id: string;
  nombre: string;
  tipo: "persona_fisica" | "empresa";
  cuit?: string;
  email?: string;
  telefono?: string;
  direccion?: string;
  notas?: string;
};

export type Obra = {
  id: string;
  clienteId: string;
  clienteNombre: string;
  nombre: string;
  tipo: TipoObra;
  estado: EstadoObra;
  direccion?: string;
  fechaInicio?: string;
  fechaFinEstimada?: string;
  montoCotizado: number;
  montoContratado: number;
  montoFacturado: number;
  montoCobrado: number;
  costosPresupuestados: number;
  costosReales: number;
  hhEstimadas: number;
  hhReales: number;
  avancePorcentaje: number;
  notas?: string;
};

export type TimelineEvento = {
  id: string;
  obraId: string;
  tipo: string;
  descripcion: string;
  createdAt: string;
};
