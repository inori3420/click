import type { Block } from 'payload'

/**
 * The landing hero: headline, paragraph, up to two calls to action, and
 * optionally the marquee rows of showcase cards.
 *
 * The cards are not content — they come from the resource catalogue — so there
 * is nothing here to edit about them beyond whether they appear at all.
 */
export const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: 'Hero', plural: 'Heroes' },
  fields: [
    {
      name: 'heading',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Two lines at desktop. Balanced automatically — do not add line breaks.',
      },
    },
    {
      name: 'paragraph',
      type: 'textarea',
      admin: {
        description: 'Sits under the heading at the same width.',
      },
    },
    {
      name: 'buttons',
      type: 'array',
      maxRows: 2,
      admin: {
        description: 'The first is filled, the second outlined — unless you say otherwise below.',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          admin: {
            description:
              'Two tokens are available: {count} becomes the number of published resources, and {s} becomes a plural "s" unless that number is 1. So "Browse {count} component{s}" reads correctly at any size.',
          },
        },
        {
          name: 'href',
          type: 'text',
          required: true,
        },
        {
          name: 'variant',
          type: 'select',
          defaultValue: 'primary',
          options: [
            { label: 'Filled', value: 'primary' },
            { label: 'Dark', value: 'secondary' },
          ],
        },
      ],
    },
    {
      name: 'showcase',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show the scrolling resource cards',
    },
  ],
}
