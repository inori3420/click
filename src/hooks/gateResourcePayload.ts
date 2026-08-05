import type { CollectionAfterReadHook } from 'payload'

import { hasActiveSubscription, isUser } from '@/access'

/**
 * The paywall, in one place.
 *
 * Every read of a Pro resource by someone without an active subscription comes
 * back with the code stripped and `locked: true` set. Metadata — title, blurb,
 * thumbnail, tags, docs — stays intact so the vault card and the detail page
 * can still render and sell the upgrade.
 *
 * This runs server-side on every read path (REST, GraphQL, Local API), so the
 * UI can never leak paid code by forgetting a check. Anything running with
 * `overrideAccess: true` and no user (build-time queries, webhooks) is treated
 * as unauthenticated and gets the locked shape too — deliberately, so a
 * statically rendered page cannot bake paid code into the HTML.
 */
export const gateResourcePayload: CollectionAfterReadHook = ({ doc, req }) => {
  if (doc?.tier !== 'pro') return { ...doc, locked: false }

  // Staff always see everything, including in live preview.
  if (isUser(req.user)) return { ...doc, locked: false }
  if (hasActiveSubscription(req.user)) return { ...doc, locked: false }

  return {
    ...doc,
    locked: true,
    react: {
      ...doc.react,
      files: [],
    },
    webflow: {
      ...doc.webflow,
      html: null,
      css: null,
      js: null,
    },
  }
}
