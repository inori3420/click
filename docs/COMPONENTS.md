# Components

The catalogue: what exists, what each piece is for, and the parts that are easy
to misuse. `docs/CONVENTIONS.md` owns the _rules_ (one folder per component,
SCSS, GSAP); this file owns the _inventory_.

Every component lives in its own folder with its stylesheet and a barrel, so
imports are `@/components/<group>/<Name>`.

## The groups

| Folder       | Holds                                                             |
| ------------ | ----------------------------------------------------------------- |
| `ui/`        | Generic controls. No knowledge of resources, tiers or the CMS.    |
| `motion/`    | Reusable animation primitives. Take children, style nothing else. |
| `site/`      | Chrome that appears across pages — header, logo.                  |
| `landing/`   | Page sections. One folder per block type, plus the renderer.      |
| `vault/`     | Anything that renders a resource.                                 |
| `providers/` | Client-side context wrappers mounted once in the root layout.     |

The split is by _what a component knows_, not by size. A component that reads
`resource.locked` belongs in `vault/`; one that takes `children` and animates
them belongs in `motion/`, no matter how small.

Nothing may be button-specific. Buttons are the launch category, not the
product — text animations, page transitions and scroll animations land in the
same `vault/` components without any of them changing.

---

## `ui/`

### `Button`

The one button. There should never be a second.

```tsx
<Button href="/demo">Browse components</Button>   // renders <Link>
<Button onClick={save}>Save</Button>              // renders <button type="button">
<Button href="/join" variant="secondary" size="sm">Join</Button>
```

| Prop      | Values                     | Default   |
| --------- | -------------------------- | --------- |
| `href`    | string                     | —         |
| `variant` | `primary` \| `secondary`   | `primary` |
| `size`    | `sm` (38px) \| `md` (40px) | `md`      |

Both sizes are smaller on a phone and take their desktop values back at `md`:

| Size | Mobile              | From `md`               |
| ---- | ------------------- | ----------------------- |
| `sm` | 14px / 1rem padding | 15px / 1.125rem padding |
| `md` | 14px / 1rem padding | 16px / 1.5rem padding   |

**The height does not move.** 38/40px is the touch target and already at the
floor; a mobile button gets narrower, never shorter.

Two things it does on your behalf:

- **`href` picks the element.** A control that navigates is an anchor, one that
  acts is a `<button>` — without the caller restyling either. The union type
  means passing `onClick` to the link form is a compile error, not a surprise.
- **A plain string label is wrapped in `RollingText` automatically.** Do not do
  this by hand. The roll needs the `--roll` trigger on the control _and_ a
  duplicated label inside it; the hero once had the trigger with no duplicate
  and the buttons silently never animated. Non-string children (an icon beside
  text) pass through untouched, since there is nothing sensible to duplicate.

`type` defaults to `"button"` — an untyped `<button>` inside a form submits it,
which is never what a component called Button should do by accident.

---

## `motion/`

### `RollingText`

Label that rolls up and is replaced by an identical copy from below. Pure CSS —
no timeline to coordinate, so it needs no JavaScript and works before hydration.

```tsx
<Link className={styles.pillLink}>
  <RollingText>Collection</RollingText>
</Link>
```

```scss
.pillLink {
  @include roll-trigger; // sets --roll: 1 on hover and focus-visible
}
```

**The trigger is a custom property, and that is not decoration.** CSS Modules
hashes class names per file, so a parent stylesheet cannot name `.line` inside
`RollingText.module.scss` — an earlier `:global([data-roll]):hover .line` rule
compiled to nothing at all. Custom properties inherit across that boundary;
class names do not. Put `roll-trigger` on the element that owns the whole hover
area, padding included, not on the glyphs.

The mask travel is `100% + 2 × 0.18em` so descenders clear the box. Travelling
a flat `100%` leaves a sliver of the waiting copy visible.

### `Marquee`

Seamless horizontal loop.

```tsx
<Marquee duration={80}>{tiles}</Marquee>
<Marquee duration={80} reverse>{moreTiles}</Marquee>
```

`duration` is seconds per full pass — larger is slower. The track is duplicated
once and animated exactly `-50%`, so the second copy is pixel-aligned where the
first started: no gap, no jump, no measuring. The duplicate is `aria-hidden`.

Gap comes from `--marquee-gap` on an ancestor, so both rows and the seam share
one number.

Under `prefers-reduced-motion: reduce` the row sits still. Continuous motion
with no pause control is exactly what that setting asks us to drop.

---

## `site/`

### `SiteHeader` + `HeaderReveal`

The navbar: wordmark, a grouped pill of links, a round account button, Join.

`SiteHeader` is an async Server Component — it reads the `navigation` global for
the links and the CTA, and the live published-resource count for the badge. The
count is not editable on purpose: it is the one number on the bar that would go
stale the moment a resource is published. `HeaderReveal` is the `'use client'`
half, split out because an async component cannot hold browser effects.

The account button is not in the CMS either. It is a fixed part of the auth flow
with an icon rather than a label, and making it editable would let someone
delete the only way into an account.

### `MobileMenu`

Below `md` the pill, the account button and the CTA leave the bar and reappear
in a panel behind one round toggle. Same data, same order — it reads the
`navigation` global through props rather than querying again.

The panel hangs off the toggle (`position: absolute` on a `relative` wrapper),
not off the header, so it stays glued to the button at any bar height.

**The panel swings in on a quarter turn, `rotate: -90 → 0`,** around a
`transform-origin: top right` pinned to the toggle's corner. No offset and no
scale ride along with it: with the origin held at that corner, −90deg already
parks the whole panel off the right edge, and anything layered on top only
muddies where it came from.

The sign is the whole direction. **Negative swings it out to the right; `+90`
stands it up above the bar and reads as dropping from the top** — which is the
direction this was deliberately moved away from. Flipping that one character is
the entire difference.

One consequence that lives in a different file: mid-swing the panel sticks out
past the right edge — from x=359 to x=631 on a 375px screen. Lenis only clips
while it is stopped, and the close tween runs for 0.35s _after_ `lenis.start()`,
which is a wide enough window for a horizontal scrollbar to appear. `body`
therefore carries `overflow-x: clip` permanently in `styles/globals.scss`.
`clip` and not `hidden`: `hidden` would make `body` a scroll container and break
the sticky header.

**The backdrop has to be a portal, and this is not a style choice.**
`HeaderReveal` translates the bar, and a transformed ancestor becomes the
containing block for `position: fixed` descendants — a scrim rendered in place
would come out exactly the size of the header instead of the viewport. It is
portalled to `document.body` at `z-index: 9`, one below the header.

Scroll is locked with `lenis.stop()`, not `overflow: hidden`. Lenis translates
the page rather than scrolling it, so the CSS route does nothing.

Under reduced motion the rotation is dropped and only a 0.12s fade remains — the
panel still appears, it just does not swing.

`useIsClient` is a `useSyncExternalStore` rather than the usual mounted flag,
because writing state from an effect renders once without the portal and then
again with it.

`HeaderReveal` slides the bar out on the way down the page and brings it back on
the way up. It only acts on a _change_ of direction — reacting every scroll
frame restarts the tween and it never settles — and it stays put until the page
has scrolled past the bar's own height, or the smallest nudge at the top hides
it. Under reduced motion it does not move at all: hiding navigation is a
functional change, not polish.

The bar has **no background and no blur**. Each control group carries its own
fill. The wordmark is the exception — it is bare ink, so a future section with
dark content at the left edge will swallow it.

### `AptoLogo`

The wordmark, filled with `currentColor` rather than its exported `#1E1E1E`, so
it inverts with the theme instead of vanishing.

---

## `landing/`

One folder per block type, plus the renderer that maps between them. Every
component here takes a single `block` prop — its slice of the page document —
and holds no copy of its own.

### `PageBlocks`

The only place block types are mapped to components:

```tsx
<PageBlocks layout={page.layout} />
```

Its switch is exhaustive. Adding a block to `src/blocks` without adding it here
fails `npm run typecheck` rather than rendering an invisible gap that nobody
notices until an editor asks where their section went.

### `Hero`

Headline, paragraph, buttons, then two counter-rotating marquees of
`ResourceTile`s. Copy comes from the block; the cards come from the catalogue.

The resource query is skipped entirely when `showcase` is off and no button
label contains `{count}` — a hero used as a plain page header should not pay for
a database round trip it does not render.

Spacing is fixed by the design and should not be nudged casually:

| From → to                | Value                    |
| ------------------------ | ------------------------ |
| Top of page → heading    | `7.5rem` _(see below)_   |
| Heading → paragraph      | `0.75rem`                |
| Paragraph → button group | `2rem`                   |
| Buttons → card rows      | `clamp(3rem, 7vw, 5rem)` |
| Card rows → section end  | `2.5rem`                 |

Type has two steps, both in `rem`:

| Element      | Mobile               | From `md` |
| ------------ | -------------------- | --------- |
| Heading      | `2rem`               | `3rem`    |
| Paragraph    | `0.875rem`           | `1rem`    |
| Button label | `0.875rem` / **500** | `1rem`    |

The heading needs no breakpoint of its own — `fluid(2rem, 3rem)` already pins to
its lower bound below `sm`, so it is 32px on a phone by construction.

**The button pair is one row on mobile (`flex-wrap: nowrap`), and it only just
fits.** At the mobile label size the two come to 327px of the 343px available:
16px of headroom, all of it. The first label is generated from the live resource
count, so a three-digit count consumes the lot exactly — 343 of 343. At four
digits it wraps. When that day comes the fix is **shorter copy in the CMS**, not
less padding; a 14px label inside 12px of padding stops reading as a button.

The top padding is written `calc(7.5rem - var(--header-height))`. The sticky
header sits in flow above the section, so its height comes off the padding —
otherwise the heading lands 7.5rem below the _bar_ rather than 7.5rem down the
_page_. It is tied to the token so a taller header stays correct.

Heading and paragraph share `--hero-measure` on `.inner`. They previously used
`ch` each, which resolves against each element's own font size — 26ch at 48px
and 48ch at 16px came out 745px and 447px, and looked like a bug because it was.

`fillRow()` repeats the catalogue until a row is wide enough to loop, and the
bottom row is rotated by one so the two tracks are not in phase.

### `Message`

A heading, a paragraph and one optional button. What `/join`, `/plans` and
`/login` are made of.

It was `site/ComingSoon` until the copy moved into the CMS. The rename is the
point: nothing about the component says "coming soon" any more, because whether
a page says that is now an editorial decision rather than a hard-coded one.

---

## `vault/`

### `ResourceTile`

The dark framed card from the hero. Preview panel, name beneath.

The preview falls back in three steps — silent video loop, then thumbnail, then
the live demo. No resource carries a video yet, so without the last step the
hero would be a row of empty grey boxes.

Nothing in the tile links anywhere: the marquee duplicates every card, so links
would put each destination in the tab order twice. The title is a `<p>` for the
same reason it is not a heading — two dozen would wreck the heading outline.

`.preview > *` is sized to fill because the fallbacks come from other modules,
whose class names are hashed and cannot be named from here. Without it the
`DemoStage` fallback keeps its own 16/10 ratio inside this 10/7 box and leaves a
grey strip along every card.

Dimensions are exact pixels from the design: 6px outer radius, 4px inner, 8px
padding, 12px preview→title gap, 6px/8px title padding. The 6px is deliberately
off the radius scale (which jumps 4 → 8) rather than rounded to a token.

Colours come from `--color-inverse-surface` / `--color-inverse-text` — the panel
runs opposite the page by design, and naming that role rather than the colour is
what keeps dark mode a change to `_root.scss` alone. The loading fill is
`--color-placeholder`.

### `ResourceCard`

The grid card on `/demo`. Media, lock badge, title link, tags.

Deliberately _not_ a whole-card overlay link: the media area holds a live,
hoverable demo, and burying it under an anchor kills the one thing the grid is
for.

### `DemoStage`

Renders a registered demo from `src/registry` on a neutral stage. `size` is
`card` or `full`. Unknown keys render an empty stage rather than throwing — a
resource can be drafted in the CMS before its component exists, and that must
not take the grid down.

### `CodeBlock`

Code plus a copy button. Unhighlighted on purpose: highlighting means shipping a
tokeniser to the browser, and copying is what the page is for. Revisit with a
server-side highlighter once the design settles.

### `LockedNotice`

Shown wherever code would be, when the server withheld it. **This component
never receives the code** — `gateResourcePayload` strips it upstream. Render it
on `resource.locked`; never re-derive a tier check here.

### `VaultSearch`

Debounced search that writes to the `q` query param, so a filtered view is
shareable and the back button works. Dispatched in a transition, which keeps the
previous results on screen instead of flashing a fallback. Cmd/Ctrl+K focuses.

### `VaultSidebar`

Category list. Active state via `data-active` plus `aria-current`.

---

## `providers/`

### `SmoothScrollProvider`

Lenis, with the RAF loop handed to GSAP. Mounted once in the site root layout.

Two things must stay true or scroll-driven animation desyncs:

1. **One RAF loop.** Lenis' own is off (`autoRaf: false`) and `gsap.ticker`
   drives it, so tweens and scroll advance in the same frame. The Lenis instance
   is resolved _per frame_, not once at effect time — reading the ref once and
   bailing when empty would leave scrolling permanently dead.
2. **ScrollTrigger updates on Lenis' scroll event**, not the native one. Lenis
   translates the page, so the native event reports a stale position.

It also refreshes ScrollTrigger on `document.fonts.ready`; webfonts swap in after
the first measurement and shift every trigger below them.

Lenis stays mounted for reduced-motion users with interpolation off. Unmounting
would tear down ScrollTrigger's scroll source mid-session.

---

## Adding a component

1. Pick the group by what it will know, per the table above.
2. `src/components/<group>/<Name>/` with `<Name>.tsx`, `<Name>.module.scss` and
   `index.ts`. The file keeps the component's name; the barrel gets the short
   import back without a dozen tabs called `index`.
3. Server Component unless it needs state, effects or a browser API. Push the
   boundary down rather than marking the whole thing `'use client'`.
4. Semantic colour tokens only — `var(--color-text)`, never `var(--stone-900)`
   and never a hex. A component that reaches past the semantic layer is the one
   that gets rewritten when dark mode lands.
5. Every animation gets a reduced-motion path. Decorative motion is dropped, not
   shortened.
6. If it renders a resource, read `resource.locked`. Do not check tiers.
