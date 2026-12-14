import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Tag } from './Tag'

describe('Tag', () => {
  it('renders its label in a span by default', () => {
    render(<Tag>Collective</Tag>)
    expect(screen.getByText('Collective').tagName).toBe('SPAN')
  })

  it('can render as a list item', () => {
    render(
      <ul>
        <Tag as="li">30 min</Tag>
      </ul>,
    )
    expect(screen.getByRole('listitem')).toHaveTextContent('30 min')
  })

  it('hides the icon from assistive tech', () => {
    render(<Tag icon={<svg data-testid="icon" />}>Label</Tag>)
    expect(screen.getByTestId('icon').parentElement).toHaveAttribute('aria-hidden', 'true')
  })

  it('omits the icon wrapper when there is no icon', () => {
    const { container } = render(<Tag>Label</Tag>)
    expect(container.querySelector('[aria-hidden]')).toBeNull()
  })
})
