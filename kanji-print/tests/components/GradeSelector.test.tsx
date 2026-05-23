import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { GradeSelector } from '../../src/components/GradeSelector/GradeSelector'

describe('GradeSelector', () => {
  it('renders grade buttons 1-6', () => {
    render(<GradeSelector onSelect={vi.fn()} />)
    for (let g = 1; g <= 6; g++) {
      expect(screen.getByRole('button', { name: `${g}年生` })).toBeInTheDocument()
    }
  })

  it('calls onSelect with clicked grade', () => {
    const onSelect = vi.fn()
    render(<GradeSelector onSelect={onSelect} />)
    fireEvent.click(screen.getByRole('button', { name: '5年生' }))
    expect(onSelect).toHaveBeenCalledWith(5)
  })

  it('highlights the selected grade', () => {
    render(<GradeSelector onSelect={vi.fn()} selectedGrade={5} />)
    const btn = screen.getByRole('button', { name: '5年生' })
    expect(btn).toHaveAttribute('aria-pressed', 'true')
  })

  it('other grades are not highlighted', () => {
    render(<GradeSelector onSelect={vi.fn()} selectedGrade={5} />)
    const btn3 = screen.getByRole('button', { name: '3年生' })
    expect(btn3).toHaveAttribute('aria-pressed', 'false')
  })
})
