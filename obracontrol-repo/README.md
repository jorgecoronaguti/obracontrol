# ObraControl

MVP web para control económico y seguimiento de obras de una constructora pyme.

Stack:
- Next.js 15
- TypeScript
- Tailwind CSS
- Supabase
- Vercel

## Qué incluye

- Dashboard económico.
- Obras.
- Clientes.
- Detalle de obra.
- Monto cotizado vs contratado.
- Monto facturado, cobrado y saldo pendiente.
- Costos presupuestados vs reales.
- Margen esperado y real.
- HH estimadas y reales.
- Base para parte diario, costos, adicionales, cobranzas, documentos y timeline.
- PRD corregido en `docs/PRD.md`.
- SQL Supabase en `supabase/schema.sql`.

## Correr local

```bash
npm install
npm run dev
```

Abrir:

```bash
http://localhost:3000
```

## Crear repo en GitHub

```bash
git init
git add .
git commit -m "Initial ObraControl MVP"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/obracontrol.git
git push -u origin main
```

## Deploy en Vercel

1. Entrar a Vercel.
2. Add New Project.
3. Import Git Repository.
4. Seleccionar `obracontrol`.
5. Framework: Next.js.
6. Deploy.

## Supabase

1. Crear proyecto en Supabase.
2. Ir a SQL Editor.
3. Ejecutar `supabase/schema.sql`.
4. Ejecutar `supabase/seed.sql`.
5. Copiar variables a Vercel:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

En esta primera versión la UI corre con datos mock para validar producto y deploy. La conexión real a Supabase queda preparada para la siguiente iteración.
