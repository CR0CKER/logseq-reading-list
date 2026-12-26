import { describe, expect, it } from 'vitest'
import { NEXT_STATUS, READING_STATUSES } from '../src/render'

describe('reading statuses', () => {
  it('lists the statuses in chip order', () => {
    expect(READING_STATUSES).toEqual(['to-read', 'reading', 'on-hold', 'read'])
  })

  it('cycles through every status and back to the start', () => {
    const seen: string[] = []
    let status: string = 'to-read'
    do {
      seen.push(status)
      status = NEXT_STATUS[status as keyof typeof NEXT_STATUS]
    } while (status !== 'to-read' && seen.length < 10)
    expect(seen).toEqual([...READING_STATUSES])
  })
})
