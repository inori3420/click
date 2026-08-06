@AGENTS.md

# Apto

A vault of copy-paste animated components, modelled on osmo.supply. Each entry
("resource") ships a React implementation plus a framework-free Webflow port.
Free resources are open; Pro resources are gated behind a member subscription.

Buttons are the launch category. Text animations, page transitions and scroll
animations follow — **nothing in the codebase should be button-specific.**

## Stack

| Concern       | Choice                 | Notes                                                                          |
| ------------- | ---------------------- | ------------------------------------------------------------------------------ |
| Framework     | Next.js 16, App Router | Turbopack by default. Read `node_modules/next/dist/docs/` before using an API. |
| Language      | TypeScript, strict     |                                                                                |
| Styling       | SCSS Modules           | No Tailwind. See `docs/CONVENTIONS.md`.                                        |
| Animation     | GSAP 3.15              | All plugins free. Registered once in `src/lib/gsap.ts`.                        |
| Smooth scroll | Lenis                  | Driven by `gsap.ticker`, not its own RAF loop.                                 |
| CMS + auth    | Payload 3              | Runs in-process at `/admin`. Postgres.                                         |

## Commands

```bash
npm run dev              # localhost:3000, admin at /admin
npm run build
npm run typecheck        # tsc --noEmit
npm run lint
npm run generate:types   # regenerate src/payload-types.ts — run after ANY collection change
npm run generate:importmap  # run after adding a custom admin component
npm run db:migrate:create   # scaffold a migration after a schema change
npm run db:migrate
```

`DATABASE_URI` and `PAYLOAD_SECRET` must be set or the app will not boot. See
`.env.example`.

## Layout

```
src/
  access/          Access-control predicates. The ONLY place permission logic lives.
  app/(site)/      Public site. Has its own root layout.
  app/(payload)/   Payload admin + REST/GraphQL. Generated — do not hand-edit.
  blocks/          Page section schemas. One file per section type.
  collections/     Payload schema.
  globals/         Payload schema for the one-of-a-kind: the header.
  components/      One folder per component: the file, its *.module.scss, a barrel.
                   Grouped by what a component knows — ui, motion, site, landing,
                   vault, providers. See docs/COMPONENTS.md.
  fields/          Reusable Payload field definitions.
  hooks/           Payload collection hooks AND React hooks (distinguished by filename).
  lib/             Framework glue: gsap.ts, payload.ts.
  styles/          Global styles + the `abstracts` toolkit.
  payload-types.ts GENERATED. Never edit by hand.
```

There is intentionally no `src/app/layout.tsx`: `(site)` and `(payload)` are
separate root layouts, which is how Payload keeps its admin CSS out of the site.

## Rules that are easy to get wrong

**Two auth collections, not one.** `users` are staff who reach `/admin`.
`members` are paying subscribers on the public site. Never merge them — a public
sign-up must never be able to create an admin. Both land on `req.user`, so every
check in `src/access/` narrows on `user.collection` first.

**The paywall lives in exactly one place**: `src/hooks/gateResourcePayload.ts`,
an `afterRead` hook. It strips code from Pro resources and sets `locked: true`.
Never re-implement a tier check in a component or a page — if the UI needs to
know, read `resource.locked`. Adding a new code-bearing field means adding it to
that hook's strip list.

**Regenerate types after touching a collection.** `src/payload-types.ts` is
generated; stale types compile fine and lie.

**Query with the Local API** (`getPayloadClient()` from `src/lib/payload.ts`)
in Server Components — not `fetch('/api/...')`. It runs in-process and still
applies access control and hooks.

**Page copy lives in the CMS, not in JSX.** `/`, `/join`, `/plans` and `/login`
render a stack of blocks from the `pages` collection, matched on slug; the header
reads the `navigation` global. Do not type user-facing copy into a component —
add a field. Routes are still code: a page document does not create a URL, and a
route whose document is missing 404s on purpose.

**There is one button.** `src/components/ui/Button` — header, hero, and
everything after. It picks `<Link>` or `<button>` from whether you passed `href`,
and it wraps a plain string label in `RollingText` itself. Do not hand-roll a
styled anchor, and do not pair `roll-trigger` with a bare label: the roll needs
both the trigger _and_ a duplicated line, and half of it fails silently.

**A parent stylesheet cannot name a child component's classes.** CSS Modules
hashes them per file. Cross that boundary with a custom property (`--roll`,
`--marquee-gap`), never a selector — a selector reaching into another module
compiles to nothing at all, with no error.

**Never call `gsap.registerPlugin` outside `src/lib/gsap.ts`.** Import `gsap`,
`ScrollTrigger` etc. from that module so registration is guaranteed to have run.

**Wrap scroll-driven work in `useGSAP`,** not `useEffect` — it handles cleanup
and reverts tweens on unmount. Import it from `@/lib/gsap`.

**Every animation needs a reduced-motion path.** Use the `motion-safe` SCSS
mixin, `gsap.matchMedia()`, or the `useReducedMotion` hook. This is not optional
polish; it is the difference between a delightful site and one that makes people
ill.

## Further reading

- `docs/ARCHITECTURE.md` — how the pieces fit, and why
- `docs/CONTENT-MODEL.md` — the shape of a resource, and how to add one
- `docs/COMPONENTS.md` — the component catalogue: what exists and how to use it
- `docs/CONVENTIONS.md` — SCSS, GSAP and component conventions
- `docs/ROADMAP.md` — what is built, what is next
