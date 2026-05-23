import { useState } from 'react'
import type { WorksheetItem, PrintMode } from '../../types/index'
import { PrintLayout } from '../PrintLayout/PrintLayout'

const CIRCLE_NUMBERS = [
  '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩',
  '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰', '⑱', '⑲', '⑳',
]

interface Props {
  items: WorksheetItem[]
  onPrint: () => void
}

export function WorksheetPreview({ items, onPrint }: Props) {
  const [previewMode, setPreviewMode] = useState<PrintMode>('question')

  if (items.length === 0) {
    return <p className="text-center text-gray-500 py-8">漢字を選んでください</p>
  }

  return (
    <div>
      {/* Screen controls (hidden when printing) */}
      <div className="print:hidden flex flex-col items-center gap-3 mb-4 px-4">
        <div className="flex rounded-lg border border-gray-300 overflow-hidden">
          <button
            type="button"
            onClick={() => setPreviewMode('question')}
            className={[
              'px-4 py-2 text-sm font-medium transition-colors',
              previewMode === 'question'
                ? 'bg-blue-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50',
            ].join(' ')}
          >
            問題
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode('answer')}
            className={[
              'px-4 py-2 text-sm font-medium transition-colors border-l border-gray-300',
              previewMode === 'answer'
                ? 'bg-blue-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50',
            ].join(' ')}
          >
            解答
          </button>
        </div>
        <button
          type="button"
          onClick={onPrint}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg font-bold text-lg"
        >
          印刷する（問題＋解答）
        </button>
      </div>

      {/* Screen preview: show selected mode only */}
      <div className="print:hidden overflow-auto">
        <PrintLayout
          items={items}
          circleNumbers={CIRCLE_NUMBERS}
          mode={previewMode}
        />
      </div>

      {/* Print output: both sheets with page break (hidden on screen) */}
      <div className="hidden print:block">
        <PrintLayout items={items} circleNumbers={CIRCLE_NUMBERS} mode="question" />
        <div style={{ pageBreakBefore: 'always', breakBefore: 'page' }} />
        <PrintLayout items={items} circleNumbers={CIRCLE_NUMBERS} mode="answer" />
      </div>
    </div>
  )
}
