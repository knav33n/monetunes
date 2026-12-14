import { cx } from '@/utils/cx'
import type { WordMarkProps } from './types'

export function WordMark({ children, note, bold }: WordMarkProps) {
  return (
    <span className={cx('flex items-end text-[3cqw] leading-none', bold ? 'font-bold' : 'font-semibold italic')}>
      {note && <span className="mr-[0.1em] text-[1.25em] leading-none">♪</span>}
      <span className={bold ? 'tracking-tight' : 'rounded-[3px] bg-white px-[0.3em] py-[0.05em] text-ink'}>{children}</span>
    </span>
  )
}
