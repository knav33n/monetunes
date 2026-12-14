import type { ReactNode } from 'react'
import type { ClassNameProps, Identifiable } from '@/types'

export type Side = 'left' | 'right'

export interface Point {
  x: number
  y: number
}

export interface SocietyNode extends Identifiable, Point {
  side: Side
  label: string
  mark: ReactNode
}

export interface NetworkDiagramProps extends ClassNameProps {
  nodes?: SocietyNode[]
}
