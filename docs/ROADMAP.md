# Roadmap

## Done — infrastructure

- Next.js 16 + TypeScript, App Router, Turbopack
- SCSS Modules with a token layer and fluid type scale, light theme only
- Lenis smooth scroll driven by `gsap.ticker`, synced to ScrollTrigger
- GSAP with all plugins registered once
- Payload CMS at `/admin`, Postgres
- Content model: resources, categories, tags, media
- Two-collection auth: `users` (staff) and `members` (subscribers)
- Server-side paywall hook with subscription fields ready for Stripe

Verified: `npm run build`, `npm run typecheck` and `npm run lint` all pass.
Not yet verified end-to-end — the admin panel and database have not been booted
against a real Postgres.

## Next — UI

Built in this order, because each step unblocks the next:

1. **Landing page** — cleared back to a blank stub; being designed section by
   section from scratch. The footer went with it.
2. **Vault index** (`/demo`) — category sidebar, resource grid, search,
   free/locked badges.
3. **Resource detail** (`/demo/[slug]`) — live React preview, copy-paste code
   steps, React/Webflow tabs, docs, attributes table, related resources.
4. **Demo registry** — the map from `react.componentKey` to a real component,
   plus the first button demos.
5. **Locked state** — the upgrade prompt that renders when `resource.locked`.

## Later — dark theme

The semantic token layer is already in place, so this is one override block in
`src/styles/_root.scss` plus whatever control surfaces it. Every colour pair
needs re-checking for contrast against the dark background; the light values
do not carry over.

## Later — accounts and billing

1. **Member auth** — sign-up, log in, session handling against the `members`
   collection.
2. **Saved resources** — the `savedResources` field already exists.
3. **Stripe** — checkout, customer portal, and a webhook that writes `plan`,
   `subscriptionStatus` and `billing.*`. The gate reads those fields already, so
   nothing else changes when this lands.
4. **Plans page**.

## Known gaps

- **Uploads are local-disk.** They will not survive a Vercel deploy. Move `media`
  to `@payloadcms/storage-vercel-blob` or S3 before production.
- **No migrations committed yet.** Payload pushes the schema automatically in
  development; production needs real migrations (`npm run db:migrate:create`).
- **`react.files` duplicates the demo source.** Editors paste code that also
  exists in the repo, and the two can drift. If it bites, read the files from
  disk at build time and drop the field.
- **Static rendering and paid code.** The gate treats unauthenticated build-time
  queries as locked, so any page meant to show full code to subscribers has to
  be dynamic. Decide this per route when building the detail page.
- **No tests.** Worth adding once the content queries and the gate have settled —
  the gate in particular deserves a test that a Pro resource never returns code
  to an anonymous request.
