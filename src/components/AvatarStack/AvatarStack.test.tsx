import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AvatarStack } from './AvatarStack'

const people = [
  { name: 'Ada Lovelace', initials: 'AL', className: 'bg-brand' },
  { name: 'Alan Turing', initials: 'AT' },
]

describe('AvatarStack', () => {
  it('lists people under an accessible label', () => {
    render(<AvatarStack people={people} label="Hosts" />)
    const items = within(screen.getByRole('list', { name: 'Hosts' })).getAllByRole('listitem')
    expect(items).toHaveLength(2)
  })

  it('shows initials visually but exposes full names', () => {
    render(<AvatarStack people={people} />)
    expect(screen.getByText('AL')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText('Ada Lovelace')).toHaveClass('sr-only')
  })

  it('uses a neutral background when none is given', () => {
    render(<AvatarStack people={people} />)
    expect(screen.getByTitle('Alan Turing')).toHaveClass('bg-zinc-600')
    expect(screen.getByTitle('Ada Lovelace')).toHaveClass('bg-brand')
  })

  it('renders nothing for an empty list', () => {
    const { container } = render(<AvatarStack people={[]} />)
    expect(container).toBeEmptyDOMElement()
  })
})
