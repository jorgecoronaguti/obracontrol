# ObraControl — PRD MVP
**Product Requirements Document v1.0**
Constructora PYME · Latinoamérica · Control de Obras

---

## RESUMEN EJECUTIVO

**Nombre del producto:** ObraControl
**Versión:** MVP (30 días a producción)
**Problema central:** Una constructora pyme no puede responder en tiempo real cuánto ganó, cuánto perdió, ni qué está pasando en cada obra.
**Solución:** Una aplicación web sin login, extremadamente simple, que centraliza obra, costos, cobros y adicionales en un solo lugar, accesible desde celular.
**Stack:** Next.js 15 · Supabase · Vercel
**Usuarios objetivo:** Director/dueño, jefe de obra, administración (1–10 personas)

---

# FASE 1 — DEFINICIÓN DEL MVP

## 1.1 Qué es este producto

ObraControl es un panel de gestión de obras para constructoras pymes que reemplaza múltiples Google Sheets, conversaciones de WhatsApp y PDFs dispersos con una sola fuente de verdad.

No es un ERP. No tiene contabilidad, RRHH, stock, facturación electrónica ni módulos que una empresa de menos de 50 empleados no use.

## 1.2 Preguntas que el sistema debe responder siempre

1. ¿Qué obras están activas?
2. ¿Qué avance tiene cada obra?
3. ¿Cuánto se presupuestó?
4. ¿Cuánto se contrató?
5. ¿Cuánto se gastó realmente?
6. ¿Cuánto se cobró?
7. ¿Cuánto falta cobrar?
8. ¿Qué adicionales existen?
9. ¿Qué problemas tiene cada obra?
10. ¿Cuál es el margen esperado y real de cada obra?

## 1.3 Módulos del MVP y problema que resuelve cada uno

| # | Módulo | Problema que resuelve |
|---|--------|-----------------------|
| 1 | Dashboard General | "No sé en qué estado está el negocio hoy" |
| 2 | Obras | "Tengo la info de cada obra en 5 lugares distintos" |
| 3 | Clientes | "No tengo registro centralizado de contactos y datos de cliente" |
| 4 | Seguimiento de Obra | "El estado de avance lo sé por WhatsApp" |
| 5 | Parte Diario | "Los costos se cargan tarde o no se cargan" |
| 6 | Costos Reales | "No sé cuánto gasté realmente en cada obra" |
| 7 | Adicionales | "Se ejecutan adicionales y después no se cobran" |
| 8 | Cobranzas | "No sé cuánto falta cobrar ni qué cuotas están vencidas" |
| 9 | Documentos | "Planos, contratos y fotos están en varios dispositivos" |
| 10 | Timeline de Obra | "No tengo trazabilidad de decisiones ni historial" |

## 1.4 Lo que deliberadamente NO está en el MVP

- Login y gestión de usuarios/permisos
- Stock de materiales
- Módulo de compras / proveedores
- RRHH y liquidación de sueldos
- Contabilidad y libros contables
- Facturación electrónica
- Integraciones con AFIP, bancos, o ERPs
- Aplicación móvil nativa
- Presupuestador integrado (se carga el resultado final, no se construye)

**Criterio de corte:** Si el dueño de una constructora de 20 empleados no lo usa en la primera semana, no está en el MVP.

---

# FASE 2 — MAPA DE NAVEGACIÓN

## 2.1 Estructura de navegación

```
ObraControl
├── Dashboard General          [/]
├── Obras                      [/obras]
│   ├── Nueva Obra             [/obras/nueva]
│   └── Detalle de Obra        [/obras/:id]
│       ├── Resumen financiero
│       ├── Seguimiento
│       ├── Parte Diario
│       ├── Costos
│       ├── Adicionales
│       ├── Cobranzas
│       ├── Documentos
│       └── Timeline
├── Clientes                   [/clientes]
│   ├── Nuevo Cliente          [/clientes/nuevo]
│   └── Detalle de Cliente     [/clientes/:id]
└── Configuración              [/config]
    └── Categorías de costos
```

## 2.2 Pantallas y componentes por módulo

---

### PANTALLA 1: Dashboard General `/`

**Propósito:** Vista ejecutiva del negocio en tiempo real.

**Componentes:**

- **Barra de resumen (4 KPI cards)**
  - Obras activas (contador)
  - Facturación total activa (suma de contratos)
  - Costos acumulados (suma de costos reales)
  - Cobros pendientes (suma de cuotas no cobradas)

- **Tabla de obras activas**
  - Columnas: Nombre · Cliente · Avance % · Margen esperado · Margen real · Estado
  - Color de fila: verde (margen OK), amarillo (alerta), rojo (margen negativo)
  - Click en fila → Detalle de Obra

- **Panel de alertas**
  - Adicionales sin cobrar (listado)
  - Cuotas vencidas no cobradas
  - Obras con margen real < margen esperado

**Acciones de usuario:**
- Filtrar obras por estado (activa / terminada / pausada)
- Click en obra → ir a detalle
- Click en alerta → ir al módulo correspondiente

---

### PANTALLA 2: Lista de Obras `/obras`

**Componentes:**
- Buscador + filtro por estado/cliente/fecha
- Cards de obra con: nombre, cliente, estado, % avance, margen real
- Botón "Nueva Obra"

**Acciones:**
- Crear obra
- Filtrar y buscar
- Acceder a detalle

---

### PANTALLA 3: Detalle de Obra `/obras/:id`

**Header fijo:**
- Nombre de obra · Cliente · Estado (badge) · % Avance
- Margen esperado vs real (en grande, con color)

**Pestañas internas:**

#### Pestaña: Resumen
- Ficha completa de la obra
- KPIs financieros: presupuesto / contrato / costo real / cobrado / pendiente
- Gauge visual de avance

#### Pestaña: Seguimiento
- Estado general actual (texto libre)
- Último parte diario
- Próximos hitos
- Problemas activos

#### Pestaña: Parte Diario
- Lista de partes con fecha, descripción, responsable
- Formulario de carga rápida (fecha · descripción · cuadrilla · materiales usados · observaciones)
- Fotos adjuntas por parte

#### Pestaña: Costos
- Tabla de costos reales: fecha · categoría · concepto · monto · comprobante (foto/PDF)
- Totales por categoría
- Comparación presupuesto vs real por categoría
- Botón "Cargar costo"

#### Pestaña: Adicionales
- Lista de adicionales: descripción · monto · estado (pendiente aprobación / aprobado / cobrado)
- Botón "Nuevo adicional"
- Alerta si hay adicionales aprobados no facturados

#### Pestaña: Cobranzas
- Plan de cobros con cuotas: descripción · monto · fecha esperada · estado (cobrado/pendiente/vencido)
- Total cobrado / total pendiente
- Botón "Registrar cobro"

#### Pestaña: Documentos
- Listado de documentos: nombre · tipo · fecha · descripción
- Upload de archivos (PDF, imagen)
- Categorías: Contrato · Plano · Foto · Certificado · Otro

#### Pestaña: Timeline
- Historial cronológico de todos los eventos de la obra
- Entradas automáticas: cambio de estado, carga de costo, nuevo adicional, cobro registrado, parte diario
- Entradas manuales: notas, decisiones importantes
- No se puede editar ni borrar (trazabilidad completa)

---

### PANTALLA 4: Clientes `/clientes`

**Componentes:**
- Lista de clientes con nombre, obras asociadas, monto total contratado
- Botón "Nuevo Cliente"
- Detalle: datos de contacto + listado de obras del cliente

---

### PANTALLA 5: Configuración `/config`

**Componentes:**
- Gestión de categorías de costos (crear, renombrar, desactivar)
- Nombre y datos de la empresa (para documentos)

---

# FASE 3 — MODELO DE DATOS

## 3.1 Tablas principales

---

### `clientes`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid PK | — |
| nombre | text NOT NULL | Nombre o razón social |
| tipo | enum | persona_fisica / empresa |
| cuit | text | CUIT/RUT |
| email | text | — |
| telefono | text | — |
| direccion | text | — |
| notas | text | — |
| created_at | timestamp | — |

---

### `obras`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid PK | — |
| nombre | text NOT NULL | — |
| cliente_id | uuid FK → clientes | — |
| estado | enum | activa / pausada / terminada / cancelada |
| tipo | enum | obra_civil / remodelacion / mantenimiento |
| descripcion | text | — |
| direccion | text | — |
| fecha_inicio | date | — |
| fecha_fin_estimada | date | — |
| fecha_fin_real | date | — |
| monto_presupuestado | numeric | Presupuesto interno de costos |
| monto_contratado | numeric | Valor del contrato con cliente |
| avance_porcentaje | integer | 0–100, cargado manualmente |
| margen_esperado_porcentaje | numeric | Calculado: (contrato - presupuesto) / contrato |
| notas | text | — |
| created_at | timestamp | — |

---

### `partes_diarios`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid PK | — |
| obra_id | uuid FK → obras | — |
| fecha | date NOT NULL | — |
| descripcion | text NOT NULL | Qué se hizo |
| cuadrilla | text | Personal presente |
| materiales_usados | text | Descripción libre |
| observaciones | text | Problemas, novedades |
| clima | text | — |
| created_at | timestamp | — |

---

### `costos`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid PK | — |
| obra_id | uuid FK → obras | — |
| fecha | date NOT NULL | — |
| categoria_id | uuid FK → categorias_costos | — |
| concepto | text NOT NULL | Descripción del gasto |
| proveedor | text | — |
| monto | numeric NOT NULL | — |
| comprobante_url | text | URL del archivo adjunto |
| notas | text | — |
| created_at | timestamp | — |

---

### `categorias_costos`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid PK | — |
| nombre | text NOT NULL | Ej: Mano de obra, Materiales, Subcontratos, Equipos, Gastos generales |
| activa | boolean | — |

---

### `adicionales`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid PK | — |
| obra_id | uuid FK → obras | — |
| descripcion | text NOT NULL | — |
| monto | numeric NOT NULL | — |
| estado | enum | pendiente_aprobacion / aprobado / cobrado / rechazado |
| fecha_solicitud | date | — |
| fecha_aprobacion | date | — |
| fecha_cobro | date | — |
| notas | text | — |
| created_at | timestamp | — |

---

### `cuotas_cobranzas`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid PK | — |
| obra_id | uuid FK → obras | — |
| descripcion | text NOT NULL | Ej: "Anticipo", "Certificado 1", "Final" |
| monto | numeric NOT NULL | — |
| fecha_esperada | date | — |
| fecha_cobro_real | date | — |
| estado | enum | pendiente / cobrado / vencido |
| notas | text | — |
| created_at | timestamp | — |

---

### `documentos`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid PK | — |
| obra_id | uuid FK → obras | — |
| nombre | text NOT NULL | — |
| tipo | enum | contrato / plano / foto / certificado / presupuesto / otro |
| descripcion | text | — |
| archivo_url | text NOT NULL | URL en Supabase Storage |
| created_at | timestamp | — |

---

### `timeline_eventos`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid PK | — |
| obra_id | uuid FK → obras | — |
| tipo | enum | cambio_estado / costo / adicional / cobro / parte / documento / nota_manual |
| descripcion | text NOT NULL | — |
| referencia_id | uuid | ID del objeto relacionado (opcional) |
| created_at | timestamp | — |

---

## 3.2 Relaciones clave

```
clientes ──< obras ──< partes_diarios
                  ──< costos >── categorias_costos
                  ──< adicionales
                  ──< cuotas_cobranzas
                  ──< documentos
                  ──< timeline_eventos
```

## 3.3 Estados y transiciones

### Estado de Obra
```
activa → pausada → activa
activa → terminada
activa → cancelada
```

### Estado de Adicional
```
pendiente_aprobacion → aprobado → cobrado
pendiente_aprobacion → rechazado
```

### Estado de Cuota
```
pendiente → cobrado
pendiente → vencido (automático por fecha)
vencido → cobrado
```

---

# FASE 4 — REGLAS DE NEGOCIO

## 4.1 Fórmulas principales

```
Margen esperado (%) = (monto_contratado - monto_presupuestado) / monto_contratado × 100

Costo real acumulado = SUM(costos.monto) WHERE obra_id = X

Margen real (%) = (monto_contratado - costo_real_acumulado) / monto_contratado × 100

Total adicionales aprobados = SUM(adicionales.monto) WHERE obra_id = X AND estado IN ('aprobado', 'cobrado')

Total cobrado = SUM(cuotas.monto) WHERE obra_id = X AND estado = 'cobrado'

Total pendiente de cobro = SUM(cuotas.monto) WHERE obra_id = X AND estado IN ('pendiente', 'vencido')

Pendiente de cobro incluyendo adicionales aprobados no cobrados =
  total_pendiente_cuotas + SUM(adicionales.monto WHERE estado = 'aprobado')
```

## 4.2 Alertas automáticas

| Alerta | Condición | Dónde se muestra |
|--------|-----------|------------------|
| Margen en riesgo | margen_real < margen_esperado × 0.80 | Dashboard + fila en rojo |
| Margen negativo | margen_real < 0 | Dashboard + badge rojo en obra |
| Cuota vencida | fecha_esperada < hoy AND estado = 'pendiente' | Dashboard + pestaña Cobranzas |
| Adicional sin cobrar | adicional.estado = 'aprobado' AND fecha_aprobacion < hoy - 30 días | Dashboard + pestaña Adicionales |
| Obra sin parte diario | última fecha de parte > 3 días hábiles | Dashboard |
| Obra sin avance actualizado | avance_porcentaje no modificado en > 7 días con estado 'activa' | Dashboard |

## 4.3 Automatizaciones mínimas

1. **Estado de cuota → vencido:** cron diario que actualiza cuotas cuya `fecha_esperada < hoy` y `estado = 'pendiente'` a `estado = 'vencido'`.

2. **Entrada de timeline automática:** cada vez que se crea/modifica un costo, adicional, cuota, parte diario o documento, se inserta un registro en `timeline_eventos`.

3. **Cálculo de margen real:** campo calculado en tiempo real (no almacenado), derivado de SUM de costos al momento de visualizar.

4. **Recalculo del margen esperado:** se actualiza cuando se edita `monto_contratado` o `monto_presupuestado`.

## 4.4 Reglas de integridad

- No se puede eliminar una obra con costos, adicionales o cuotas cargadas. Solo se puede cancelar.
- El timeline nunca se puede editar ni eliminar (append-only).
- Una cuota cobrada no puede volver a estado pendiente (solo con nota manual en timeline).
- El avance (%) es siempre ingresado manualmente. No se calcula automáticamente.
- Los adicionales cobrados no se suman al `monto_contratado` de la obra (se llevan aparte para no distorsionar el contrato original).

---

# FASE 5 — KPIs Y DASHBOARD EJECUTIVO

## 5.1 KPIs de nivel negocio (Dashboard)

| KPI | Fórmula | Frecuencia |
|-----|---------|------------|
| Obras activas | COUNT obras WHERE estado = 'activa' | Tiempo real |
| Facturación activa total | SUM monto_contratado WHERE estado = 'activa' | Tiempo real |
| Costo acumulado total | SUM costos de obras activas | Tiempo real |
| Cobros pendientes | SUM cuotas pendientes + vencidas | Tiempo real |
| Margen promedio real | AVG margen_real de obras activas | Tiempo real |
| Adicionales sin cobrar | SUM adicionales aprobados no cobrados | Tiempo real |

## 5.2 KPIs de nivel obra (Detalle)

| KPI | Cálculo |
|-----|---------|
| Avance % | Manual |
| % Costo ejecutado | costo_real / monto_presupuestado × 100 |
| Margen esperado % | (contrato - presupuesto) / contrato × 100 |
| Margen real % | (contrato - costo_real) / contrato × 100 |
| Desvío de margen | margen_real - margen_esperado (puede ser negativo) |
| Cobrado % | total_cobrado / monto_contratado × 100 |
| Adicionales / Contrato % | total_adicionales / monto_contratado × 100 |

## 5.3 Semáforo de obras

| Color | Condición |
|-------|-----------|
| Verde | margen_real ≥ margen_esperado × 0.9 |
| Amarillo | margen_real ≥ margen_esperado × 0.7 AND < × 0.9 |
| Rojo | margen_real < margen_esperado × 0.7 OR margen_real < 0 |

---

# FASE 6 — ROADMAP

## V1 — MVP (0–30 días)
**Objetivo:** Reemplazar los Sheets. Tener todo en un lugar.

- Dashboard General con alertas
- CRUD completo de Obras y Clientes
- Seguimiento manual (avance %, estado)
- Parte Diario (texto + fotos)
- Costos reales con categorías
- Adicionales con estados
- Cobranzas por cuotas
- Documentos (upload)
- Timeline automático
- Funciona perfecto en celular
- Deploy en Vercel + Supabase

**Criterio de éxito:** El dueño puede responder las 10 preguntas clave en menos de 30 segundos desde el celular.

---

## V2 — Control avanzado (30–90 días)
**Objetivo:** Comparar presupuesto vs real con mayor granularidad.

- Presupuesto por categoría (no solo total): cargar el desglose del presupuesto por rubro
- Comparación presupuesto vs real por categoría con visualización tipo barra
- Notificaciones vía WhatsApp o Telegram cuando hay alertas críticas
- Exportación a PDF del resumen de obra (para cliente o banco)
- Filtros avanzados en dashboard: por fecha, cliente, tipo de obra
- Historial de avance % (gráfico de progresión temporal)
- Indicador de velocidad de gasto (burn rate)

---

## V3 — Inteligencia operativa (90–180 días)
**Objetivo:** Aprender del negocio y proyectar.

- Proyección de margen final basada en tendencia de costos actual
- Análisis de rentabilidad histórica por tipo de obra / cliente / año
- Reportes periódicos automáticos (resumen semanal por email/WhatsApp)
- Módulo de subcontratos (seguimiento de contratos con terceros por obra)
- Comparación entre obras: cuál tipo de obra es más rentable
- Dashboard de cobranzas consolidado con aging report

**Fuera del roadmap deliberadamente:** Contabilidad, stock, RRHH, app nativa.

---

# FASE 7 — ARQUITECTURA TÉCNICA

## 7.1 Stack recomendado

| Capa | Tecnología | Justificación |
|------|-----------|---------------|
| Frontend | Next.js 15 (App Router) | SSR + componentes de servidor, óptimo para mobile |
| UI | Tailwind CSS 4 + shadcn/ui | Rápido de construir, accesible, responsive |
| Base de datos | Supabase (PostgreSQL) | Auth, Storage, Realtime y DB en uno, free tier generoso |
| Almacenamiento archivos | Supabase Storage | Integrado, sin configuración adicional |
| Deploy | Vercel | Integración nativa con Next.js, preview deployments |
| Hosting DB | Supabase Cloud | Administrado, sin costo de infra inicial |

## 7.2 Estructura de carpetas (Next.js App Router)

```
/app
  /page.tsx                     → Dashboard General
  /obras
    /page.tsx                   → Lista de obras
    /nueva/page.tsx             → Formulario nueva obra
    /[id]/page.tsx              → Detalle con pestañas
    /[id]/costos/page.tsx       → (opcional: rutas anidadas)
  /clientes
    /page.tsx
    /[id]/page.tsx
  /config/page.tsx

/components
  /ui/                          → shadcn/ui base
  /dashboard/                   → KpiCard, AlertPanel, ObrasTable
  /obras/                       → ObraCard, ObraForm, ObraDetalle
  /costos/                      → CostoForm, CostosTabla
  /adicionales/                 → AdicionalForm, AdicionalesList
  /cobranzas/                   → CuotaForm, CobranzasTabla
  /partes/                      → ParteDiarioForm, PartesList
  /timeline/                    → TimelineItem, TimelineList
  /documentos/                  → DocumentoUpload, DocumentosList

/lib
  /supabase/
    /client.ts                  → createBrowserClient
    /server.ts                  → createServerClient
  /queries/                     → funciones de consulta por módulo
  /formulas.ts                  → margen, totales, alertas
  /types.ts                     → tipos TypeScript de todas las tablas

/hooks
  /useObra.ts
  /useCostos.ts
  /useDashboard.ts
```

## 7.3 Supabase: configuración mínima

**Row Level Security (RLS):** Para el MVP sin login, deshabilitar RLS o usar una policy abierta. Si en V2 se agrega autenticación, habilitar RLS por `user_id`.

**Supabase Storage buckets:**
- `documentos-obra` → PDFs, planos, contratos (max 50MB)
- `fotos-partes` → Fotos de partes diarios (max 10MB, compresión en cliente)

**Funciones de base de datos recomendadas:**
```sql
-- Vista materializada para dashboard (actualizable)
CREATE VIEW dashboard_obras AS
SELECT
  o.id,
  o.nombre,
  o.estado,
  o.monto_contratado,
  o.monto_presupuestado,
  o.avance_porcentaje,
  COALESCE(SUM(c.monto), 0) AS costo_real,
  COALESCE((SELECT SUM(monto) FROM cuotas_cobranzas WHERE obra_id = o.id AND estado = 'cobrado'), 0) AS total_cobrado,
  COALESCE((SELECT SUM(monto) FROM adicionales WHERE obra_id = o.id AND estado IN ('aprobado','cobrado')), 0) AS adicionales_aprobados
FROM obras o
LEFT JOIN costos c ON c.obra_id = o.id
GROUP BY o.id;
```

## 7.4 Deploy en Vercel

- Variables de entorno: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Preview deployment por rama (para QA antes de producir)
- Dominio personalizado: `obras.tuempresa.com`
- Sin configuración de servidor: completamente serverless

## 7.5 Consideraciones mobile-first

- Todas las vistas con layout de una columna en mobile (< 640px)
- Botones de acción flotantes (FAB) para acciones primarias
- Formularios de carga de costos y partes diarios optimizados para teclado táctil
- Cámara nativa para fotos en partes diarios (input type="file" accept="image/*" capture="environment")
- Touch targets mínimo 44px
- Sin tablas horizontales en mobile: reemplazar por cards apiladas

---

# FASE 8 — PRD PARA DESARROLLADOR / PROMPT MAESTRO

## PROMPT MAESTRO — ObraControl MVP

Copiar y pegar este bloque como prompt en **Vercel v0**, **Claude Code** o **Lovable**:

---

```
Construí una aplicación web llamada ObraControl para gestión de obras de una constructora pyme.

STACK OBLIGATORIO:
- Next.js 15 con App Router
- TypeScript
- Tailwind CSS 4
- shadcn/ui (tema dark)
- Supabase (PostgreSQL + Storage)
- Vercel para deploy

RESTRICCIONES ABSOLUTAS:
- Sin login ni autenticación en el MVP
- Sin módulos de stock, RRHH, contabilidad ni compras
- Mobile-first: funcionar perfecto en celular
- Español como idioma de toda la UI
- Simple: un dueño de constructora sin conocimientos técnicos debe poder usarlo el día 1

MÓDULOS A CONSTRUIR (en este orden):

1. DASHBOARD GENERAL /
   - 4 KPI cards: obras activas, facturación total activa, costo acumulado, cobros pendientes
   - Tabla de obras activas con semáforo de margen (verde/amarillo/rojo)
   - Panel de alertas: cuotas vencidas, adicionales sin cobrar, obras sin parte diario reciente

2. OBRAS /obras y /obras/[id]
   Lista y detalle con pestañas: Resumen · Parte Diario · Costos · Adicionales · Cobranzas · Documentos · Timeline

   Campos de obra: nombre, cliente, estado (activa/pausada/terminada/cancelada), tipo (obra_civil/remodelacion/mantenimiento), descripcion, direccion, fecha_inicio, fecha_fin_estimada, monto_presupuestado, monto_contratado, avance_porcentaje (manual), notas.

3. CLIENTES /clientes y /clientes/[id]
   CRUD básico: nombre, tipo (persona/empresa), cuit, email, teléfono, dirección, notas.
   Vista de detalle muestra obras asociadas.

4. COSTOS (dentro de obra)
   Tabla con: fecha, categoría, concepto, proveedor, monto, comprobante (URL a Supabase Storage).
   Categorías configurables en /config.
   Totales por categoría + comparación con presupuesto.

5. ADICIONALES (dentro de obra)
   Lista con: descripción, monto, estado (pendiente_aprobacion/aprobado/cobrado/rechazado), fechas.
   Alerta si hay adicionales aprobados hace más de 30 días sin cobrar.

6. COBRANZAS (dentro de obra)
   Cuotas con: descripción, monto, fecha esperada, estado (pendiente/cobrado/vencido).
   Cron o trigger diario que cambia pendiente → vencido cuando fecha_esperada < hoy.

7. PARTE DIARIO (dentro de obra)
   Formulario: fecha, descripción, cuadrilla, materiales usados, observaciones, fotos (upload).
   Lista de partes ordenados por fecha desc.

8. DOCUMENTOS (dentro de obra)
   Upload de archivos (PDF, imágenes). Campos: nombre, tipo (contrato/plano/foto/certificado/otro), descripción.
   Almacenado en Supabase Storage bucket "documentos-obra".

9. TIMELINE (dentro de obra)
   Historial append-only. Entradas automáticas al crear/modificar costos, adicionales, cuotas, partes.
   Entradas manuales (notas). No se puede editar ni borrar.

10. CONFIGURACIÓN /config
    Gestión de categorías de costos (crear, renombrar, activar/desactivar).

FÓRMULAS CLAVE (calcular en tiempo real, no almacenar):
- margen_esperado_pct = (monto_contratado - monto_presupuestado) / monto_contratado × 100
- costo_real = SUM(costos.monto) de la obra
- margen_real_pct = (monto_contratado - costo_real) / monto_contratado × 100
- total_cobrado = SUM(cuotas.monto WHERE estado = 'cobrado')
- total_pendiente = SUM(cuotas.monto WHERE estado IN ('pendiente','vencido'))

ALERTAS (mostrar en dashboard y en detalle de obra):
- margen_real < margen_esperado × 0.8 → alerta amarilla
- margen_real < 0 → alerta roja
- cuota vencida sin cobrar → alerta
- adicional aprobado > 30 días sin cobrar → alerta
- obra sin parte diario en últimos 3 días hábiles → alerta

MODELO DE DATOS (Supabase):
Tablas: clientes, obras, partes_diarios, costos, categorias_costos, adicionales, cuotas_cobranzas, documentos, timeline_eventos.
Ver esquema completo en sección Fase 3 del PRD.

DISEÑO:
- shadcn/ui tema dark
- Semáforo de colores: verde (margen OK), amarillo (riesgo), rojo (pérdida)
- Mobile-first con FAB para acciones principales en mobile
- Input de fotos con cámara nativa en mobile (capture="environment")
- Touch targets mínimo 44px
- Navegación con sidebar colapsable en desktop, bottom tabs en mobile

CALIDAD:
- TypeScript estricto en todo el proyecto
- Tipos generados desde Supabase schema
- Loading states en todas las operaciones async
- Error handling con toast notifications
- Formularios con react-hook-form + zod validation
```

---

## CRITERIOS DE ACEPTACIÓN DEL MVP

El MVP está listo cuando el dueño de la constructora puede:

1. Cargar una obra nueva en menos de 2 minutos desde el celular
2. Ver el margen real de cada obra en el dashboard sin hacer cálculos
3. Cargar un costo con foto del comprobante desde el celular
4. Registrar un adicional y marcarlo como cobrado
5. Ver qué cuotas están vencidas sin abrir un Sheet
6. Saber qué obra está en riesgo financiero antes de que sea tarde
7. Cargar un parte diario en 30 segundos
8. Subir un plano o contrato y encontrarlo en 10 segundos
9. Ver el historial completo de decisiones de una obra
10. Explicarle a un cliente cuánto se cobró y cuánto falta en 1 minuto

---

*ObraControl MVP — PRD v1.0*
*Generado como documento de especificación para constructora pyme latinoamericana*
*Stack: Next.js 15 · Supabase · Vercel*
