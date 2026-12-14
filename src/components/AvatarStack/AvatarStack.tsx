import { cx } from '@/utils/cx'
import type { AvatarStackProps } from './types'

export function AvatarStack({ people, label = 'People', className }: AvatarStackProps) {
  if (people.length === 0) return null

  return (
    <ul aria-label={label} className={cx('flex shrink-0 -space-x-1', className)}>
      {people.map((p) => (
        <li
          key={p.name}
          title={p.name}
          className={cx(
            'grid size-7 place-items-center rounded-full text-[10px] font-semibold text-white ring-2 ring-[#1a1a1b]',
            p.className ?? 'bg-zinc-600',
          )}
        >
          <span aria-hidden="true">{p.initials}</span>
          <span className="sr-only">{p.name}</span>
        </li>
      ))}
    </ul>
  )
}
