/**
 * Kanji data generator
 *
 * Reads compact vocab sources from scripts/sources/gradeN.json,
 * enriches with metadata from the `kanji-data` npm package,
 * and writes full GradeData JSON to src/data/gradeN.json.
 *
 * Usage: npx tsx scripts/generate-kanji-data.ts [grade]
 *   grade: 1-6 (default: all)
 */

import * as fs from 'fs'
import * as path from 'path'
import * as kanjiLib from 'kanji-data'

const kanji = kanjiLib as {
  get: (char: string) => KanjiMeta | null
  getGrade: (grade: number) => string[]
}

interface KanjiMeta {
  kanji: string
  grade: number
  on_readings: string[]
  kun_readings: string[]
  stroke_count: number
}

interface CompactVocabEntry {
  word: string
  parts: [string, string][]
  okurigana?: string
  before?: string
  after?: string
}

interface CompactSource {
  grade: number
  entries: Record<string, CompactVocabEntry[]>
}

interface WordPart {
  kanji: string
  reading: string
}

interface VocabItem {
  id: string
  word: string
  parts: WordPart[]
  okurigana: string
  before: string
  after: string
}

interface KanjiEntry {
  kanji: string
  grade: number
  on: string[]
  kun: string[]
  stroke_count: number
  vocabulary: VocabItem[]
}

interface GradeData {
  grade: number
  total: number
  entries: KanjiEntry[]
}

function makeVocabId(grade: number, kanjiChar: string, word: string): string {
  const kanjiRomaji = kanjiChar.codePointAt(0)!.toString(16)
  const wordRomaji = [...word]
    .map(c => c.codePointAt(0)!.toString(16))
    .join('')
  return `${grade}-${kanjiRomaji}-${wordRomaji}`
}

function buildEntry(
  kanjiChar: string,
  meta: KanjiMeta,
  vocabList: CompactVocabEntry[]
): KanjiEntry {
  const vocabulary: VocabItem[] = vocabList.map(v => ({
    id: makeVocabId(meta.grade, kanjiChar, v.word),
    word: v.word,
    parts: v.parts.map(([k, r]) => ({ kanji: k, reading: r })),
    okurigana: v.okurigana ?? '',
    before: v.before ?? '',
    after: v.after ?? '',
  }))

  return {
    kanji: kanjiChar,
    grade: meta.grade,
    on: meta.on_readings,
    kun: meta.kun_readings,
    stroke_count: meta.stroke_count,
    vocabulary,
  }
}

function generateGrade(grade: number): void {
  const sourcePath = path.resolve(
    import.meta.dirname,
    `sources/grade${grade}.json`
  )

  if (!fs.existsSync(sourcePath)) {
    console.warn(`Source file not found: ${sourcePath}`)
    return
  }

  const source: CompactSource = JSON.parse(fs.readFileSync(sourcePath, 'utf-8'))
  const gradeKanjiList = kanji.getGrade(grade)

  const entries: KanjiEntry[] = []

  for (const kanjiChar of gradeKanjiList) {
    const meta = kanji.get(kanjiChar)
    if (!meta) {
      console.warn(`  No metadata for: ${kanjiChar}`)
      continue
    }

    const vocabList = source.entries[kanjiChar]
    if (!vocabList || vocabList.length === 0) {
      console.warn(`  No vocab source for: ${kanjiChar} (skipping)`)
      continue
    }

    entries.push(buildEntry(kanjiChar, meta, vocabList))
  }

  const gradeData: GradeData = {
    grade,
    total: entries.length,
    entries,
  }

  const outPath = path.resolve(
    import.meta.dirname,
    `../src/data/grade${grade}.json`
  )
  fs.writeFileSync(outPath, JSON.stringify(gradeData, null, 2) + '\n', 'utf-8')
  console.log(`Grade ${grade}: wrote ${entries.length} entries → ${outPath}`)
}

const args = process.argv.slice(2)
const targetGrades =
  args.length > 0
    ? args.map(Number).filter(n => n >= 1 && n <= 6)
    : [1, 2, 3, 4, 5, 6]

for (const g of targetGrades) {
  generateGrade(g)
}
