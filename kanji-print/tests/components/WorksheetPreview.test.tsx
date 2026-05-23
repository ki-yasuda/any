import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import type { WorksheetItem } from '../../src/types/index'
import { WorksheetPreview } from '../../src/components/WorksheetPreview/WorksheetPreview'

const makeItems = (count: number): WorksheetItem[] =>
  Array.from({ length: count }, (_, i) => ({
    number: i + 1,
    entry: {
      kanji: '圧',
      grade: 5,
      on: ['アツ'],
      kun: ['お.す'],
      stroke_count: 5,
      vocabulary: [],
    },
    vocab: {
      id: `test-${i}`,
      word: '圧力',
      parts: [
        { kanji: '圧', reading: 'あつ' },
        { kanji: '力', reading: 'りょく' },
      ],
      okurigana: '',
      before: '気体の',
      after: 'を測る。',
    },
  }))

describe('WorksheetPreview', () => {
  it('renders print button', () => {
    render(<WorksheetPreview items={makeItems(3)} onPrint={vi.fn()} />)
    expect(screen.getByRole('button', { name: /印刷/ })).toBeInTheDocument()
  })

  it('calls onPrint when print button clicked', () => {
    const onPrint = vi.fn()
    render(<WorksheetPreview items={makeItems(3)} onPrint={onPrint} />)
    fireEvent.click(screen.getByRole('button', { name: /印刷/ }))
    expect(onPrint).toHaveBeenCalled()
  })

  it('shows item numbers', () => {
    render(<WorksheetPreview items={makeItems(3)} onPrint={vi.fn()} />)
    expect(screen.getAllByText(/^[①②③]/u).length).toBeGreaterThanOrEqual(1)
  })

  it('renders empty state when no items', () => {
    render(<WorksheetPreview items={[]} onPrint={vi.fn()} />)
    expect(screen.getByText(/漢字を選んでください/)).toBeInTheDocument()
  })
})
