import type { CollectionConfig } from 'payload'

import { canAccessAdmin, isAdmin, isAdminField, isStaff } from '@/access'

/**
 * Staff accounts. These are the only accounts that can reach /admin —
 * see `admin.user` in payload.config.ts. Public subscribers live in `members`.
 */
export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'role'],
    group: 'Team',
  },
  auth: true,
  access: {
    create: isAdmin,
    read: isStaff,
    update: isAdmin,
    delete: isAdmin,
    admin: canAccessAdmin,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      access: {
        // Editors must not be able to promote themselves.
        create: isAdminField,
        update: isAdminField,
      },
    },
  ],
}
