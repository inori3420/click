import config from '@payload-config'
import { getPayload } from 'payload'

/**
 * Idempotent seed: run it as many times as you like. Everything is looked up by
 * slug first and only created when missing, so it never clobbers content an
 * editor has since changed in /admin.
 *
 *   npm run seed
 */

const CATEGORY = {
  title: 'Buttons',
  slug: 'buttons',
  description: 'Buttons that earn their hover.',
  order: 0,
}

const TAGS = [
  { title: 'GSAP', slug: 'gsap' },
  { title: 'Hover', slug: 'hover' },
  { title: 'Magnetic', slug: 'magnetic' },
  { title: 'Pointer', slug: 'pointer' },
  { title: 'Text', slug: 'text' },
]

const MAGNETIC_SOURCE = `'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

export function MagneticButton({ children = 'Hover me', strength = 18 }) {
  const root = useRef(null)
  const label = useRef(null)

  useGSAP(() => {
    const el = root.current
    const labelEl = label.current
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover)', () => {
      const moveX = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power4.out' })
      const moveY = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power4.out' })
      const labelX = gsap.quickTo(labelEl, 'x', { duration: 0.8, ease: 'power4.out' })
      const labelY = gsap.quickTo(labelEl, 'y', { duration: 0.8, ease: 'power4.out' })

      const onMove = (event) => {
        const bounds = el.getBoundingClientRect()
        const relX = (event.clientX - bounds.left) / bounds.width - 0.5
        const relY = (event.clientY - bounds.top) / bounds.height - 0.5

        moveX(relX * strength * 2)
        moveY(relY * strength * 2)
        labelX(relX * strength)
        labelY(relY * strength)
      }

      const onLeave = () => {
        moveX(0); moveY(0); labelX(0); labelY(0)
      }

      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)

      return () => {
        el.removeEventListener('pointermove', onMove)
        el.removeEventListener('pointerleave', onLeave)
      }
    })
  }, { scope: root, dependencies: [strength] })

  return (
    <button ref={root} className="magnetic" type="button">
      <span ref={label}>{children}</span>
    </button>
  )
}
`

const MAGNETIC_STYLES = `.magnetic {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 11rem;
  padding: 1rem 2rem;
  border-radius: 999px;
  background: #0c0a09;
  color: #fafaf9;
  font-weight: 500;
  transition: background-color 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.magnetic:hover {
  background: #84cc16;
  color: #0c0a09;
}

.magnetic > span {
  display: block;
  pointer-events: none;
}
`

const MAGNETIC_WEBFLOW_JS = `document.querySelectorAll('[data-magnetic]').forEach((el) => {
  const label = el.querySelector('[data-magnetic-label]')
  const strength = parseFloat(el.dataset.magneticStrength || '18')

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!window.matchMedia('(hover: hover)').matches) return

  const moveX = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power4.out' })
  const moveY = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power4.out' })
  const labelX = gsap.quickTo(label, 'x', { duration: 0.8, ease: 'power4.out' })
  const labelY = gsap.quickTo(label, 'y', { duration: 0.8, ease: 'power4.out' })

  el.addEventListener('pointermove', (event) => {
    const bounds = el.getBoundingClientRect()
    const relX = (event.clientX - bounds.left) / bounds.width - 0.5
    const relY = (event.clientY - bounds.top) / bounds.height - 0.5

    moveX(relX * strength * 2)
    moveY(relY * strength * 2)
    labelX(relX * strength)
    labelY(relY * strength)
  })

  el.addEventListener('pointerleave', () => {
    moveX(0); moveY(0); labelX(0); labelY(0)
  })
})
`

const TEXT_SWAP_SOURCE = `'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

export function TextSwapButton({ children = 'View resource' }) {
  const root = useRef(null)
  const letters = [...children]

  useGSAP(() => {
    const el = root.current
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const outgoing = el.querySelectorAll('[data-swap="out"] span')
      const incoming = el.querySelectorAll('[data-swap="in"] span')
      const fill = el.querySelector('[data-swap="fill"]')

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out', duration: 0.45 } })
        .to(outgoing, { yPercent: -110, stagger: 0.015 }, 0)
        .fromTo(incoming, { yPercent: 110 }, { yPercent: 0, stagger: 0.015 }, 0)
        .fromTo(fill, { scaleY: 0 }, { scaleY: 1, duration: 0.5 }, 0)

      const play = () => tl.play()
      const reverse = () => tl.reverse()

      el.addEventListener('pointerenter', play)
      el.addEventListener('pointerleave', reverse)
      el.addEventListener('focus', play)
      el.addEventListener('blur', reverse)

      return () => {
        el.removeEventListener('pointerenter', play)
        el.removeEventListener('pointerleave', reverse)
        el.removeEventListener('focus', play)
        el.removeEventListener('blur', reverse)
        tl.kill()
      }
    })
  }, { scope: root, dependencies: [children] })

  return (
    <button ref={root} className="swap" type="button">
      <span className="swap-fill" data-swap="fill" aria-hidden="true" />
      <span className="swap-labels">
        <span className="swap-line" data-swap="out">
          {letters.map((c, i) => <span key={i}>{c === ' ' ? '\\u00a0' : c}</span>)}
        </span>
        <span className="swap-line swap-in" data-swap="in" aria-hidden="true">
          {letters.map((c, i) => <span key={i}>{c === ' ' ? '\\u00a0' : c}</span>)}
        </span>
      </span>
    </button>
  )
}
`

const TEXT_SWAP_STYLES = `.swap {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1rem 2rem;
  overflow: hidden;
  border: 1px solid #0c0a09;
  border-radius: 999px;
  color: #0c0a09;
  font-weight: 500;
  isolation: isolate;
}

.swap-fill {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: #0c0a09;
  transform: scaleY(0);
  transform-origin: bottom center;
}

.swap-labels {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  padding-block: 0.15em;
  margin-block: -0.15em;
}

.swap-line {
  grid-area: 1 / 1;
  display: flex;
  white-space: pre;
}

.swap-line span {
  display: inline-block;
}

.swap-in {
  color: #fafaf9;
  transform: translateY(110%);
}
`

/**
 * The site's own copy. Routes are defined in code and look their page up by
 * slug, so a route with no document here 404s — these are not optional sample
 * content, they are what makes the site render at all.
 */
const PAGES = [
  {
    slug: 'home',
    title: 'Home',
    seo: {
      title: 'Apto — animated components for the web',
      description:
        'A vault of copy-paste animated components built with GSAP. React first, with a Webflow port for every resource.',
    },
    layout: [
      {
        blockType: 'hero' as const,
        heading: 'Your go-to gallery for the work that gets noticed.',
        paragraph:
          'Production-grade GSAP. React and HTML/CSS/JS for each. A new free component joins the pack every week. No attribution, no expiration. We email it the moment you hit subscribe.',
        buttons: [
          { label: 'Browse {count} component{s}', href: '/demo', variant: 'primary' as const },
          { label: 'Join the Free Tier', href: '/join', variant: 'secondary' as const },
        ],
        showcase: true,
      },
    ],
  },
  {
    slug: 'join',
    title: 'Join',
    seo: { title: 'Join' },
    layout: [
      {
        blockType: 'message' as const,
        heading: 'Join apto',
        body: 'Membership opens once billing is wired up. Until then the free resources are open to everyone.',
        button: { label: 'Browse the collection', href: '/demo' },
      },
    ],
  },
  {
    slug: 'plans',
    title: 'Plan',
    seo: { title: 'Plan' },
    layout: [
      {
        blockType: 'message' as const,
        heading: 'Plan',
        body: 'Pricing is not decided yet. Free resources are available today; Pro resources unlock when subscriptions launch.',
        button: { label: 'Browse the collection', href: '/demo' },
      },
    ],
  },
  {
    slug: 'login',
    title: 'Log in',
    seo: { title: 'Log in' },
    layout: [
      {
        blockType: 'message' as const,
        heading: 'Log in',
        body: 'Member accounts are not open yet. The free resources in the collection need no account.',
        button: { label: 'Browse the collection', href: '/demo' },
      },
    ],
  },
]

const NAVIGATION = {
  links: [
    { label: 'Collection', href: '/demo', showResourceCount: true },
    { label: 'Plan', href: '/plans', showResourceCount: false },
  ],
  cta: { label: 'Join', href: '/join' },
}

const RESOURCES = [
  {
    slug: 'magnetic-button',
    title: 'Magnetic Button',
    excerpt: 'A button that leans toward the cursor and springs back on leave.',
    tier: 'free' as const,
    componentKey: 'magnetic-button',
    tagSlugs: ['gsap', 'hover', 'magnetic', 'pointer'],
    files: [
      {
        filename: 'components/magnetic-button.tsx',
        language: 'tsx' as const,
        code: MAGNETIC_SOURCE,
      },
      {
        filename: 'components/magnetic-button.css',
        language: 'css' as const,
        code: MAGNETIC_STYLES,
      },
    ],
    webflowJs: MAGNETIC_WEBFLOW_JS,
    webflowHtml: `<button data-magnetic data-magnetic-strength="18" class="magnetic">
  <span data-magnetic-label>Hover me</span>
</button>
`,
    webflowCss: MAGNETIC_STYLES,
    attributes: [
      {
        name: 'strength',
        type: 'number',
        defaultValue: '18',
        description: 'How far the button may drift from its resting position, in pixels.',
      },
    ],
  },
  {
    slug: 'text-swap-button',
    title: 'Text Swap Button',
    excerpt: 'The label rolls out as a duplicate rolls in, behind a wiping fill.',
    tier: 'pro' as const,
    componentKey: 'text-swap-button',
    tagSlugs: ['gsap', 'hover', 'text'],
    files: [
      {
        filename: 'components/text-swap-button.tsx',
        language: 'tsx' as const,
        code: TEXT_SWAP_SOURCE,
      },
      {
        filename: 'components/text-swap-button.css',
        language: 'css' as const,
        code: TEXT_SWAP_STYLES,
      },
    ],
    webflowJs: '// See the React implementation — the Webflow port is not written yet.',
    webflowHtml: '',
    webflowCss: TEXT_SWAP_STYLES,
    attributes: [
      {
        name: 'children',
        type: 'string',
        defaultValue: 'View resource',
        description: 'Label text. Split per character, so keep it short.',
      },
    ],
  },
]

const run = async () => {
  const payload = await getPayload({ config })

  // --- Category ---------------------------------------------------------
  const existingCategory = await payload.find({
    collection: 'categories',
    where: { slug: { equals: CATEGORY.slug } },
    limit: 1,
  })

  const category =
    existingCategory.docs[0] ?? (await payload.create({ collection: 'categories', data: CATEGORY }))

  payload.logger.info(`category: ${category.title} (id ${category.id})`)

  // --- Tags -------------------------------------------------------------
  const tagIds = new Map<string, number>()

  for (const tag of TAGS) {
    const found = await payload.find({
      collection: 'tags',
      where: { slug: { equals: tag.slug } },
      limit: 1,
    })

    const doc = found.docs[0] ?? (await payload.create({ collection: 'tags', data: tag }))
    tagIds.set(tag.slug, doc.id)
  }

  payload.logger.info(`tags: ${tagIds.size}`)

  // --- Resources --------------------------------------------------------
  // `npm run seed:reset` deletes the seeded resources first, so a change to the
  // snippets above actually reaches the database. It only ever touches the
  // slugs defined in this file — anything an editor added by hand survives.
  if (process.env.SEED_RESET === '1') {
    for (const resource of RESOURCES) {
      const { docs } = await payload.delete({
        collection: 'resources',
        where: { slug: { equals: resource.slug } },
      })

      if (docs.length > 0) payload.logger.warn(`deleted for reseed: ${resource.slug}`)
    }
  }

  for (const resource of RESOURCES) {
    const found = await payload.find({
      collection: 'resources',
      where: { slug: { equals: resource.slug } },
      limit: 1,
      // Drafts are excluded from public reads; include them so a re-run
      // updates an unpublished draft instead of failing on the unique slug.
      draft: true,
    })

    if (found.docs[0]) {
      payload.logger.info(`resource exists, skipping: ${resource.slug}`)
      continue
    }

    await payload.create({
      collection: 'resources',
      data: {
        title: resource.title,
        slug: resource.slug,
        excerpt: resource.excerpt,
        tier: resource.tier,
        category: category.id,
        tags: resource.tagSlugs.map((slug) => tagIds.get(slug)!),
        react: {
          componentKey: resource.componentKey,
          dependencies: [
            { name: 'gsap', version: '^3.15.0' },
            { name: '@gsap/react', version: '^2.1.2' },
          ],
          files: resource.files,
        },
        webflow: {
          html: resource.webflowHtml,
          css: resource.webflowCss,
          js: resource.webflowJs,
          scripts: [{ src: 'https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js' }],
        },
        attributes: resource.attributes,
        _status: 'published',
      },
    })

    payload.logger.info(`created resource: ${resource.slug}`)
  }

  for (const page of PAGES) {
    const found = await payload.find({
      collection: 'pages',
      where: { slug: { equals: page.slug } },
      limit: 1,
    })

    if (found.docs[0]) {
      payload.logger.info(`page exists, skipping: ${page.slug}`)
      continue
    }

    await payload.create({ collection: 'pages', data: page })
    payload.logger.info(`created page: ${page.slug}`)
  }

  // Globals always exist; this fills the empty one on a fresh database and
  // leaves an edited one alone.
  const navigation = await payload.findGlobal({ slug: 'navigation' })

  if ((navigation.links ?? []).length === 0) {
    await payload.updateGlobal({ slug: 'navigation', data: NAVIGATION })
    payload.logger.info('filled the header navigation')
  } else {
    payload.logger.info('header navigation already set, skipping')
  }

  payload.logger.info('seed complete')
  process.exit(0)
}

await run()
