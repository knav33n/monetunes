import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LogoMarquee } from './LogoMarquee'
import { DEFAULT_SOCIETIES } from './constants'

describe('LogoMarquee', () => {
  it('is a section labelled by its heading', () => {
    render(<LogoMarquee />)
    const heading = screen.getByRole('heading', { level: 2, name: 'We reconcile across 200+ societies' })
    expect(screen.getByRole('region', { name: heading.textContent! })).toBeInTheDocument()
  })

  it('exposes each society exactly once to assistive tech', () => {
    render(<LogoMarquee />)
    const list = screen.getByRole('list', { name: 'Collection societies' })
    const items = within(list).getAllByRole('listitem')
    expect(items.map((li) => li.textContent)).toEqual(DEFAULT_SOCIETIES.map((s) => s.name))
  })

  it('renders an aria-hidden clone for the loop', () => {
    render(<LogoMarquee />)
    const clone = screen.getByTestId('marquee-clone')
    expect(clone).toHaveAttribute('aria-hidden', 'true')
    expect(clone.children).toHaveLength(DEFAULT_SOCIETIES.length)
  })

  it('accepts a custom society list', () => {
    render(<LogoMarquee societies={[{ name: 'TONO', className: '' }]} />)
    expect(within(screen.getByRole('list')).getByText('TONO')).toBeInTheDocument()
  })
})
