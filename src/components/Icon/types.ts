import type { SVGProps } from 'react'
import type { ChildrenProps } from '@/types'

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  title?: string
}

export interface SvgProps extends IconProps, ChildrenProps {}
