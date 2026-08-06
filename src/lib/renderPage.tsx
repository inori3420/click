import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { PageBlocks } from '@/components/landing/PageBlocks'

import { getPage } from './pages'

/**
 * The four CMS-driven routes differ only by slug, so they share this pair.
 *
 * A missing document 404s rather than rendering an empty <main>. The seed
 * creates every page a route asks for, so this only fires when someone deletes
 * one in /admin — and a 404 makes that obvious immediately, where a blank page
 * looks like a styling bug and gets diagnosed for an hour.
 */
export const pageMetadata = async (slug: string): Promise<Metadata> => {
  const page = await getPage(slug)
  if (!page) return {}

  return {
    title: page.seo?.title || page.title,
    ...(page.seo?.description ? { description: page.seo.description } : {}),
  }
}

export const renderPage = async (slug: string) => {
  const page = await getPage(slug)
  if (!page) notFound()

  return (
    <main>
      <PageBlocks layout={page.layout} />
    </main>
  )
}
