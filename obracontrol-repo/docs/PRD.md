# ObraControl — PRD MVP corregido
**Product Requirements Document v1.1**  
Constructora PYME · San Juan / Latinoamérica · Control económico y seguimiento de obras

---

## RESUMEN EJECUTIVO

**Nombre del producto:** ObraControl  
**Versión:** MVP  
**Problema central:** La constructora no puede responder rápido, por obra, cuánto cotizó, cuánto contrató, cuánto facturó, cuánto cobró, cuánto gastó, cuánto falta cobrar y cuál es el margen real.  
**Solución:** Aplicación web simple, sin login en MVP, mobile-first, que centraliza obras, clientes, partes diarios, costos, adicionales, cobranzas, documentos y timeline.  
**Stack:** Next.js 15 · Supabase · Vercel  
**Usuarios objetivo:** Dueño/director, administración, jefe de obra.

---

# 1. Definición del MVP

ObraControl es un panel operativo-financiero para constructoras pyme. No es un ERP. No reemplaza contabilidad, facturación electrónica, RRHH, compras ni stock. Su objetivo inicial es controlar obra, rentabilidad y cobranza.

## Preguntas que debe responder siempre

1. ¿Qué obras están activas?
2. ¿Qué avance tiene cada obra?
3. ¿Cuánto se cotizó?
4. ¿Cuánto se contrató?
5. ¿Cuánto se facturó?
6. ¿Cuánto se cobró?
7. ¿Cuánto falta cobrar?
8. ¿Cuánto se gastó realmente?
9. ¿Qué adicionales existen y cuáles falta cobrar?
10. ¿Cuál es el margen esperado y real de cada obra?
11. ¿Cuántas HH se estimaron y cuántas HH reales se consumieron?

## Módulos del MVP

| Módulo | Problema que resuelve |
|---|---|
| Dashboard general | Estado económico del negocio y alertas |
| Obras | Ficha única por obra |
| Clientes | Datos y obras por cliente |
| Seguimiento de obra | Estado real y avance visible |
| Parte diario | Registro operativo desde celular |
| Costos reales | Gasto real imputado por obra |
| Adicionales | Evitar adicionales ejecutados y no cobrados |
| Cobranzas | Facturado, cobrado, pendiente y vencido |
| Documentos | Cotizaciones, contratos, planos, fotos y comprobantes |
| Timeline | Trazabilidad de hechos y decisiones |

## Fuera del MVP

- Login, permisos y usuarios.
- ERP completo.
- Compras complejas.
- Stock.
- RRHH.
- Contabilidad.
- Facturación electrónica.
- AFIP/bancos.
- App móvil nativa.
- Presupuestador detallado.

---

# 2. Navegación

```
/
/obras
/obras/nueva
/obras/[id]
/clientes
/clientes/[id]
/config
```

## Dashboard `/`

Prioridad visual:
1. Rentabilidad por obra.
2. Cobranza pendiente.
3. Desvíos económicos.
4. Obras con riesgo de pérdida.

KPIs principales:
- Obras activas.
- Monto contratado activo.
- Monto facturado.
- Monto cobrado.
- Saldo pendiente.
- Costos reales acumulados.
- Margen real promedio.
- Adicionales aprobados pendientes de cobro.

Tabla de obras:
- Obra.
- Cliente.
- Estado.
- Avance %.
- Monto cotizado.
- Monto contratado.
- Costos reales.
- Saldo pendiente.
- Margen esperado.
- Margen real.
- Semáforo.

## Obras `/obras` y `/obras/[id]`

Campos de obra:
- Cliente.
- Nombre de obra.
- Tipo: obra civil / remodelación / mantenimiento.
- Estado: activa / pausada / terminada / cancelada.
- Dirección.
- Fecha inicio.
- Fecha fin estimada.
- Fecha fin real.
- Monto cotizado.
- Monto contratado.
- Monto facturado.
- Monto cobrado.
- Saldo pendiente.
- Costos presupuestados.
- Costos reales.
- HH estimadas.
- HH reales.
- Avance % manual.
- Notas.

Pestañas de detalle:
- Resumen.
- Seguimiento.
- Parte diario.
- Costos.
- Adicionales.
- Cobranzas.
- Documentos.
- Timeline.

## Clientes `/clientes`

Campos:
- Nombre / razón social.
- Tipo: persona física / empresa.
- CUIT/DNI.
- Email.
- Teléfono.
- Dirección.
- Notas.

---

# 3. Modelo de datos

## `clientes`
- id uuid PK
- nombre text not null
- tipo text check persona_fisica/empresa
- cuit text
- email text
- telefono text
- direccion text
- notas text
- created_at timestamptz

## `obras`
- id uuid PK
- cliente_id uuid FK clientes
- nombre text not null
- tipo text check obra_civil/remodelacion/mantenimiento
- estado text check activa/pausada/terminada/cancelada
- descripcion text
- direccion text
- fecha_inicio date
- fecha_fin_estimada date
- fecha_fin_real date
- monto_cotizado numeric default 0
- monto_contratado numeric default 0
- monto_facturado numeric default 0
- monto_cobrado numeric default 0
- costos_presupuestados numeric default 0
- hh_estimadas numeric default 0
- hh_reales numeric default 0
- avance_porcentaje integer default 0 check 0..100
- notas text
- created_at timestamptz

## `partes_diarios`
- id uuid PK
- obra_id uuid FK obras
- fecha date not null
- descripcion text not null
- cuadrilla text
- hh_dia numeric default 0
- materiales_usados text
- observaciones text
- clima text
- fotos_urls text[]
- created_at timestamptz

## `costos`
- id uuid PK
- obra_id uuid FK obras
- fecha date not null
- categoria_id uuid FK categorias_costos
- concepto text not null
- proveedor text
- monto numeric not null
- comprobante_url text
- notas text
- created_at timestamptz

## `categorias_costos`
- id uuid PK
- nombre text not null
- activa boolean default true
- created_at timestamptz

## `adicionales`
- id uuid PK
- obra_id uuid FK obras
- descripcion text not null
- monto numeric not null
- estado text check pendiente_aprobacion/aprobado/facturado/cobrado/rechazado
- fecha_solicitud date
- fecha_aprobacion date
- fecha_facturacion date
- fecha_cobro date
- notas text
- created_at timestamptz

## `cuotas_cobranzas`
- id uuid PK
- obra_id uuid FK obras
- descripcion text not null
- monto numeric not null
- fecha_estimada_cobro date
- fecha_real_cobro date
- estado text check pendiente/cobrado/vencido
- notas text
- created_at timestamptz

## `documentos`
- id uuid PK
- obra_id uuid FK obras
- nombre text not null
- tipo text check contrato/plano/foto/certificado/presupuesto/comprobante/otro
- descripcion text
- archivo_url text not null
- created_at timestamptz

## `timeline_eventos`
- id uuid PK
- obra_id uuid FK obras
- tipo text check cambio_estado/costo/adicional/cobro/parte/documento/nota_manual
- descripcion text not null
- referencia_id uuid
- created_at timestamptz

---

# 4. Fórmulas y reglas

- Saldo pendiente = monto_facturado - monto_cobrado.
- Costos reales = SUM(costos.monto) por obra.
- Monto total económico de obra = monto_contratado + adicionales aprobados/cobrados.
- Margen esperado % = (monto_contratado - costos_presupuestados) / monto_contratado × 100.
- Margen real % = (monto_contratado - costos_reales) / monto_contratado × 100.
- Desvío de margen = margen_real - margen_esperado.
- HH desvío = hh_reales - hh_estimadas.
- Cobrado % = monto_cobrado / monto_facturado × 100.
- Avance % = manual.

Reglas:
- Monto cotizado y monto contratado no son lo mismo.
- Los adicionales no deben alterar el monto contratado original.
- Timeline append-only.
- Obra con costos/cobranzas/adicionales no se elimina: se cancela.
- Sin login en MVP.

---

# 5. Alertas

- Margen real menor al 80% del margen esperado.
- Margen real negativo.
- Saldo pendiente mayor a 0 con fecha estimada vencida.
- Adicional aprobado no cobrado.
- Obra activa sin parte diario reciente.
- HH reales mayores a HH estimadas.
- Costos reales mayores a costos presupuestados.

---

# 6. Roadmap

## V1 MVP
- Dashboard.
- CRUD obras/clientes.
- Parte diario.
- Costos reales.
- Cobranzas.
- Adicionales.
- Documentos.
- Timeline.
- Mobile-first.

## V2
- Presupuesto por rubro.
- Importación desde Google Sheets/Excel.
- Reporte PDF de obra.
- Historial de avance.

## V3
- Proyección de margen final.
- Reporte semanal automático.
- Análisis histórico por cliente/tipo de obra.

---

# 7. Stack

- Next.js 15 App Router.
- TypeScript.
- Tailwind CSS.
- Supabase PostgreSQL + Storage.
- Vercel.

---

# 8. Criterio de aceptación

El MVP está listo cuando se puede:
- Cargar una obra desde celular.
- Ver margen esperado y real por obra.
- Ver monto cotizado, contratado, facturado, cobrado y pendiente.
- Cargar costos con comprobante.
- Registrar parte diario con HH.
- Registrar adicionales y cobranzas.
- Ver alertas económicas.
- Ver timeline de cada obra.
