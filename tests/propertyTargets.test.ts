import { describe, expect, it } from 'vitest'
import { propertyTargets } from '../src/propertyTargets'

describe('propertyTargets', () => {
  const page = { uuid: 'page' }

  it('writes a properties block on its own', () => {
    const blocks = [{ uuid: 'cover' }, { uuid: 'props' }]
    expect(propertyTargets('props', blocks, page)).toEqual(['props'])
  })

  it.each(['page', 'pre'])('writes page-level properties to the first block and the page (from %s)', (uuid) => {
    expect(propertyTargets(uuid, [{ uuid: 'pre', 'preBlock?': true }, { uuid: 'x' }], page)).toEqual(['pre', 'page'])
    expect(propertyTargets(uuid, [{ uuid: 'pre', preBlock: true }], page)).toEqual(['pre', 'page'])
  })

  it('leaves a content block alone on a page that also has page-level properties', () => {
    expect(propertyTargets('props', [{ uuid: 'pre', 'preBlock?': true }, { uuid: 'props' }], page)).toEqual(['props'])
  })

  it('falls back to the given uuid when the page cannot be read', () => {
    expect(propertyTargets('page', [], null)).toEqual(['page'])
  })
})
