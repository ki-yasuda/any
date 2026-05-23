interface Props {
  onSelect: (grade: number) => void
  selectedGrade?: number
}

const GRADES = [1, 2, 3, 4, 5, 6]

export function GradeSelector({ onSelect, selectedGrade }: Props) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {GRADES.map(g => (
        <button
          key={g}
          type="button"
          aria-pressed={g === selectedGrade}
          onClick={() => onSelect(g)}
          className={[
            'w-16 h-16 rounded-xl text-lg font-bold border-2 transition-colors',
            g === selectedGrade
              ? 'bg-blue-500 text-white border-blue-500'
              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400',
          ].join(' ')}
        >
          {g}年生
        </button>
      ))}
    </div>
  )
}
