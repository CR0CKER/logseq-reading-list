/** The fields of a Logseq block that propertyTargets reads. */
interface BlockRef {
  uuid: string
  preBlock?: boolean
  'preBlock?'?: boolean
}

/**
 * Where to write a book property so that it is both shown and saved.
 *
 * Logseq keeps page-level properties twice: on the page's first block
 * ("pre-block"), which it saves to the file, and on the page itself, which
 * the grid's query may return. Writing one doesn't update the other, so a
 * change to page-level properties has to go to both.
 */
export function propertyTargets(uuid: string, blocks: BlockRef[], page: { uuid: string } | null): string[] {
  const first = blocks[0]
  const isPreBlock = !!first && !!(first.preBlock || first['preBlock?'])
  if (page && isPreBlock && (uuid === page.uuid || uuid === first.uuid)) return [first.uuid, page.uuid]
  return [uuid]
}
