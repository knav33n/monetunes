import { cx } from '@/utils/cx'
import { DEFAULT_MARQUEE_DURATION_S } from './constants'
import type { MarqueeProps } from './types'

export function Marquee({
  children,
  label,
  duration = DEFAULT_MARQUEE_DURATION_S,
  pauseOnHover = true,
  fadeEdges = true,
  className,
  listClassName,
}: MarqueeProps) {
  const list = cx('flex items-center', listClassName)

  return (
    <div
      className={cx(
        'group relative overflow-hidden',
        fadeEdges && '[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]',
        className,
      )}
    >
      <div
        data-testid="marquee-track"
        className={cx('flex w-max animate-marquee', pauseOnHover && 'group-hover:[animation-play-state:paused]')}
        style={{ animationDuration: `${duration}s` }}
      >
        <ul aria-label={label} className={list}>
          {children}
        </ul>
        <ul aria-hidden="true" data-testid="marquee-clone" className={list}>
          {children}
        </ul>
      </div>
    </div>
  )
}
