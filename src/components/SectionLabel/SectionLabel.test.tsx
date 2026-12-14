import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SectionLabel } from './SectionLabel'

describe('SectionLabel', () => {
  it('renders a paragraph by default with section-label styling', () => {
    render(<SectionLabel>New</SectionLabel>)
    const el = screen.getByText('New')
    expect(el.tagName).toBe('P')
    expect(el).toHaveClass('uppercase', 'tracking-[0.2em]')
  })

  it('can be a heading', () => {
    render(
      <SectionLabel as="h2" id="x" className="mt-2">
        Partners
      </SectionLabel>,
    )
    const heading = screen.getByRole('heading', { level: 2, name: 'Partners' })
    expect(heading).toHaveAttribute('id', 'x')
    expect(heading).toHaveClass('mt-2')
  })
})
