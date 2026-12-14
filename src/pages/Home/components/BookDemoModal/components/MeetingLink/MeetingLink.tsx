import { AvatarStack } from '@/components/AvatarStack'
import { ClockIcon, UsersIcon } from '@/components/Icon'
import { Tag } from '@/components/Tag'
import type { MeetingLinkProps } from './types'

export function MeetingLink({ meeting: m }: MeetingLinkProps) {
  return (
    <a
      href={m.href}
      className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-white/[0.03] focus-visible:bg-white/[0.04] focus-visible:outline-none"
    >
      <article className="min-w-0 flex-1">
        <h3 className="font-semibold text-zinc-100">{m.title}</h3>
        <p className="mt-1 text-[15px] text-zinc-400">{m.description}</p>
        <ul aria-label="Details" className="mt-2 flex flex-wrap gap-2">
          <Tag as="li" icon={<ClockIcon />}>
            <time dateTime={`PT${m.durationMin}M`}>{m.durationMin} min</time>
          </Tag>
          <Tag as="li" icon={<UsersIcon />}>
            {m.kind}
          </Tag>
        </ul>
      </article>
      <AvatarStack people={m.hosts} label="Hosts" />
    </a>
  )
}
