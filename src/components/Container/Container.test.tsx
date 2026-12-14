import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Container } from './Container'

describe('Container', () => {
  it('renders a div with the page width and padding', () => {
    render(<Container>content</Container>)
    const el = screen.getByText('content')
    expect(el.tagName).toBe('DIV')
    expect(el).toHaveClass('mx-auto', 'max-w-7xl', 'px-5', 'sm:px-8')
  })

  it('can render a semantic element and merge classes and attributes', () => {
    render(
      <Container as="footer" className="py-8" aria-label="Site footer">
        footer
      </Container>,
    )
    const el = screen.getByRole('contentinfo', { name: 'Site footer' })
    expect(el).toHaveClass('max-w-7xl', 'py-8')
  })
})
