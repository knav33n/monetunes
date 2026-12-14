import type { ComponentPropsWithRef, ReactNode } from 'react'

export interface TextFieldProps extends Omit<ComponentPropsWithRef<'input'>, 'size'> {
  label: string
  hideLabel?: boolean
  icon?: ReactNode
  invalid?: boolean
  wrapperClassName?: string
}
