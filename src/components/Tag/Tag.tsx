import { cx } from '@/utils/cx'
import type { TagProps } from './types'

export function Tag({ children, icon, as: Element = 'span', className }: TagProps) {
  return (
    <Element
      className={cx(
        'inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-xs font-medium text-zinc-200',
        className,
      )}
    >
      {icon && (
        <span aria-hidden="true" className="inline-flex [&>svg]:size-3">
          {icon}
        </span>
      )}
      {children}
    </Element>
  )
}
