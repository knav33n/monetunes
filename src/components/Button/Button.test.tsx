import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('renders a non-submitting button by default', () => {
    render(<Button>Save</Button>)
    const button = screen.getByRole('button', { name: 'Save' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass('bg-brand', 'h-10')
  })

  it('passes through type and click handlers', async () => {
    const onClick = vi.fn()
    render(
      <Button type="submit" onClick={onClick}>
        Go
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Go' })
    expect(button).toHaveAttribute('type', 'submit')
    await userEvent.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it.each([
    ['primary', 'bg-brand'],
    ['secondary', 'border-white/15'],
    ['ghost', 'text-zinc-400'],
  ] as const)('applies the %s variant', (variant, cls) => {
    render(<Button variant={variant}>x</Button>)
    expect(screen.getByRole('button')).toHaveClass(cls)
  })

  it.each([
    ['sm', 'py-1.5'],
    ['md', 'h-10'],
    ['lg', 'h-12'],
    ['icon', 'size-9'],
  ] as const)('applies the %s size', (size, cls) => {
    render(<Button size={size}>x</Button>)
    expect(screen.getByRole('button')).toHaveClass(cls)
  })

  it('stretches with fullWidth and merges className', () => {
    render(
      <Button fullWidth className="mt-4">
        x
      </Button>,
    )
    expect(screen.getByRole('button')).toHaveClass('w-full', 'mt-4')
  })

  it('shows a busy, disabled state while loading', async () => {
    const onClick = vi.fn()
    render(
      <Button loading loadingText="Saving…" onClick={onClick}>
        Save
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Saving…' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    await userEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('keeps its label while loading when no loadingText is given', () => {
    render(<Button loading>Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
  })

  it('renders a decorative sheen only when asked', () => {
    const { rerender } = render(<Button>x</Button>)
    expect(screen.queryByTestId('button-sheen')).not.toBeInTheDocument()
    rerender(<Button sheen>x</Button>)
    expect(screen.getByTestId('button-sheen')).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders a link when given href', () => {
    render(
      <Button href="/pricing" variant="secondary" sheen>
        Pricing
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Pricing' })
    expect(link).toHaveAttribute('href', '/pricing')
    expect(link).toHaveClass('border-white/15')
    expect(link).not.toHaveAttribute('type')
  })

  it('takes an aria-label for icon-only buttons', () => {
    render(
      <Button size="icon" variant="ghost" aria-label="Close">
        <svg aria-hidden="true" />
      </Button>,
    )
    expect(screen.getByRole('button', { name: 'Close' })).toHaveClass('size-9')
  })
})
