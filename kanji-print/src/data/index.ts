import type { GradeData, KanjiEntry } from '../types/index'

const SUPPORTED_GRADES = [1, 2, 3, 4, 5, 6]

const gradeModules: Record<number, () => Promise<{ default: GradeData }>> = {
  1: () => import('./grade1.json'),
  2: () => import('./grade2.json'),
  3: () => import('./grade3.json'),
  4: () => import('./grade4.json'),
  5: () => import('./grade5.json'),
  6: () => import('./grade6.json'),
}

export async function getGradeData(grade: number): Promise<GradeData> {
  if (!SUPPORTED_GRADES.includes(grade)) {
    throw new Error(`Grade ${grade} is not supported. Use 1-6.`)
  }
  const mod = await gradeModules[grade]()
  return mod.default
}

export async function getKanjiEntries(
  grade: number,
  kanjiList: string[]
): Promise<KanjiEntry[]> {
  if (kanjiList.length === 0) return []

  const data = await getGradeData(grade)
  const unique = [...new Set(kanjiList)]
  const entryMap = new Map(data.entries.map(e => [e.kanji, e]))

  return unique.flatMap(k => {
    const entry = entryMap.get(k)
    return entry ? [entry] : []
  })
}
