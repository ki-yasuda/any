import type { KanjiEntry } from '../../types/index'

interface Props {
  entries: KanjiEntry[]
  selected: string[]
  onToggle: (kanji: string) => void
}

export function KanjiPicker({ entries, selected, onToggle }: Props) {
  const selectedSet = new Set(selected)

  return (
    <div>
      <p className="text-sm text-gray-500 mb-2">
        {selected.length}字 選択中
      </p>
      <div className="flex flex-wrap gap-2">
        {entries.map(entry => {
          const isSelected = selectedSet.has(entry.kanji)
          return (
            <button
              key={entry.kanji}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onToggle(entry.kanji)}
              className={[
                'w-11 h-11 rounded-lg text-xl font-bold border-2 transition-colors',
                isSelected
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400',
              ].join(' ')}
            >
              {entry.kanji}
            </button>
          )
        })}
      </div>
    </div>
  )
}
