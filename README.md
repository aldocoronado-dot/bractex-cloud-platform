# Bractex Cloud Platform

Bractex es una plataforma de gestion para moda/textil con frontend premium y backend cloud-ready.

## Stack

- React + Vite
- Tailwind CSS
- React Router v6
- Node.js + Express
- PostgreSQL en Supabase
- Prisma ORM
- JWT + bcrypt
- Helmet, CORS y express-rate-limit
- Swagger/OpenAPI
- Vitest + Supertest

## Instalacion

```bash
npm install
```

Crear `.env`:

```bash
copy .env.example .env
```

Configurar `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `FRONTEND_URL` y `VITE_API_URL`.

## Base de datos

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

## Ejecutar

Backend:

```bash
npm run dev:api
```

Frontend:

```bash
npm run dev
```

Ambos:

```bash
npm run dev:full
```

## Pruebas

```bash
npm run test:api
```

## Documentacion API

Con backend activo:

```txt
http://localhost:4000/api/docs
```

## Credenciales seed

```txt
Admin: admin@bractex.com / BractexAdmin2026
Ventas: arequipa@bractex.com / Arequipa2026
Cliente: cliente@bractex.com / Cliente2026
```

## Documentacion tecnica completa

Ver:

```txt
docs/ARCHITECTURE.md
docs/database-diagram.mmd
```
