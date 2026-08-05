# Content model

## Collections

| Collection   | Purpose                                                  | Public read     |
| ------------ | -------------------------------------------------------- | --------------- |
| `resources`  | One vault item: a button, a text animation, a transition | Published only  |
| `categories` | Top-level vault navigation                               | Yes             |
| `tags`       | Facets shown under a resource (GSAP, Hover, Magnetic…)   | Yes             |
| `media`      | Uploads: thumbnails, preview loops                       | Yes             |
| `members`    | Public subscribers                                       | Own record only |
| `users`      | Staff                                                    | Staff only      |

Nothing is named "button". Buttons are a row in `categories`; adding Text
Animations later is content work, not a migration.

## A resource

```
title, slug, tier (free|pro), publishedAt, _status (draft|published)

Overview   excerpt, category, tags[], thumbnail, previewVideo?
React      componentKey, dependencies[], files[]{ filename, language, code }
Webflow    html, css, js, scripts[]{ src }
Docs       docs (rich text), attributes[]{ name, type, defaultValue, description },
           credit{ name, url }
related[]  up to 4; falls back to same-category when empty
```

Both code tracks are optional. React is the primary deliverable; Webflow is the
port for no-code users. A resource may ship either, or both.

`react.files` is an ordered list — it is rendered as sequential copy-paste steps
on the detail page, so the order editors choose is the order users follow.

## The React preview

`react.componentKey` points at a demo component registered in the app. The CMS
stores the code as text (for the copy-paste blocks) and the key (for the live
preview); the running component is real code in the repo, not evaluated strings.

That split is why the preview is safe and fast, and why adding a resource is
partly a content task and partly a code task:

1. Build the demo component in the repo and register it under a key.
2. Create the resource in `/admin`, set `componentKey` to that key.
3. Paste the same source into `react.files` as the copy-paste blocks.

Keeping the two in sync is manual today. If it becomes a problem, read the files
from disk at build time and drop the `files` field — see `docs/ROADMAP.md`.

## Drafts and publishing

`resources` has drafts with autosave. Public reads are filtered to
`_status: 'published'`; staff see everything, which is what makes admin live
preview work. `publishedAt` fills itself in the first time a resource is
published.

## Adding a category

Create a row in `categories` with a `title`, `slug` and `order`. Nothing in the
code needs to change.

## Tier and gating

`tier` is `free` or `pro`. It is enforced server-side by
`src/hooks/gateResourcePayload.ts`, which empties the code fields and sets
`locked: true` for anyone without an active subscription. See
`docs/ARCHITECTURE.md`.

Everything except the code stays readable when locked — title, excerpt,
thumbnail, tags, docs — so the card and the detail page still render and can
sell the upgrade.
