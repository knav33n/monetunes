import { cx } from '@/utils/cx'
import type { SectionLabelProps } from './types'

export function SectionLabel({ as: Element = 'p', className, ...rest }: SectionLabelProps) {
  return (
    <Element
      className={cx('text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400', className)}
      {...rest}
    />
  )
}
