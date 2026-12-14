import type { ChildrenProps, ClassNameProps } from '@/types'

export interface MarqueeProps extends ChildrenProps, ClassNameProps {
  label?: string
  duration?: number
  pauseOnHover?: boolean
  fadeEdges?: boolean
  listClassName?: string
}
