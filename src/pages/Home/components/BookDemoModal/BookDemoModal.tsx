import { useId } from 'react'
import { LogoMark } from '@/components/LogoMark'
import { Modal } from '@/components/Modal'
import { DEFAULT_MEETINGS } from './constants'
import type { BookDemoModalProps } from './types'
import { MeetingLink } from './components/MeetingLink'

export function BookDemoModal({ open, onClose, meetings = DEFAULT_MEETINGS }: BookDemoModalProps) {
  const titleId = useId()

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      size="lg"
      bodyClassName="px-4 py-14 sm:px-10 md:px-20 md:py-32"
    >
      <div className="mx-auto max-w-[46rem]">
        <header className="rounded-xl border border-white/10 px-6 py-5">
          <span className="grid size-16 place-items-center rounded-full bg-brand">
            <LogoMark white className="size-9" />
          </span>
          <h2 id={titleId} className="mt-3 text-xl font-bold">
            Monetunes
          </h2>
        </header>

        <nav aria-label="Meeting types" className="mt-8">
          <ul className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10">
            {meetings.map((m) => (
              <li key={m.id}>
                <MeetingLink meeting={m} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Modal>
  )
}
