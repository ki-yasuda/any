import type { WorksheetItem, PrintMode } from '../../types/index'

interface Props {
  items: WorksheetItem[]
  circleNumbers: string[]
  mode: PrintMode
}

function RubyText({ text, reading }: { text: string; reading: string }) {
  return (
    <ruby>
      {text}
      <rt>{reading}</rt>
    </ruby>
  )
}

function SentenceBox({ item, mode }: { item: WorksheetItem; mode: PrintMode }) {
  const { vocab } = item
  const isQuestion = mode === 'question'

  return (
    <div className="sentence-box flex flex-col items-center" style={{ writingMode: 'vertical-rl' }}>
      <span className="text-sm text-gray-500 mb-1">
        {item.number}
      </span>
      <span className="text-base leading-loose">
        {vocab.before}
        {isQuestion ? (
          <span className="kanji-blank inline-block border-b-2 border-gray-800" style={{ width: '2em' }}>
            {'　'.repeat([...vocab.word].length - [...vocab.okurigana].length)}
          </span>
        ) : (
          <>
            {vocab.parts.map((part, i) => (
              <RubyText key={i} text={part.kanji} reading={part.reading} />
            ))}
          </>
        )}
        {vocab.okurigana && <span>{vocab.okurigana}</span>}
        {vocab.after}
      </span>
    </div>
  )
}

export function PrintLayout({ items, circleNumbers, mode }: Props) {
  return (
    <div
      className="print-page bg-white"
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '10mm',
        boxSizing: 'border-box',
      }}
    >
      <h1 className="text-center text-xl font-bold mb-4 print:text-lg">
        漢字書き取り練習
        {mode === 'answer' && '（答え）'}
      </h1>
      <div
        className="flex flex-row-reverse flex-wrap gap-4 justify-start"
        style={{ writingMode: 'vertical-rl' }}
      >
        {items.map((item, i) => (
          <div key={item.vocab.id} className="flex flex-col items-center gap-1">
            <span className="text-sm">{circleNumbers[i] ?? String(i + 1)}</span>
            <div style={{ writingMode: 'vertical-rl' }}>
              <SentenceBox item={item} mode={mode} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
