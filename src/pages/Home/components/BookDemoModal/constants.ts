import type { Person } from '@/components/AvatarStack'
import type { Meeting } from './types'

const team: Person = { initials: 'MT', name: 'Monetunes team', className: 'bg-brand' }

export const DEFAULT_MEETINGS: Meeting[] = [
  {
    id: 'artists',
    title: 'Artists',
    description: 'Collect royalties you’re owed from 200+ collection societies.',
    durationMin: 30,
    kind: 'Collective',
    href: '#',
    hosts: [team, { initials: 'JD', name: 'Artist success', className: 'bg-sky-500' }],
  },
  {
    id: 'labels',
    title: 'Labels & Agencies',
    description: 'Collect royalties on behalf of other writers and producers.',
    durationMin: 30,
    kind: 'Collective',
    href: '#',
    hosts: [team, { initials: 'AK', name: 'Label partnerships', className: 'bg-rose-800' }],
  },
  {
    id: 'partners',
    title: 'Partners',
    description: 'Become a partner on Monetunes’ ecosystem.',
    durationMin: 30,
    kind: 'Collective',
    href: '#',
    hosts: [team],
  },
]
