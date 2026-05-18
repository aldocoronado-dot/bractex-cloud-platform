# Bractex - Arquitectura Cloud

## Objetivo

Bractex es una plataforma de gestion para negocio textil y de moda. El avance actual transforma el frontend local en una arquitectura full stack preparada para nube:

- Frontend: React, Vite y Tailwind CSS.
- Backend: Node.js y Express.
- Base de datos: PostgreSQL administrada en Supabase.
- ORM: Prisma.
- Seguridad: JWT, bcrypt, Helmet, CORS y rate limits.
- Documentacion: Swagger/OpenAPI y documentacion tecnica.
- Testing: Vitest y Supertest.

## Arquitectura

```txt
Usuario
  -> Vercel: React/Vite
  -> Render/Railway: Express API
  -> Supabase: PostgreSQL
```

El frontend consume `VITE_API_URL`. El backend usa `DATABASE_URL` y `DIRECT_URL` para conectarse a Supabase PostgreSQL mediante Prisma.

## Capas Backend

```txt
server/src
├── app.js
├── index.js
├── config
├── controllers
├── docs
├── middleware
├── routes
├── services
├── utils
└── validators
```

- `routes`: define endpoints.
- `controllers`: adapta HTTP a servicios.
- `services`: contiene reglas de negocio.
- `validators`: valida payloads con Zod.
- `middleware`: autenticacion, autorizacion, rate limits y errores.
- `config`: variables y Prisma Client.

## Roles

- `ADMIN`: administra productos, usuarios, ventas, pedidos y cotizaciones.
- `SALES`: registra ventas y pedidos por sede.
- `CLIENT`: consulta catalogo, favoritos y cotizaciones.

El registro publico solo crea usuarios `CLIENT`.

## Seguridad

- Passwords cifrados con `bcrypt`.
- Sesiones con JWT Bearer Token.
- Rutas protegidas por `authenticate`.
- Rutas restringidas por `authorize`.
- Helmet para cabeceras HTTP seguras.
- CORS limitado por `FRONTEND_URL`.
- Rate limits en login, registro y recuperacion.
- Errores JSON estructurados.

## Endpoints

Base local:

```txt
http://localhost:4000/api
```

Autenticacion:

- `POST /auth/login`
- `POST /auth/register`
- `POST /auth/recover-password`
- `POST /auth/reset-password`
- `GET /auth/me`

Productos:

- `GET /products`
- `GET /products/filters`
- `GET /products/:id`
- `POST /products` ADMIN
- `PUT /products/:id` ADMIN
- `DELETE /products/:id` ADMIN

Favoritos:

- `GET /favorites`
- `POST /favorites/:productId`
- `DELETE /favorites/:productId`

Cotizaciones:

- `POST /quotes`
- `GET /quotes` ADMIN/SALES

Pedidos:

- `POST /orders` ADMIN/SALES
- `GET /orders` ADMIN/SALES
- `PATCH /orders/:id/status` ADMIN/SALES

Ventas:

- `POST /sales` ADMIN/SALES
- `GET /sales` ADMIN/SALES

Dashboards:

- `GET /dashboard/admin` ADMIN
- `GET /dashboard/sales` SALES

Usuarios:

- `GET /users` ADMIN
- `PATCH /users/:id` ADMIN

Swagger:

```txt
http://localhost:4000/api/docs
```

## Variables de entorno

Crear `.env` desde `.env.example`.

```txt
VITE_API_URL=http://localhost:4000/api
PORT=4000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=clave_larga_segura
JWT_EXPIRES_IN=8h
DATABASE_URL=postgresql://...
DIRECT_URL=postgresql://...
SUPABASE_URL=https://...
SUPABASE_KEY=...
WHATSAPP_AREQUIPA=51941360439
WHATSAPP_LIMA=51999999999
```

## Supabase

1. Crear proyecto en Supabase.
2. Copiar la cadena PostgreSQL desde Project Settings -> Database.
3. Pegar en `DATABASE_URL` y `DIRECT_URL`.
4. Ejecutar:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

El seed crea:

- Admin: `admin@bractex.com` / `BractexAdmin2026`
- Ventas: `arequipa@bractex.com` / `Arequipa2026`
- Cliente: `cliente@bractex.com` / `Cliente2026`
- 2 sedes
- 60 productos
- 20 pedidos
- 20 cotizaciones
- ventas de prueba

## Flujo de cotizacion WhatsApp

1. Cliente entra al catalogo.
2. Busca y filtra modelos de referencia.
3. Agrega productos a favoritos.
4. Presiona `Solicitar Cotizacion`.
5. Completa nombre, cantidad, nivel, telefono, sede y observaciones.
6. Backend crea cotizacion en PostgreSQL.
7. Backend genera URL `wa.me` con mensaje dinamico.
8. Frontend abre WhatsApp con el texto listo para enviar.

## Despliegue

### Frontend en Vercel

- Importar repositorio.
- Framework: Vite.
- Build: `npm run build`.
- Output: `dist`.
- Variable: `VITE_API_URL=https://tu-api.render.com/api`.

### Backend en Render

- Crear Web Service.
- Build: `npm install && npm run prisma:generate`.
- Start: `npm start`.
- Variables: `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `FRONTEND_URL`, `SUPABASE_URL`, `SUPABASE_KEY`.

### Backend en Railway

- Usar `railway.json`.
- Agregar las mismas variables cloud.
- Ejecutar migraciones con un job/manual command.

## Pruebas

```bash
npm run test:api
```

Pruebas actuales:

- Health check.
- Validacion de login.
- Login con JWT.
- Rechazo de ruta protegida sin token.
- Listado de productos.

## Diagrama de base de datos

El diagrama editable esta en:

```txt
docs/database-diagram.mmd
```

Se puede abrir en Mermaid Live Editor o en VS Code con extension Mermaid.
