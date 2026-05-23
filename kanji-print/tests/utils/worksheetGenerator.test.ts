import { describe, it, expect } from 'vitest'
import type { KanjiEntry } from '../../src/types/index'
import { generateWorksheet } from '../../src/utils/worksheetGenerator'

const makeEntry = (kanji: string, vocabCount = 2): KanjiEntry => ({
  kanji,
  grade: 5,
  on: ['テスト'],
  kun: ['てすと'],
  stroke_count: 5,
  vocabulary: Array.from({ length: vocabCount }, (_, i) => ({
    id: `test-${kanji}-${i}`,
    word: `${kanji}語${i}`,
    parts: [{ kanji, reading: 'てすと' }],
    okurigana: '',
    before: 'テスト',
    after: 'です。',
  })),
})

describe('generateWorksheet', () => {
  it('generates items from entries', () => {
    const entries = [makeEntry('圧'), makeEntry('移')]
    const items = generateWorksheet(entries)
    expect(items.length).toBeGreaterThan(0)
  })

  it('assigns sequential numbers starting at 1', () => {
    const entries = [makeEntry('圧'), makeEntry('移')]
    const items = generateWorksheet(entries)
    items.forEach((item, i) => {
      expect(item.number).toBe(i + 1)
    })
  })

  it('each item references its parent entry', () => {
    const entry = makeEntry('圧')
    const items = generateWorksheet([entry])
    for (const item of items) {
      expect(item.entry.kanji).toBe('圧')
    }
  })

  it('each item contains a vocab item', () => {
    const entry = makeEntry('圧', 2)
    const items = generateWorksheet([entry])
    for (const item of items) {
      expect(item.vocab.id).toBeTruthy()
      expect(item.vocab.word).toBeTruthy()
    }
  })

  it('limits total items by maxItems option', () => {
    const entries = Array.from({ length: 5 }, (_, i) => makeEntry(`漢${i}`, 3))
    const items = generateWorksheet(entries, { maxItems: 10 })
    expect(items.length).toBeLessThanOrEqual(10)
  })

  it('returns empty array for empty entries', () => {
    expect(generateWorksheet([])).toEqual([])
  })

  it('skips entries with no vocabulary', () => {
    const emptyEntry = makeEntry('圧', 0)
    const normalEntry = makeEntry('移', 2)
    const items = generateWorksheet([emptyEntry, normalEntry])
    for (const item of items) {
      expect(item.entry.kanji).toBe('移')
    }
  })
})
