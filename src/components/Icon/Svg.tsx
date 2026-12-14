import { cx } from '@/utils/cx'
import type { SvgProps } from './types'

export function Svg({ title, className, viewBox, children, ...rest }: SvgProps) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      focusable="false"
      className={cx('size-4 shrink-0', className)}
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      {...rest}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  )
}
