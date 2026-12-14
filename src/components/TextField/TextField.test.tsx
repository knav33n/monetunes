import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { TextField } from './TextField'

describe('TextField', () => {
  it('links a visible label to the input', () => {
    render(<TextField label="Email" />)
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument()
    expect(screen.getByText('Email')).not.toHaveClass('sr-only')
  })

  it('can hide the label visually while keeping the accessible name', () => {
    render(<TextField label="Search" hideLabel type="search" />)
    expect(screen.getByRole('searchbox', { name: 'Search' })).toBeInTheDocument()
    expect(screen.getByText('Search')).toHaveClass('sr-only')
  })

  it('uses a provided id', () => {
    render(<TextField label="Name" id="name" />)
    expect(screen.getByRole('textbox')).toHaveAttribute('id', 'name')
  })

  it('renders a decorative icon and pads the input for it', () => {
    render(<TextField label="Q" icon={<svg data-testid="icon" />} />)
    expect(screen.getByTestId('icon').parentElement).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByRole('textbox')).toHaveClass('pl-11')
  })

  it('marks itself invalid', () => {
    const { rerender } = render(<TextField label="Q" />)
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')
    rerender(<TextField label="Q" invalid />)
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('textbox')).toBeInvalid()
  })

  it('forwards input props, events and ref', async () => {
    const onChange = vi.fn()
    const ref = createRef<HTMLInputElement>()
    render(<TextField label="Q" ref={ref} placeholder="Type…" onChange={onChange} />)
    await userEvent.type(screen.getByPlaceholderText('Type…'), 'hi')
    expect(onChange).toHaveBeenCalledTimes(2)
    expect(ref.current).toBe(screen.getByRole('textbox'))
  })
})
