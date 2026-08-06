import { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { Hero } from '../Hero'
import { Message } from '../Message'

type Block = Page['layout'][number]

/**
 * Turns a page's stack of blocks into its sections.
 *
 * This is the only place block types are mapped to components, and the switch
 * below is exhaustive on purpose: adding a block to `src/blocks` without adding
 * it here fails `npm run typecheck` rather than rendering an invisible gap that
 * nobody notices until an editor asks why their section is missing.
 */
export function PageBlocks({ layout }: { layout: Page['layout'] }) {
  return (
    <>
      {layout.map((block, index) => (
        <Fragment key={block.id ?? index}>{renderBlock(block)}</Fragment>
      ))}
    </>
  )
}

function renderBlock(block: Block) {
  switch (block.blockType) {
    case 'hero':
      return <Hero block={block} />
    case 'message':
      return <Message block={block} />
  }

  // Unreachable while every block type is handled above. If a new one is added
  // to the schema, `block` stops being `never` and this line stops compiling.
  const unhandled: never = block
  return unhandled
}
