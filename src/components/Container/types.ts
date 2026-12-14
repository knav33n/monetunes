import type { HTMLAttributes } from 'react'
import type { PolymorphicProps } from '@/types'

export interface ContainerProps
  extends HTMLAttributes<HTMLElement>,
    PolymorphicProps<'div' | 'section' | 'header' | 'footer' | 'nav' | 'article'> {}
