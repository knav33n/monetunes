import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import type { ChildrenProps } from '@/types'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

interface ButtonOwnProps extends ChildrenProps {
  variant?: ButtonVariant
  size?: ButtonSize
  sheen?: boolean
  fullWidth?: boolean
}

export type ButtonAsButton = ButtonOwnProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
    loading?: boolean
    loadingText?: ReactNode
  }

export type ButtonAsLink = ButtonOwnProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
    loading?: never
    loadingText?: never
  }

export type ButtonProps = ButtonAsButton | ButtonAsLink
