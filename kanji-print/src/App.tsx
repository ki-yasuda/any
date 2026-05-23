import { useState, useCallback, useMemo } from 'react'
import type { KanjiEntry, AppStep } from './types/index'
import { getGradeData } from './data/index'
import { generateWorksheet } from './utils/worksheetGenerator'
import { GradeSelector } from './components/GradeSelector/GradeSelector'
import { KanjiPicker } from './components/KanjiPicker/KanjiPicker'
import { WorksheetPreview } from './components/WorksheetPreview/WorksheetPreview'

const MAX_WORKSHEET_ITEMS = 20

export default function App() {
  const [step, setStep] = useState<AppStep>('grade')
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null)
  const [entries, setEntries] = useState<KanjiEntry[]>([])
  const [selectedKanji, setSelectedKanji] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGradeSelect = useCallback(async (grade: number) => {
    setLoading(true)
    setError(null)
    setSelectedKanji([])
    try {
      const data = await getGradeData(grade)
      setSelectedGrade(grade)
      setEntries(data.entries)
      setStep('picker')
    } catch {
      setError('データの読み込みに失敗しました。')
      setSelectedGrade(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleToggle = useCallback((kanji: string) => {
    setSelectedKanji(prev =>
      prev.includes(kanji) ? prev.filter(k => k !== kanji) : [...prev, kanji]
    )
  }, [])

  const worksheetItems = useMemo(() => {
    const selectedEntries = entries.filter(e => selectedKanji.includes(e.kanji))
    return generateWorksheet(selectedEntries, { maxItems: MAX_WORKSHEET_ITEMS })
  }, [entries, selectedKanji])

  const handlePrint = useCallback(() => {
    window.print()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm print:hidden">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800">漢字プリントメーカー</h1>
          <p className="text-sm text-gray-500">書き取り練習プリントを自動生成</p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 print:hidden">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {loading && (
          <div className="text-center py-8 text-gray-500">読み込み中...</div>
        )}

        {!loading && step === 'grade' && (
          <section>
            <h2 className="text-lg font-semibold text-gray-700 mb-4">学年を選んでください</h2>
            <GradeSelector onSelect={handleGradeSelect} selectedGrade={selectedGrade ?? undefined} />
          </section>
        )}

        {!loading && step === 'picker' && (
          <section>
            <div className="flex items-center gap-3 mb-4">
              <button
                type="button"
                onClick={() => setStep('grade')}
                className="text-blue-500 hover:underline text-sm"
              >
                ← 学年選択に戻る
              </button>
              <h2 className="text-lg font-semibold text-gray-700">
                {selectedGrade}年生の漢字
              </h2>
            </div>
            <KanjiPicker
              entries={entries}
              selected={selectedKanji}
              onToggle={handleToggle}
            />
            {selectedKanji.length > 0 && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setStep('preview')}
                  className="px-6 py-3 bg-green-500 text-white rounded-lg font-bold text-lg"
                >
                  プレビューを見る ({selectedKanji.length}字)
                </button>
              </div>
            )}
          </section>
        )}
      </main>

      {step === 'preview' && (
        <div>
          <div className="max-w-2xl mx-auto px-4 py-4 print:hidden">
            <button
              type="button"
              onClick={() => setStep('picker')}
              className="text-blue-500 hover:underline text-sm"
            >
              ← 漢字選択に戻る
            </button>
          </div>
          <WorksheetPreview items={worksheetItems} onPrint={handlePrint} />
        </div>
      )}
    </div>
  )
}
