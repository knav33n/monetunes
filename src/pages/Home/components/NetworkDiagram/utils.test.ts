import { describe, expect, it } from 'vitest'
import { CENTER, VIEWBOX } from './constants'
import { boxAround, pct, stagger } from './utils'

describe('NetworkDiagram utils', () => {
  it('pct converts a coordinate to a percentage', () => {
    expect(pct(145, 580)).toBe('25%')
    expect(pct(0, 365)).toBe('0%')
  })

  it('CENTER is the middle of the viewbox', () => {
    expect(CENTER).toEqual({ x: VIEWBOX.width / 2, y: VIEWBOX.height / 2 })
  })

  it('boxAround centres a square on a point', () => {
    expect(boxAround({ x: 290, y: 182.5 }, 58)).toEqual({
      left: pct(261, 580),
      top: pct(153.5, 365),
      width: pct(58, 580),
      height: pct(58, 365),
    })
  })

  it('stagger gives every node a distinct, alternating start', () => {
    const delays = [0, 1, 2, 3, 4, 5].map(stagger)
    expect(new Set(delays).size).toBe(6)
    const order = [...delays.keys()].sort((a, b) => delays[a] - delays[b])
    expect(order).toEqual([0, 3, 1, 4, 2, 5])
  })
})
