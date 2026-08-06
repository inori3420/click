import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '@/access'
import { HeroBlock } from '@/blocks/hero'
import { MessageBlock } from '@/blocks/message'
import { slugField } from '@/fields/slug'

/**
 * Copy for the site's own pages, as opposed to the vault's contents.
 *
 * A page is a stack of blocks, not a fixed set of fields. Adding a section to
 * the landing page is then a new block plus the component that renders it —
 * this collection does not change, and neither does any page that does not use
 * the new section.
 *
 * Routes still live in code. A document here does not create a URL; it fills in
 * one that `src/app/(site)` already defines, matched on `slug`. Deleting the
 * `home` document does not remove the homepage — it makes it 404, loudly, which
 * is the failure mode we want over a page that silently renders empty.
 */
export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    group: 'Site',
    description: 'The copy on each page. Slugs are matched by the routes in code.',
  },
  access: {
    // Anyone can read: this is the public copy of a public site.
    read: anyone,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'Internal label for this page in the admin list.',
      },
    },
    slugField(),
    {
      name: 'seo',
      type: 'group',
      label: 'Search and social',
      fields: [
        {
          name: 'title',
          type: 'text',
          admin: {
            description:
              'Shown in the browser tab and search results. The site name is appended automatically. Falls back to the page title.',
          },
        },
        {
          name: 'description',
          type: 'textarea',
          admin: {
            description: 'The sentence under the link in search results. Around 155 characters.',
          },
        },
      ],
    },
    {
      name: 'layout',
      type: 'blocks',
      required: true,
      minRows: 1,
      labels: { singular: 'Section', plural: 'Sections' },
      blocks: [HeroBlock, MessageBlock],
    },
  ],
}
