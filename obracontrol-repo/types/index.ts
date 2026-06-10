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

export type CategoriaCosto = "Mano de obra" | "Materiales" | "Subcontratos" | "Equipos" | "Gastos generales";

export type CostoReal = {
  id: string;
  obraId: string;
  fecha: string;
  categoria: CategoriaCosto;
  proveedor?: string;
  descripcion: string;
  monto: number;
  comprobante?: string;
};

export type Cobranza = {
  id: string;
  obraId: string;
  fecha: string;
  monto: number;
  metodo?: string;
  estado: EstadoCobranza;
  nota?: string;
};

export type Adicional = {
  id: string;
  obraId: string;
  fecha: string;
  descripcion: string;
  monto: number;
  estado: EstadoAdicional;
};

export type ParteDiario = {
  id: string;
  obraId: string;
  fecha: string;
  cuadrilla?: string;
  hh: number;
  avance?: number;
  descripcion: string;
  materiales?: string;
  observaciones?: string;
};
