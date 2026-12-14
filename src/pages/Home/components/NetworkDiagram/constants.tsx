import { CountMark } from './components/CountMark'
import { GemaMark } from './components/GemaMark'
import { JasracMark } from './components/JasracMark'
import { PrsMark } from './components/PrsMark'
import { WordMark } from './components/WordMark'
import type { Point, SocietyNode } from './types'

export const VIEWBOX = { width: 580, height: 365 } as const
export const CENTER: Point = { x: VIEWBOX.width / 2, y: VIEWBOX.height / 2 }
export const NODE_SIZE = 106
export const HUB_SIZE = 170

export const PULSE_PERIOD = 2.8
export const PULSE_DURATION = 1.4
export const PULSE_START = 1.6

export const IDLE_BORDER = 'rgba(255,255,255,0.08)'

export const DEFAULT_NODES: SocietyNode[] = [
  { id: 'prs', side: 'left', x: 53, y: 53, label: 'PRS for Music', mark: <PrsMark /> },
  { id: 'gema', side: 'left', x: 53, y: 183, label: 'GEMA', mark: <GemaMark /> },
  { id: 'sacem', side: 'left', x: 53, y: 312, label: 'SACEM', mark: <WordMark note>sacem</WordMark> },
  { id: 'ascap', side: 'right', x: 527, y: 53, label: 'ASCAP', mark: <WordMark note bold>ascap</WordMark> },
  { id: 'jasrac', side: 'right', x: 527, y: 183, label: 'JASRAC', mark: <JasracMark /> },
  { id: 'more', side: 'right', x: 527, y: 312, label: '200+ more societies', mark: <CountMark>200+</CountMark> },
]
