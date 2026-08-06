import type { Navigation, Page } from '@/payload-types'

import { getPayloadClient } from './payload'

/**
 * A page's copy, by the slug its route was given. Returns null when no document
 * exists so the route can decide — every route currently 404s, which is louder
 * and easier to diagnose than a page that renders empty.
 */
export const getPage = async (slug: string): Promise<Page | null> => {
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  return docs[0] ?? null
}

export const getNavigation = async (): Promise<Navigation> => {
  const payload = await getPayloadClient()

  return payload.findGlobal({ slug: 'navigation' })
}

/**
 * Fills the tokens an editor may use in a button label:
 *
 *   {count}  the number of published resources
 *   {s}      a plural "s", dropped when that number is 1
 *
 * So "Browse {count} component{s}" stays correct as the catalogue grows, which
 * a hard-coded label does not.
 */
export const fillCountTokens = (label: string, count: number): string =>
  label.replaceAll('{count}', String(count)).replaceAll('{s}', count === 1 ? '' : 's')
