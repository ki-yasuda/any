import type { KanjiEntry, WorksheetItem } from '../types/index'

interface GenerateOptions {
  maxItems?: number
}

export function generateWorksheet(
  entries: KanjiEntry[],
  options: GenerateOptions = {}
): WorksheetItem[] {
  const items: WorksheetItem[] = []

  for (const entry of entries) {
    for (const vocab of entry.vocabulary) {
      items.push({ number: 0, vocab, entry })
    }
  }

  const limited =
    options.maxItems !== undefined ? items.slice(0, options.maxItems) : items

  return limited.map((item, i) => ({ ...item, number: i + 1 }))
}
