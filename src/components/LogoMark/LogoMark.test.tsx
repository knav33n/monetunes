import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LogoMark } from './LogoMark'
import { LOGO_SRC } from './constants'

describe('LogoMark', () => {
  it('renders the official logo as a decorative image', () => {
    const { container } = render(<LogoMark />)
    const img = container.querySelector('img')!
    expect(img).toHaveAttribute('src', LOGO_SRC)
    expect(img).toHaveAttribute('alt', '')
  })

  it('uses the default size when no className is given', () => {
    const { container } = render(<LogoMark />)
    expect(container.querySelector('img')).toHaveClass('size-7')
  })

  it('recolours to white for red backgrounds', () => {
    const { container } = render(<LogoMark white className="size-9" />)
    const img = container.querySelector('img')!
    expect(img).toHaveClass('size-9', 'brightness-0', 'invert')
  })

  it('keeps the original colours by default', () => {
    const { container } = render(<LogoMark />)
    expect(container.querySelector('img')).not.toHaveClass('invert')
  })
})
