import type { Access, FieldAccess, PayloadRequest } from 'payload'

import type { Member, User } from '@/payload-types'

/**
 * Payload runs one auth strategy per collection. `users` are staff who log into
 * /admin; `members` are the people who buy a subscription on the public site.
 * Both end up on `req.user`, so every check below narrows on `collection` first.
 */
const isUser = (user: unknown): user is User =>
  !!user && (user as { collection?: string }).collection === 'users'

const isMember = (user: unknown): user is Member =>
  !!user && (user as { collection?: string }).collection === 'members'

export const anyone: Access = () => true

export const isAdmin: Access = ({ req: { user } }) => isUser(user) && user.role === 'admin'

export const isAdminField: FieldAccess = ({ req: { user } }) => isUser(user) && user.role === 'admin'

/** Staff of any role — admins and editors both curate the vault. */
export const isStaff: Access = ({ req: { user } }) => isUser(user)

export const isStaffField: FieldAccess = ({ req: { user } }) => isUser(user)

/**
 * `access.admin` gates who may open /admin at all. It must return a plain
 * boolean — unlike the document-level checks, a `Where` query means nothing here.
 */
export const canAccessAdmin = ({ req: { user } }: { req: PayloadRequest }): boolean =>
  isUser(user)

/**
 * Public reads only see published resources; staff see drafts too so they can
 * preview unreleased work in the admin panel.
 */
export const isPublishedOrStaff: Access = ({ req: { user } }) => {
  if (isUser(user)) return true

  return {
    _status: {
      equals: 'published',
    },
  }
}

/** A member may only read or edit their own record. Staff may read all. */
export const isSelfOrStaff: Access = ({ req: { user } }) => {
  if (isUser(user)) return true
  if (isMember(user)) return { id: { equals: user.id } }

  return false
}

/**
 * True when the request comes from a member whose subscription is currently
 * paying. This is the single gate that premium resource payloads hang off —
 * when Stripe lands, only `subscriptionStatus` needs to stay accurate.
 */
export const hasActiveSubscription = (user: unknown): boolean => {
  if (!isMember(user)) return false

  return user.subscriptionStatus === 'active' || user.subscriptionStatus === 'trialing'
}

export { isMember, isUser }
