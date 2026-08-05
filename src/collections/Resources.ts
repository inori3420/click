import type { CollectionConfig } from 'payload'

import { isPublishedOrStaff, isStaff } from '@/access'
import { slugField } from '@/fields/slug'
import { gateResourcePayload } from '@/hooks/gateResourcePayload'

/**
 * A single item in the vault: one button today, one text animation or page
 * transition later. Nothing here is button-specific on purpose.
 *
 * Code lives in two parallel tracks. `react` is the primary deliverable and
 * `webflow` is the plain HTML/CSS/JS port for no-code users; a resource may
 * ship either or both, which is why neither is required.
 */
export const Resources: CollectionConfig = {
  slug: 'resources',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'tier', '_status', 'updatedAt'],
    group: 'Library',
    livePreview: {
      url: ({ data }) => `${process.env.NEXT_PUBLIC_SITE_URL}/demo/${data?.slug}`,
    },
  },
  access: {
    create: isStaff,
    read: isPublishedOrStaff,
    update: isStaff,
    delete: isStaff,
  },
  versions: {
    drafts: {
      autosave: { interval: 400 },
    },
    maxPerDoc: 25,
  },
  hooks: {
    afterRead: [gateResourcePayload],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField(),
    {
      name: 'tier',
      type: 'select',
      required: true,
      defaultValue: 'free',
      options: [
        { label: 'Free', value: 'free' },
        { label: 'Pro', value: 'pro' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Pro resources have their code withheld from non-subscribers.',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayAndTime' },
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData?._status === 'published' && !value) return new Date()
            return value
          },
        ],
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Overview',
          fields: [
            {
              name: 'excerpt',
              type: 'textarea',
              required: true,
              maxLength: 200,
              admin: {
                description: 'One or two lines shown on the vault card.',
              },
            },
            {
              name: 'category',
              type: 'relationship',
              relationTo: 'categories',
              required: true,
            },
            {
              name: 'tags',
              type: 'relationship',
              relationTo: 'tags',
              hasMany: true,
            },
            {
              name: 'thumbnail',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description:
                  'Optional. When empty the card renders the live demo instead, which is usually better for small components.',
              },
            },
            {
              name: 'previewVideo',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Optional silent loop played on card hover.',
              },
            },
          ],
        },
        {
          label: 'React',
          description: 'The primary implementation. Rendered live on the detail page.',
          fields: [
            {
              name: 'react',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'componentKey',
                  type: 'text',
                  admin: {
                    description:
                      'Key of the demo component registered in src/registry. Required for the live preview to render.',
                  },
                },
                {
                  name: 'dependencies',
                  type: 'array',
                  labels: { singular: 'Dependency', plural: 'Dependencies' },
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'name', type: 'text', required: true, admin: { width: '60%' } },
                        { name: 'version', type: 'text', admin: { width: '40%' } },
                      ],
                    },
                  ],
                },
                {
                  name: 'files',
                  type: 'array',
                  labels: { singular: 'File', plural: 'Files' },
                  admin: {
                    description: 'Copy-paste blocks, in the order a user should add them.',
                    initCollapsed: true,
                  },
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'filename',
                          type: 'text',
                          required: true,
                          admin: { width: '60%', placeholder: 'components/magnetic-button.tsx' },
                        },
                        {
                          name: 'language',
                          type: 'select',
                          required: true,
                          defaultValue: 'tsx',
                          options: ['tsx', 'ts', 'jsx', 'js', 'scss', 'css', 'bash'],
                          admin: { width: '40%' },
                        },
                      ],
                    },
                    {
                      name: 'code',
                      type: 'code',
                      required: true,
                      admin: { language: 'tsx' },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Webflow',
          description: 'Framework-free port for Webflow and plain HTML projects.',
          fields: [
            {
              name: 'webflow',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'html',
                  type: 'code',
                  admin: { language: 'html', description: 'Structure, with data attributes.' },
                },
                {
                  name: 'css',
                  type: 'code',
                  admin: { language: 'css' },
                },
                {
                  name: 'js',
                  type: 'code',
                  admin: {
                    language: 'javascript',
                    description: 'Goes in the before-</body> slot.',
                  },
                },
                {
                  name: 'scripts',
                  type: 'array',
                  labels: { singular: 'CDN script', plural: 'CDN scripts' },
                  admin: { description: 'External scripts this demo needs, e.g. the GSAP CDN.' },
                  fields: [{ name: 'src', type: 'text', required: true }],
                },
              ],
            },
          ],
        },
        {
          label: 'Docs',
          fields: [
            {
              name: 'docs',
              type: 'richText',
              admin: {
                description: 'Setup steps and explanation shown under the preview.',
              },
            },
            {
              name: 'attributes',
              type: 'array',
              labels: { singular: 'Attribute', plural: 'Attributes' },
              admin: {
                description: 'Configurable props / data attributes, documented one per row.',
                initCollapsed: true,
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', required: true, admin: { width: '40%' } },
                    { name: 'defaultValue', type: 'text', admin: { width: '25%' } },
                    { name: 'type', type: 'text', admin: { width: '35%' } },
                  ],
                },
                { name: 'description', type: 'textarea' },
              ],
            },
            {
              name: 'credit',
              type: 'group',
              fields: [
                { name: 'name', type: 'text' },
                { name: 'url', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'related',
      type: 'relationship',
      relationTo: 'resources',
      hasMany: true,
      maxRows: 4,
      filterOptions: ({ id }) => ({ id: { not_equals: id } }),
      admin: {
        description: 'Leave empty to fall back to same-category resources.',
      },
    },
  ],
}
