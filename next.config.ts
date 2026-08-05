import path from 'path'
import { fileURLToPath } from 'url'

import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
  sassOptions: {
    // Puts src/styles on Sass' load path, so every *.module.scss can open with
    // `@use 'abstracts' as *;` instead of a relative chain of ../../..
    loadPaths: [path.join(dirname, 'src/styles')],
  },
  images: {
    // Payload serves uploads through its own route. Add hosts here if media
    // ever moves to S3/R2.
    remotePatterns: [],
  },
}

// withPayload wires the admin panel's bundling and the @payload-config alias.
export default withPayload(nextConfig)
