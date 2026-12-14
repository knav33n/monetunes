import { VIEWBOX } from './constants'
import type { Point } from './types'

export const pct = (value: number, total: number) => `${(value / total) * 100}%`

export function boxAround(p: Point, size: number) {
  return {
    left: pct(p.x - size / 2, VIEWBOX.width),
    top: pct(p.y - size / 2, VIEWBOX.height),
    width: pct(size, VIEWBOX.width),
    height: pct(size, VIEWBOX.height),
  }
}

export const stagger = (i: number) => (i % 3) * 0.6 + (i >= 3 ? 0.3 : 0)
