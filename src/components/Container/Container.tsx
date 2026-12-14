import { cx } from '@/utils/cx'
import type { ContainerProps } from './types'

export function Container({ as: Element = 'div', className, ...rest }: ContainerProps) {
  return <Element className={cx('mx-auto w-full max-w-7xl px-5 sm:px-8', className)} {...rest} />
}
