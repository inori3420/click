import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '@/access'
import { slugField } from '@/fields/slug'

/**
 * Free-form facets shown under a resource (GSAP, Observer, Hover, Magnetic…).
 * A collection rather than a text array so the same tag can drive filtering
 * and related-resource lookups without string matching.
 */
export const Tags: CollectionConfig = {
  slug: 'tags',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug'],
    group: 'Library',
  },
  access: {
    create: isStaff,
    read: anyone,
    update: isStaff,
    delete: isStaff,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField(),
  ],
}
