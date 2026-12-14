import type { HTMLAttributes } from 'react'
import type { PolymorphicProps } from '@/types'

export interface SectionLabelProps
  extends HTMLAttributes<HTMLElement>,
    PolymorphicProps<'p' | 'span' | 'h2' | 'h3' | 'h4'> {}
