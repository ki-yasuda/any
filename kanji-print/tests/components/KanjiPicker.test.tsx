import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import type { KanjiEntry } from '../../src/types/index'
import { KanjiPicker } from '../../src/components/KanjiPicker/KanjiPicker'

const makeEntries = (chars: string[]): KanjiEntry[] =>
  chars.map(kanji => ({
    kanji,
    grade: 5,
    on: ['テスト'],
    kun: [],
    stroke_count: 5,
    vocabulary: [
      {
        id: `test-${kanji}`,
        word: `${kanji}語`,
        parts: [{ kanji, reading: 'てすと' }],
        okurigana: '',
        before: '',
        after: 'です。',
      },
    ],
  }))

describe('KanjiPicker', () => {
  it('renders kanji buttons', () => {
    const entries = makeEntries(['圧', '移', '因'])
    render(<KanjiPicker entries={entries} selected={[]} onToggle={vi.fn()} />)
    expect(screen.getByRole('button', { name: '圧' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '移' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '因' })).toBeInTheDocument()
  })

  it('calls onToggle with kanji when clicked', () => {
    const entries = makeEntries(['圧'])
    const onToggle = vi.fn()
    render(<KanjiPicker entries={entries} selected={[]} onToggle={onToggle} />)
    fireEvent.click(screen.getByRole('button', { name: '圧' }))
    expect(onToggle).toHaveBeenCalledWith('圧')
  })

  it('marks selected kanji with aria-pressed=true', () => {
    const entries = makeEntries(['圧', '移'])
    render(<KanjiPicker entries={entries} selected={['圧']} onToggle={vi.fn()} />)
    expect(screen.getByRole('button', { name: '圧' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
    expect(screen.getByRole('button', { name: '移' })).toHaveAttribute(
      'aria-pressed',
      'false'
    )
  })

  it('shows selected count', () => {
    const entries = makeEntries(['圧', '移', '因'])
    render(<KanjiPicker entries={entries} selected={['圧', '移']} onToggle={vi.fn()} />)
    expect(screen.getByText(/2/)).toBeInTheDocument()
  })
})
