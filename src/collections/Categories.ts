import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '@/access'
import { slugField } from '@/fields/slug'

/**
 * The vault's top-level navigation. Apto launches with Buttons only, but the
 * model is generic so Text Animations, Page Transitions and Scroll Animations
 * are new rows rather than a schema migration.
 */
export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'order'],
    group: 'Library',
  },
  access: {
    create: isStaff,
    read: anyone,
    update: isStaff,
    delete: isStaff,
  },
  defaultSort: 'order',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField(),
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers appear first in the sidebar.',
      },
    },
  ],
}
