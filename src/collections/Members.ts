import type { CollectionConfig } from 'payload'

import { anyone, isSelfOrStaff, isStaff, isStaffField } from '@/access'

/**
 * Public subscribers. Separate from `users` so that signing up on the site can
 * never grant admin access, and so subscription state has a home that Stripe
 * webhooks can write to without touching staff accounts.
 *
 * Billing fields are deliberately read-only to members — only server code
 * (a webhook running with `overrideAccess`) should ever set them.
 */
export const Members: CollectionConfig = {
  slug: 'members',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'plan', 'subscriptionStatus'],
    group: 'Audience',
  },
  auth: {
    tokenExpiration: 60 * 60 * 24 * 30, // 30 days
    cookies: {
      sameSite: 'Lax',
    },
  },
  access: {
    create: anyone, // public sign-up
    read: isSelfOrStaff,
    update: isSelfOrStaff,
    delete: isStaff,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'plan',
          type: 'select',
          required: true,
          defaultValue: 'free',
          options: [
            { label: 'Free', value: 'free' },
            { label: 'Pro (monthly)', value: 'pro-monthly' },
            { label: 'Pro (yearly)', value: 'pro-yearly' },
            { label: 'Lifetime', value: 'lifetime' },
          ],
          admin: { width: '50%' },
          access: { create: isStaffField, update: isStaffField },
        },
        {
          name: 'subscriptionStatus',
          type: 'select',
          required: true,
          defaultValue: 'none',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Trialing', value: 'trialing' },
            { label: 'Active', value: 'active' },
            { label: 'Past due', value: 'past_due' },
            { label: 'Canceled', value: 'canceled' },
          ],
          admin: { width: '50%' },
          access: { create: isStaffField, update: isStaffField },
        },
      ],
    },
    {
      name: 'billing',
      type: 'group',
      admin: {
        description: 'Written by billing webhooks. Do not edit by hand.',
      },
      access: { create: isStaffField, update: isStaffField, read: isStaffField },
      fields: [
        { name: 'stripeCustomerId', type: 'text', index: true },
        { name: 'stripeSubscriptionId', type: 'text', index: true },
        { name: 'currentPeriodEnd', type: 'date' },
      ],
    },
    {
      name: 'savedResources',
      type: 'relationship',
      relationTo: 'resources',
      hasMany: true,
      admin: {
        description: "The member's bookmarked resources.",
      },
    },
  ],
}
