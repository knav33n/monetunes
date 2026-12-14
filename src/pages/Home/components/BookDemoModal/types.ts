import type { Person } from '@/components/AvatarStack'
import type { DialogProps, Identifiable } from '@/types'

export interface Meeting extends Identifiable {
  title: string
  description: string
  durationMin: number
  kind: 'Collective' | 'One-on-one'
  href: string
  hosts: Person[]
}

export interface BookDemoModalProps extends DialogProps {
  meetings?: Meeting[]
}
