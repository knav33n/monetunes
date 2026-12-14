import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Hero } from './Hero'

describe('Hero', () => {
  it('is a section labelled by the h1', () => {
    render(<Hero />)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1).toHaveTextContent('Find royalties you’re owed.')
    expect(screen.getByRole('region', { name: 'Find royalties you’re owed.' })).toBeInTheDocument()
  })

  it('renders the intro copy, search, diagram and society strip', () => {
    render(<Hero />)
    expect(screen.getByText(/scans 200\+ collection societies/)).toBeInTheDocument()
    expect(screen.getByRole('search')).toBeInTheDocument()
    expect(screen.getByRole('figure')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /We reconcile across/ })).toBeInTheDocument()
  })

  it('forwards searches to onSearch', async () => {
    const onSearch = vi.fn()
    render(<Hero onSearch={onSearch} />)
    await userEvent.type(screen.getByRole('searchbox'), 'Bonobo{Enter}')
    expect(onSearch).toHaveBeenCalledWith('Bonobo')
  })

  it('opens and closes the Book a demo dialog', async () => {
    render(<Hero />)
    const trigger = screen.getByRole('button', { name: 'Book a demo' })
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await userEvent.click(trigger)
    expect(screen.getByRole('dialog', { name: 'Monetunes' })).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
