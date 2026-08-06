import type { GlobalConfig } from 'payload'

import { anyone, isStaff } from '@/access'

/**
 * The header. A global rather than a collection because there is exactly one of
 * it — a collection would invite a second, and then the site would have to pick.
 *
 * The account button is deliberately not here. It is a fixed piece of the auth
 * flow with an icon rather than a label, and making it editable would mean an
 * editor could remove the only way into an account.
 */
export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Header',
  admin: {
    group: 'Site',
    description: 'Links and the call to action in the site header.',
  },
  access: {
    read: anyone,
    update: isStaff,
  },
  fields: [
    {
      name: 'links',
      type: 'array',
      maxRows: 4,
      admin: {
        description: 'The grouped pill in the middle of the bar.',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'href',
          type: 'text',
          required: true,
        },
        {
          name: 'showResourceCount',
          type: 'checkbox',
          defaultValue: false,
          label: 'Badge this link with the live resource count',
          admin: {
            description:
              'The number is read from the catalogue on every request, so it cannot go stale.',
          },
        },
      ],
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Call to action',
      admin: {
        description: 'The filled button on the right. Leave the label empty to hide it.',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
        },
        {
          name: 'href',
          type: 'text',
        },
      ],
    },
  ],
}
