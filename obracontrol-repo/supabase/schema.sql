create extension if not exists "pgcrypto";

create table if not exists clientes (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  tipo text not null default 'empresa' check (tipo in ('persona_fisica','empresa')),
  cuit text,
  email text,
  telefono text,
  direccion text,
  notas text,
  created_at timestamptz not null default now()
);

create table if not exists categorias_costos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null unique,
  activa boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists obras (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid references clientes(id) on delete restrict,
  nombre text not null,
  tipo text not null default 'obra_civil' check (tipo in ('obra_civil','remodelacion','mantenimiento')),
  estado text not null default 'activa' check (estado in ('activa','pausada','terminada','cancelada')),
  descripcion text,
  direccion text,
  fecha_inicio date,
  fecha_fin_estimada date,
  fecha_fin_real date,
  monto_cotizado numeric(14,2) not null default 0,
  monto_contratado numeric(14,2) not null default 0,
  monto_facturado numeric(14,2) not null default 0,
  monto_cobrado numeric(14,2) not null default 0,
  costos_presupuestados numeric(14,2) not null default 0,
  hh_estimadas numeric(10,2) not null default 0,
  hh_reales numeric(10,2) not null default 0,
  avance_porcentaje integer not null default 0 check (avance_porcentaje between 0 and 100),
  notas text,
  created_at timestamptz not null default now()
);

create table if not exists partes_diarios (
  id uuid primary key default gen_random_uuid(),
  obra_id uuid not null references obras(id) on delete restrict,
  fecha date not null,
  descripcion text not null,
  cuadrilla text,
  hh_dia numeric(10,2) not null default 0,
  materiales_usados text,
  observaciones text,
  clima text,
  fotos_urls text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists costos (
  id uuid primary key default gen_random_uuid(),
  obra_id uuid not null references obras(id) on delete restrict,
  categoria_id uuid references categorias_costos(id) on delete set null,
  fecha date not null,
  concepto text not null,
  proveedor text,
  monto numeric(14,2) not null check (monto >= 0),
  comprobante_url text,
  notas text,
  created_at timestamptz not null default now()
);

create table if not exists adicionales (
  id uuid primary key default gen_random_uuid(),
  obra_id uuid not null references obras(id) on delete restrict,
  descripcion text not null,
  monto numeric(14,2) not null default 0,
  estado text not null default 'pendiente_aprobacion' check (estado in ('pendiente_aprobacion','aprobado','facturado','cobrado','rechazado')),
  fecha_solicitud date,
  fecha_aprobacion date,
  fecha_facturacion date,
  fecha_cobro date,
  notas text,
  created_at timestamptz not null default now()
);

create table if not exists cuotas_cobranzas (
  id uuid primary key default gen_random_uuid(),
  obra_id uuid not null references obras(id) on delete restrict,
  descripcion text not null,
  monto numeric(14,2) not null default 0,
  fecha_estimada_cobro date,
  fecha_real_cobro date,
  estado text not null default 'pendiente' check (estado in ('pendiente','cobrado','vencido')),
  notas text,
  created_at timestamptz not null default now()
);

create table if not exists documentos (
  id uuid primary key default gen_random_uuid(),
  obra_id uuid not null references obras(id) on delete restrict,
  nombre text not null,
  tipo text not null default 'otro' check (tipo in ('contrato','plano','foto','certificado','presupuesto','comprobante','otro')),
  descripcion text,
  archivo_url text not null,
  created_at timestamptz not null default now()
);

create table if not exists timeline_eventos (
  id uuid primary key default gen_random_uuid(),
  obra_id uuid not null references obras(id) on delete restrict,
  tipo text not null check (tipo in ('cambio_estado','costo','adicional','cobro','parte','documento','nota_manual')),
  descripcion text not null,
  referencia_id uuid,
  created_at timestamptz not null default now()
);

create or replace view dashboard_obras as
select
  o.id,
  o.nombre,
  o.estado,
  o.tipo,
  o.avance_porcentaje,
  o.monto_cotizado,
  o.monto_contratado,
  o.monto_facturado,
  o.monto_cobrado,
  greatest(o.monto_facturado - o.monto_cobrado, 0) as saldo_pendiente,
  o.costos_presupuestados,
  o.hh_estimadas,
  o.hh_reales,
  c.nombre as cliente_nombre,
  coalesce(sum(co.monto),0) as costos_reales,
  case when o.monto_contratado > 0 then round(((o.monto_contratado - o.costos_presupuestados) / o.monto_contratado) * 100, 2) else 0 end as margen_esperado_pct,
  case when o.monto_contratado > 0 then round(((o.monto_contratado - coalesce(sum(co.monto),0)) / o.monto_contratado) * 100, 2) else 0 end as margen_real_pct
from obras o
left join clientes c on c.id = o.cliente_id
left join costos co on co.obra_id = o.id
group by o.id, c.nombre;

create index if not exists idx_obras_cliente on obras(cliente_id);
create index if not exists idx_costos_obra on costos(obra_id);
create index if not exists idx_cobranzas_obra on cuotas_cobranzas(obra_id);
create index if not exists idx_adicionales_obra on adicionales(obra_id);
create index if not exists idx_timeline_obra on timeline_eventos(obra_id);
