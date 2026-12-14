import type { ReactNode } from 'react'
import type { ChildrenProps, ClassNameProps, PolymorphicProps } from '@/types'

export interface TagProps extends ChildrenProps, ClassNameProps, PolymorphicProps<'span' | 'li'> {
  icon?: ReactNode
}
