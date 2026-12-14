import { useId } from 'react'
import { SectionLabel } from '@/components/SectionLabel'
import { Marquee } from '@/components/Marquee'
import { cx } from '@/utils/cx'
import { DEFAULT_SOCIETIES } from './constants'
import type { LogoMarqueeProps } from './types'

export function LogoMarquee({ societies = DEFAULT_SOCIETIES, className }: LogoMarqueeProps) {
  const headingId = useId()

  return (
    <section
      aria-labelledby={headingId}
      className={cx('animate-fade-up border-t border-white/10 pt-8 [animation-delay:1s]', className)}
    >
      <SectionLabel as="h2" id={headingId}>
        We reconcile across 200+ societies
      </SectionLabel>
      <Marquee label="Collection societies" className="mt-6">
        {societies.map((s) => (
          <li
            key={s.name}
            className="flex h-14 shrink-0 items-center px-7 text-lg text-zinc-400 transition-colors duration-300 hover:text-white sm:px-10"
          >
            <span className={s.className}>{s.name}</span>
          </li>
        ))}
      </Marquee>
    </section>
  )
}
