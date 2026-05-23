export interface WordPart {
  kanji: string
  reading: string
}

export interface VocabItem {
  id: string
  word: string
  parts: WordPart[]
  okurigana: string
  before: string
  after: string
}

export interface KanjiEntry {
  kanji: string
  grade: number
  on: string[]
  kun: string[]
  stroke_count: number
  vocabulary: VocabItem[]
}

export interface GradeData {
  grade: number
  total: number
  entries: KanjiEntry[]
}

export interface WorksheetItem {
  number: number
  vocab: VocabItem
  entry: KanjiEntry
}

export type PrintMode = 'question' | 'answer'

export type SelectionMode = 'random' | 'custom'

export type AppStep = 'grade' | 'picker' | 'preview'
