import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

/**
 * Payload's Local API — an in-process database client, no HTTP hop. Use this
 * from Server Components and Route Handlers; only reach for `fetch` against
 * /api when the caller is in the browser.
 *
 * `getPayload` memoises per config, so calling it on every request is cheap.
 */
export const getPayloadClient = async (): Promise<Payload> => getPayload({ config })
