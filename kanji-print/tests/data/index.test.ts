import { describe, it, expect } from 'vitest'
import { getGradeData, getKanjiEntries } from '../../src/data/index'

describe('getGradeData', () => {
  it('loads grade 5 data', async () => {
    const data = await getGradeData(5)
    expect(data.grade).toBe(5)
    expect(data.entries.length).toBeGreaterThan(0)
  })

  it('throws for unsupported grade', async () => {
    await expect(getGradeData(7)).rejects.toThrow()
  })

  it('each entry has required fields', async () => {
    const data = await getGradeData(5)
    const entry = data.entries[0]
    expect(entry.kanji).toBeTruthy()
    expect(entry.grade).toBe(5)
    expect(Array.isArray(entry.on)).toBe(true)
    expect(Array.isArray(entry.kun)).toBe(true)
    expect(typeof entry.stroke_count).toBe('number')
    expect(Array.isArray(entry.vocabulary)).toBe(true)
    expect(entry.vocabulary.length).toBeGreaterThan(0)
  })

  it('each vocab item has required fields', async () => {
    const data = await getGradeData(5)
    const vocab = data.entries[0].vocabulary[0]
    expect(vocab.id).toBeTruthy()
    expect(vocab.word).toBeTruthy()
    expect(Array.isArray(vocab.parts)).toBe(true)
    expect(typeof vocab.okurigana).toBe('string')
    expect(typeof vocab.before).toBe('string')
    expect(typeof vocab.after).toBe('string')
  })
})

describe('getKanjiEntries', () => {
  it('returns entries for specified kanji', async () => {
    const entries = await getKanjiEntries(5, ['久', '仏'])
    expect(entries.length).toBe(2)
    const chars = entries.map(e => e.kanji)
    expect(chars).toContain('久')
    expect(chars).toContain('仏')
  })

  it('skips kanji not in grade data', async () => {
    const entries = await getKanjiEntries(5, ['久', '猫'])
    expect(entries.length).toBe(1)
    expect(entries[0].kanji).toBe('久')
  })

  it('returns empty array for empty list', async () => {
    const entries = await getKanjiEntries(5, [])
    expect(entries).toEqual([])
  })

  it('deduplicates kanji list', async () => {
    const entries = await getKanjiEntries(5, ['久', '久'])
    expect(entries.length).toBe(1)
  })
})
