import type { ChildrenProps } from '@/types'

export interface WordMarkProps extends ChildrenProps<string> {
  note?: boolean
  bold?: boolean
}
