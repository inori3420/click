import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '@/access'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Library',
  },
  access: {
    create: isStaff,
    read: anyone,
    update: isStaff,
    delete: isStaff,
  },
  upload: {
    // Osmo-style cards are 1440x900; these sizes cover the card, the grid
    // thumbnail and the OG image without shipping the original to the browser.
    imageSizes: [
      { name: 'thumbnail', width: 480, height: 300, position: 'centre' },
      { name: 'card', width: 960, height: 600, position: 'centre' },
      { name: 'og', width: 1200, height: 630, position: 'centre' },
    ],
    focalPoint: false,
    mimeTypes: ['image/*', 'video/mp4', 'video/webm'],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
}
