# Apto

A vault of copy-paste animated components. Each resource ships a React
implementation and a framework-free Webflow port. Free resources are open; Pro
resources are gated behind a member subscription.

Built with Next.js 16, TypeScript, SCSS Modules, GSAP, Lenis and Payload CMS.

## Getting started

### 1. Create a database

Payload needs Postgres. [Neon](https://neon.tech)'s free tier is enough for
development and for early production:

1. Create a project.
2. Copy the **pooled** connection string.

### 2. Configure the environment

```bash
cp .env.example .env.local
```

Fill in:

- `DATABASE_URI` — the connection string from above
- `PAYLOAD_SECRET` — generate one with `openssl rand -hex 32`
- `NEXT_PUBLIC_SITE_URL` — leave as `http://localhost:3000` for development

### 3. Install and run

```bash
npm install
npm run dev
```

Payload creates its tables on first boot. Open
[localhost:3000/admin](http://localhost:3000/admin) and create the first staff
account — the first user to sign up becomes an admin.

The public site is at [localhost:3000](http://localhost:3000).

## Scripts

| Command                      | Purpose                                                               |
| ---------------------------- | --------------------------------------------------------------------- |
| `npm run dev`                | Development server                                                    |
| `npm run build`              | Production build                                                      |
| `npm run typecheck`          | `tsc --noEmit`                                                        |
| `npm run lint`               | ESLint                                                                |
| `npm run format`             | Prettier, write                                                       |
| `npm run format:check`       | Prettier, verify                                                      |
| `npm run generate:types`     | Regenerate `src/payload-types.ts` after a schema change               |
| `npm run generate:importmap` | Regenerate the admin import map after adding a custom admin component |
| `npm run db:migrate:create`  | Scaffold a migration                                                  |
| `npm run db:migrate`         | Run pending migrations                                                |

## Deploying

The app deploys to Vercel as a single project — the admin panel is just a route.
Set `DATABASE_URI`, `PAYLOAD_SECRET` and `NEXT_PUBLIC_SITE_URL` in the project's
environment variables.

Uploads currently write to the local filesystem, which does **not** persist on
Vercel. Move `media` to object storage (`@payloadcms/storage-vercel-blob` or
`@payloadcms/storage-s3`) before shipping to production.

## Documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — how the pieces fit together
- [`docs/CONTENT-MODEL.md`](docs/CONTENT-MODEL.md) — the shape of a resource
- [`docs/CONVENTIONS.md`](docs/CONVENTIONS.md) — SCSS, GSAP and component conventions
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — build order
