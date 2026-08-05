import type { Category, Resource } from '@/payload-types'

import { getPayloadClient } from './payload'

/**
 * `locked` is added at read time by the gate hook, so it is not part of the
 * generated Payload types. Everything in the UI reads this shape.
 */
export type VaultResource = Resource & { locked?: boolean }

type ListOptions = {
  categorySlug?: string
  search?: string
  limit?: number
}

/** Published resources visible to the caller — the number the navbar badges. */
export const countResources = async (): Promise<number> => {
  const payload = await getPayloadClient()

  const { totalDocs } = await payload.count({ collection: 'resources' })

  return totalDocs
}

export const listCategories = async (): Promise<Category[]> => {
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'categories',
    sort: 'order',
    limit: 100,
  })

  return docs
}

export const listResources = async ({
  categorySlug,
  search,
  limit = 60,
}: ListOptions = {}): Promise<VaultResource[]> => {
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'resources',
    limit,
    sort: '-publishedAt',
    // Relationships are needed for the card's category label and tag list.
    depth: 1,
    where: {
      ...(categorySlug ? { 'category.slug': { equals: categorySlug } } : {}),
      ...(search
        ? {
            or: [
              { title: { like: search } },
              { excerpt: { like: search } },
            ],
          }
        : {}),
    },
  })

  return docs as VaultResource[]
}

export const getResourceBySlug = async (slug: string): Promise<VaultResource | null> => {
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'resources',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  })

  return (docs[0] as VaultResource | undefined) ?? null
}

/** Explicit picks first; otherwise fill from the same category. */
export const getRelatedResources = async (resource: VaultResource): Promise<VaultResource[]> => {
  const explicit = (resource.related ?? []).filter(
    (item): item is Resource => typeof item === 'object',
  )

  if (explicit.length > 0) return explicit as VaultResource[]

  const payload = await getPayloadClient()
  const categoryId =
    typeof resource.category === 'object' ? resource.category.id : resource.category

  const { docs } = await payload.find({
    collection: 'resources',
    limit: 3,
    depth: 1,
    where: {
      category: { equals: categoryId },
      id: { not_equals: resource.id },
    },
  })

  return docs as VaultResource[]
}
