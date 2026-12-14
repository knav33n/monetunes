import type { ClassNameProps } from '@/types'

export interface Person extends ClassNameProps {
  name: string
  initials: string
}

export interface AvatarStackProps extends ClassNameProps {
  people: Person[]
  label?: string
}
