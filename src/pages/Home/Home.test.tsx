import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Home } from './Home'

describe('Home', () => {
  it('renders the hero inside the main landmark', () => {
    render(<Home />)
    expect(screen.getByRole('main')).toContainElement(screen.getByRole('heading', { level: 1 }))
  })

  it('has exactly one h1', () => {
    render(<Home />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('forwards hero searches to onSearch', async () => {
    const onSearch = vi.fn()
    render(<Home onSearch={onSearch} />)
    await userEvent.type(screen.getByRole('searchbox'), 'Khruangbin{Enter}')
    expect(onSearch).toHaveBeenCalledWith('Khruangbin')
  })
})
