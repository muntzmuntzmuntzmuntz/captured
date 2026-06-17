# captured

Captured is a mobile-friendly photo commerce platform scaffold for event admins, photographers, and customers. This repository starts with an Angular frontend, a NestJS API, Prisma for data modeling, and PostgreSQL via Docker Compose.

## Project structure

```text
captured/
  apps/
    web/        # Angular app
    api/        # NestJS API
  packages/
    shared/     # Shared types and helpers
  docker-compose.yml
  README.md
```

## Setup

1. Install dependencies from the repo root:

```bash
npm install
```

2. Start PostgreSQL:

```bash
docker compose up -d
```

3. Create the API environment file:

```bash
cp apps/api/.env.example apps/api/.env
```

PowerShell alternative:

```powershell
Copy-Item apps/api/.env.example apps/api/.env
```

4. Generate Prisma client and run the initial migration:

```bash
npm run prisma:generate
npm run prisma:migrate
```

## Run the apps

Run the NestJS API:

```bash
npm run start:api
```

Run the Angular app:

```bash
npm run start:web
```

## Useful commands

Build both apps:

```bash
npm run build
```

Build only the API:

```bash
npm run build:api
```

Build only the frontend:

```bash
npm run build:web
```

Create a new Prisma migration:

```bash
npm run prisma:migrate
```

## Architecture

- `apps/web` contains the Angular client with route-based placeholder pages for browsing events, photo details, authentication, customer purchases, photographer uploads, and admin event management.
- `apps/api` contains the NestJS backend with modular domains for auth, events, photos, orders, payments, webhooks, downloads, storage, and Prisma access.
- `packages/shared` is reserved for shared TypeScript contracts that can be consumed by both apps later.
- Prisma models are designed for event-based photo uploads, post-payment photo access, and future integrations with Cloudflare R2 or S3-compatible storage plus PayMongo checkout and webhook flows.

## Notes

- External integrations are intentionally placeholder-only for now.
- The API includes TODO markers for JWT auth, role guards, PayMongo checkout, webhook verification, signed upload and download URLs, and watermark generation with Sharp.
