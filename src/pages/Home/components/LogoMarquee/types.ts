import type { ClassNameProps } from '@/types'

export interface Society extends Required<ClassNameProps> {
  name: string
}

export interface LogoMarqueeProps extends ClassNameProps {
  societies?: Society[]
}
