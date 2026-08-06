import type { Block } from 'payload'

/**
 * A heading, a paragraph and one optional link. What the placeholder routes
 * (/join, /plans, /login) are made of, and enough for any page that is a
 * statement rather than a layout.
 */
export const MessageBlock: Block = {
  slug: 'message',
  interfaceName: 'MessageBlock',
  labels: { singular: 'Message', plural: 'Messages' },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
    },
    {
      name: 'body',
      type: 'textarea',
      required: true,
    },
    {
      name: 'button',
      type: 'group',
      admin: {
        description: 'Leave the label empty for no button.',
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
