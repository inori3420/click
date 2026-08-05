import type { Field } from 'payload'

export const slugify = (input: string): string =>
  input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')

/**
 * URL slug that fills itself in from another field the first time a document is
 * saved, then stays put — so renaming a title never silently breaks a live URL.
 */
export const slugField = (from = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'Set once from the title. Changing it changes the public URL.',
  },
  hooks: {
    beforeValidate: [
      ({ data, value }) => {
        if (typeof value === 'string' && value.length > 0) return slugify(value)

        const source = data?.[from]
        if (typeof source === 'string' && source.length > 0) return slugify(source)

        return value
      },
    ],
  },
})
