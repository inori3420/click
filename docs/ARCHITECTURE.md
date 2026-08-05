# Architecture

## One app, not three

Apto is a single Next.js deployment. The public site, the CMS and the auth layer
all live in the same process:

```
next.config.ts  ──withPayload──┐
                               │
src/app/(site)/     public site, its own root layout
src/app/(payload)/  /admin + /api/*, its own root layout
src/payload.config.ts ──────────┘  one schema, one database
```

Two root layouts and no `src/app/layout.tsx` — that is deliberate. Payload's
admin ships its own global CSS and document shell; nesting it under a shared
layout would leak admin styles into the site and vice versa.

Server Components talk to the database through Payload's **Local API**
(`getPayloadClient()` in `src/lib/payload.ts`), which is an in-process call —
no HTTP hop, but access control and hooks still run. The REST and GraphQL
endpoints exist for the browser and for anything external.

## Why Payload

The requirement that drove the choice was not content editing — it was that
members will log in and subscribe. With Payload, four things that are usually
four systems are one:

- **Content**: resources, categories, tags, media
- **Staff accounts**: the `users` collection
- **Member accounts**: the `members` collection, with subscription state
- **Authorization**: `src/access/` predicates, enforced on every read and write

A headless CMS plus a separate auth provider would mean gating logic living in
the app layer, duplicated per route, and drifting. Here the gate is a database
hook that every read path passes through.

## The two-collection auth model

```
users    →  staff. Can open /admin. Roles: admin | editor.
members  →  the public. Sign up on the site. Never touch /admin.
```

Payload puts whichever one authenticated onto `req.user`, so every predicate in
`src/access/index.ts` narrows on `user.collection` before doing anything else.
Keeping them apart means a bug in public sign-up can never mint an admin.

Member billing fields (`plan`, `subscriptionStatus`, `billing.*`) are read-only
to the member. Only server code running with `overrideAccess` — a Stripe webhook
— should write them.

## The paywall

`src/hooks/gateResourcePayload.ts` is an `afterRead` hook on `resources`. Every
read of a Pro resource by a request without an active subscription comes back
with the code fields emptied and `locked: true` set.

Two consequences worth internalising:

1. **The UI cannot leak paid code by forgetting a check.** Components render
   whatever they are given; if the code is absent, they render the upgrade
   prompt. There is no tier logic in the view layer.
2. **Unauthenticated build-time queries get the locked shape.** That is
   intentional — a statically prerendered page must not bake paid code into HTML
   that a CDN will serve to anyone. Pages that show full code for subscribers
   must therefore be dynamic, or fetch code through an authenticated request.

Adding a new field that carries code means adding it to that hook's strip list.
Nowhere else.

## Motion

```
gsap.ticker  ──drives──>  Lenis.raf()
Lenis 'scroll' event  ──updates──>  ScrollTrigger
```

`SmoothScrollProvider` owns both wires. The reason it matters: two independent
RAF loops (GSAP's and Lenis') advance at slightly different times, so a pinned
ScrollTrigger and a tween on the same element visibly disagree. One loop fixes
it. Similarly, ScrollTrigger must listen to Lenis' scroll event rather than the
native one, because Lenis translates the page — the native event fires against a
scroll position that is already stale.

`gsap.ticker.lagSmoothing(0)` is on while Lenis owns the loop. Lag smoothing
skips ahead after a stall, which under smooth scroll reads as the page jumping.

GSAP plugin registration happens exactly once, in `src/lib/gsap.ts`, guarded on
`window`. Import GSAP from that module and registration is guaranteed to have
run before your code touches a plugin.

## Styling

SCSS Modules, no utility framework. `src/styles/abstracts` is on Sass' load path
(`sassOptions.loadPaths` in `next.config.ts`), so any module opens with:

```scss
@use 'abstracts' as *;
```

Static design decisions (breakpoints, type scale, easing curves) are Sass values
in `abstracts/_tokens.scss`. Anything the browser must resolve at runtime —
everything a future theme would change — is a CSS custom property in
`styles/_root.scss`. The split is the point: Sass values cost nothing at
runtime, custom properties can be swapped live.

The site is light only. Dark is planned but not built, so there is no toggle,
no stored preference and no `prefers-color-scheme` branch — a half-finished
theme behind a switch is worse than one theme done well.

A second split keeps that cheap to revisit. Colours are declared twice: palette
primitives (`--stone-500`, `--lime-400`) and semantic names pointing at them
(`--color-text`, `--color-accent`). Components may only read the semantic layer.
Adding dark later is therefore one override block repointing those names — no
component changes, because no component knows which stone step it is rendering.
