import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BookDemoModal } from './BookDemoModal'
import { DEFAULT_MEETINGS } from './constants'

describe('BookDemoModal', () => {
  it('is a dialog named by the Monetunes heading', () => {
    render(<BookDemoModal open onClose={vi.fn()} />)
    expect(screen.getByRole('dialog', { name: 'Monetunes' })).toBeVisible()
  })

  it('is hidden when closed', () => {
    render(<BookDemoModal open={false} onClose={vi.fn()} />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('wires the close button to onClose', async () => {
    const onClose = vi.fn()
    render(<BookDemoModal open onClose={onClose} />)
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalled()
  })

  it('lists every meeting type as a link with its details', () => {
    render(<BookDemoModal open onClose={vi.fn()} />)
    const nav = screen.getByRole('navigation', { name: 'Meeting types' })
    const links = within(nav).getAllByRole('link')
    expect(links).toHaveLength(DEFAULT_MEETINGS.length)

    DEFAULT_MEETINGS.forEach((m, i) => {
      const link = links[i]
      expect(link).toHaveAttribute('href', m.href)
      expect(within(link).getByRole('heading', { level: 3, name: m.title })).toBeInTheDocument()
      expect(within(link).getByText(m.description)).toBeInTheDocument()

      const details = within(within(link).getByRole('list', { name: 'Details' })).getAllByRole('listitem')
      expect(details.map((d) => d.textContent)).toEqual([`${m.durationMin} min`, m.kind])
      expect(within(link).getByText(`${m.durationMin} min`)).toHaveAttribute('datetime', `PT${m.durationMin}M`)

      const hosts = within(within(link).getByRole('list', { name: 'Hosts' })).getAllByRole('listitem')
      expect(hosts.map((h) => h.textContent)).toEqual(m.hosts.map((h) => `${h.initials}${h.name}`))
    })
  })

  it('renders custom meetings', () => {
    render(
      <BookDemoModal
        open
        onClose={vi.fn()}
        meetings={[
          {
            id: 'x',
            title: 'Publishers',
            description: 'Catalogue audit.',
            durationMin: 45,
            kind: 'One-on-one',
            href: 'https://example.com/book',
            hosts: [],
          },
        ]}
      />,
    )
    expect(screen.getByRole('link', { name: /Publishers/ })).toHaveAttribute('href', 'https://example.com/book')
    expect(screen.getByText('45 min')).toHaveAttribute('datetime', 'PT45M')
    expect(screen.queryByRole('list', { name: 'Hosts' })).not.toBeInTheDocument()
  })
})
