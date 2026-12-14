import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ClockIcon, CloseIcon, SearchIcon, UsersIcon } from '.'

const icons = { SearchIcon, CloseIcon, ClockIcon, UsersIcon }

describe.each(Object.entries(icons))('%s', (_, Icon) => {
  it('is decorative by default', () => {
    const { container } = render(<Icon />)
    const svg = container.querySelector('svg')!
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('focusable', 'false')
    expect(svg).toHaveClass('size-4')
  })

  it('becomes a labelled image when given a title', () => {
    render(<Icon title="Label" />)
    expect(screen.getByRole('img', { name: 'Label' })).toBeInTheDocument()
  })

  it('accepts sizing classes', () => {
    const { container } = render(<Icon className="size-6" />)
    expect(container.querySelector('svg')).toHaveClass('size-6')
  })
})
