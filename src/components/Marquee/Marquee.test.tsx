import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Marquee } from './Marquee'

const items = ['One', 'Two', 'Three'].map((t) => <li key={t}>{t}</li>)

describe('Marquee', () => {
  it('exposes the items once, under its label', () => {
    render(<Marquee label="Partners">{items}</Marquee>)
    const list = screen.getByRole('list', { name: 'Partners' })
    expect(within(list).getAllByRole('listitem').map((li) => li.textContent)).toEqual(['One', 'Two', 'Three'])
    expect(screen.getAllByRole('list')).toHaveLength(1)
  })

  it('renders an aria-hidden copy for the seamless loop', () => {
    render(<Marquee>{items}</Marquee>)
    const clone = screen.getByTestId('marquee-clone')
    expect(clone).toHaveAttribute('aria-hidden', 'true')
    expect(clone.children).toHaveLength(3)
  })

  it('uses the given loop duration', () => {
    render(<Marquee duration={12}>{items}</Marquee>)
    expect(screen.getByTestId('marquee-track')).toHaveStyle({ animationDuration: '12s' })
  })

  it('pauses on hover and fades its edges by default', () => {
    const { container } = render(<Marquee>{items}</Marquee>)
    expect(screen.getByTestId('marquee-track').className).toContain('group-hover:[animation-play-state:paused]')
    expect((container.firstChild as HTMLElement).className).toContain('mask-image')
  })

  it('can opt out of hover pause and edge fade', () => {
    const { container } = render(
      <Marquee pauseOnHover={false} fadeEdges={false}>
        {items}
      </Marquee>,
    )
    expect(screen.getByTestId('marquee-track').className).not.toContain('paused')
    expect((container.firstChild as HTMLElement).className).not.toContain('mask-image')
  })
})
