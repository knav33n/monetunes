import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { fireAnimationEnd } from '@/test/utils'
import { SearchForm } from './SearchForm'

describe('SearchForm', () => {
  afterEach(() => vi.useRealTimers())

  it('renders a labelled search landmark', () => {
    render(<SearchForm />)
    expect(screen.getByRole('search')).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: 'Artist name or Spotify link' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Find my royalties' })).toBeEnabled()
  })

  it('shakes and does not search when submitted empty', async () => {
    const onSearch = vi.fn()
    render(<SearchForm onSearch={onSearch} />)

    await userEvent.click(screen.getByRole('button', { name: 'Find my royalties' }))

    expect(onSearch).not.toHaveBeenCalled()
    expect(screen.getByTestId('search-field')).toHaveClass('animate-shake')
    expect(screen.getByRole('searchbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('treats whitespace-only input as empty', async () => {
    const onSearch = vi.fn()
    render(<SearchForm onSearch={onSearch} />)

    await userEvent.type(screen.getByRole('searchbox'), '   {Enter}')

    expect(onSearch).not.toHaveBeenCalled()
  })

  it('clears the shake once its animation ends', async () => {
    render(<SearchForm />)
    await userEvent.click(screen.getByRole('button'))
    const field = screen.getByTestId('search-field')

    fireAnimationEnd(field)

    expect(field).not.toHaveClass('animate-shake')
    expect(screen.getByRole('searchbox')).not.toHaveAttribute('aria-invalid')
  })

  it('clears the invalid state on typing, even if the shake animation never runs', async () => {
    render(<SearchForm />)
    await userEvent.click(screen.getByRole('button'))

    await userEvent.type(screen.getByRole('searchbox'), 'D')

    expect(screen.getByTestId('search-field')).not.toHaveClass('animate-shake')
    expect(screen.getByRole('searchbox')).not.toHaveAttribute('aria-invalid')
  })

  it('submits the trimmed query, shows a busy state, then resets', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const onSearch = vi.fn()
    render(<SearchForm onSearch={onSearch} loadingMs={1000} />)

    await userEvent.type(screen.getByRole('searchbox'), '  Daft Punk  {Enter}')

    expect(onSearch).toHaveBeenCalledExactlyOnceWith('Daft Punk')
    const button = screen.getByRole('button', { name: 'Searching…' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')

    act(() => vi.advanceTimersByTime(1000))

    expect(screen.getByRole('button', { name: 'Find my royalties' })).toBeEnabled()
  })

  it('clears its pending timer on unmount', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const { unmount } = render(<SearchForm />)
    await userEvent.type(screen.getByRole('searchbox'), 'x{Enter}')

    unmount()

    expect(vi.getTimerCount()).toBe(0)
  })
})
