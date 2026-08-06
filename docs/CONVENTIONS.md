# Conventions

This file is the rules. `docs/COMPONENTS.md` is the inventory — what already
exists, what each component's API is, and which traps each one hides.

## Components

**One folder per component**, holding the component, its stylesheet, and a
barrel so import sites stay short:

```
src/components/vault/ResourceCard/
  ResourceCard.tsx
  ResourceCard.module.scss
  index.ts          ← export { ResourceCard } from './ResourceCard'
```

```tsx
import { ResourceCard } from '@/components/vault/ResourceCard'
```

Anything else a component owns — a sub-component only it uses, a test, a hook
too specific to live in `src/hooks` — goes in the same folder. The rule of
thumb: if deleting the component would leave the file orphaned, the file
belongs inside the component's folder.

The file keeps the component's name rather than being called `index.tsx`.
A dozen tabs all labelled `index` is a real cost, and the barrel gets that
convenience back without it.

Server Components by default. Add `'use client'` only when the file needs state,
effects, or a browser API — which for this project usually means "it animates".
Push the boundary down: a client `ResourceCardMedia` inside a server
`ResourceCard` ships less JavaScript than making the whole card a client
component.

## SCSS

Every module starts with the toolkit import, and nothing else:

```scss
@use 'abstracts' as *;

.card {
  @include container;
  border-radius: radius('lg');

  @include from('md') {
    // widen
  }
}
```

Rules:

- **Mobile-first.** Write the small layout, widen with `@include from(...)`.
  `until()` exists for genuinely mobile-only rules; reach for it rarely.
- **Colours come from semantic tokens** — `var(--color-text)`, never
  `var(--stone-900)` and never a literal hex. The palette primitives in
  `_root.scss` exist so the semantic layer has something to point at. A
  component that reaches past the semantic names is the one that will have to
  be rewritten when dark mode lands.
- **Two layout tokens are shared across components and must not be re-typed as
  literals.** `--page-gutter` (1rem → 2.5rem at `md`) is the page margin the
  header and the hero both hang off — the design puts the wordmark and the
  headline on the same line, and two private copies of that number drift apart
  the first time one is tuned. `--header-height` (4.75rem → 5.5rem at `md`) is
  read by the Hero to keep its 7.5rem measured from the top of the _page_ rather
  than from the bottom of the bar. Both are responsive, so a component that
  hardcodes either is wrong at one of the two sizes.
- **Never nest more than two levels.** Modules already scope class names, so
  nesting buys nothing but specificity problems.
- **No global class names outside `styles/globals.scss`,** and anything added
  there needs a comment saying why it cannot be a module.

## GSAP

Import from `@/lib/gsap`, never from `gsap` directly — that is what guarantees
plugins are registered:

```tsx
'use client'

import { useRef } from 'react'
import { DURATION, EASE, gsap, useGSAP } from '@/lib/gsap'

export function Reveal({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-gsap]', {
          y: 24,
          opacity: 0,
          duration: DURATION.base,
          ease: EASE.out,
          stagger: 0.06,
        })
      })
    },
    { scope },
  )

  return <div ref={scope}>{children}</div>
}
```

Rules:

- **`useGSAP` with a `scope`,** not `useEffect`. It reverts tweens on unmount and
  scopes selector strings to the ref, so a selector cannot reach into a sibling.
- **Reduced motion is not optional.** Wrap motion in `gsap.matchMedia()`, the
  `motion-safe` SCSS mixin, or branch on `useReducedMotion()`. Decorative motion
  should be dropped entirely, not merely shortened.
- **Animate `transform` and `opacity`.** Animating layout properties (`width`,
  `top`, `margin`) forces layout on every frame.
- **Reuse `EASE` and `DURATION`** from `@/lib/gsap` rather than inlining numbers.
  They mirror the SCSS `$ease` map and `--duration-*` custom properties; when a
  tween and a CSS transition on the same element use different curves, it shows.
- **Kill ScrollTriggers you create outside `useGSAP`.** Anything left alive after
  unmount will fire against a detached node.

## Naming

- Components and their files: `PascalCase.tsx`
- Everything else in `src/lib`, `src/hooks`, `src/access`: `camelCase.ts`
- SCSS class names: `camelCase`, so `styles.resourceCard` reads naturally
- Payload collection slugs: plural and lowercase (`resources`, `members`)

## Formatting

Prettier owns it. Do not argue with it by hand:

```bash
npm run format         # write
npm run format:check   # verify
```

`.prettierrc.json` was derived from the code that already existed rather than
taken from defaults — no semicolons, single quotes, 100 columns. Point your
editor at it, or it will keep flipping quotes on every file you touch and bury
real changes in noise.

`src/payload-types.ts` and `src/app/(payload)/` are ignored: both are generated,
and formatting them only means regeneration undoes it.

## Before you commit

```bash
npm run typecheck
npm run lint
npm run format:check
```

If a collection changed, `npm run generate:types` too — and commit the
regenerated `src/payload-types.ts` alongside the schema change, never separately.
