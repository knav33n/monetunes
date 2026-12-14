import { render, screen, within } from '@testing-library/react'
import { useReducedMotion } from 'framer-motion'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NetworkDiagram } from './NetworkDiagram'
import { DEFAULT_NODES } from './constants'
import type { SocietyNode } from './types'

vi.mock('framer-motion', async (importOriginal) => ({
  ...(await importOriginal<typeof import('framer-motion')>()),
  useReducedMotion: vi.fn(),
}))

describe('NetworkDiagram', () => {
  beforeEach(() => {
    vi.mocked(useReducedMotion).mockReturnValue(false)
  })

  it('is a figure described by a caption naming every society', () => {
    render(<NetworkDiagram />)
    const figure = screen.getByRole('figure')
    for (const n of DEFAULT_NODES) {
      expect(figure).toHaveAccessibleName(expect.stringContaining(n.label))
    }
  })

  it('lists each society with its accessible label', () => {
    render(<NetworkDiagram />)
    const list = screen.getByRole('list', { name: 'Collection societies' })
    const items = within(list).getAllByRole('listitem')
    expect(items).toHaveLength(DEFAULT_NODES.length)
    DEFAULT_NODES.forEach((n, i) => expect(items[i]).toHaveTextContent(n.label))
  })

  it('draws one connector per society, hidden from assistive tech', () => {
    const { container } = render(<NetworkDiagram />)
    expect(screen.getAllByTestId('connector')).toHaveLength(DEFAULT_NODES.length)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('points every connector at the hub', () => {
    render(<NetworkDiagram />)
    const ends = screen.getAllByTestId('connector').map((g) => {
      const line = g.querySelector('line')!
      return [line.getAttribute('x2'), line.getAttribute('y2')]
    })
    expect(new Set(ends.map(String)).size).toBe(1)
  })

  it('animates data pulses by default', () => {
    render(<NetworkDiagram />)
    expect(screen.getAllByTestId('pulse')).toHaveLength(DEFAULT_NODES.length)
  })

  it('drops the looping pulses but keeps the connectors and societies with reduced motion', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true)
    render(<NetworkDiagram />)
    expect(screen.queryAllByTestId('pulse')).toHaveLength(0)
    expect(screen.getAllByTestId('connector')).toHaveLength(DEFAULT_NODES.length)
    expect(screen.getAllByRole('listitem')).toHaveLength(DEFAULT_NODES.length)
  })

  it('renders custom nodes', () => {
    const nodes: SocietyNode[] = [{ id: 'stim', side: 'left', x: 53, y: 183, label: 'STIM', mark: 'STIM' }]
    render(<NetworkDiagram nodes={nodes} />)
    expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(1)
    expect(screen.getByRole('figure')).toHaveAccessibleName('Monetunes connects to STIM.')
  })
})
