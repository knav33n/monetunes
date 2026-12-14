import type { ClassNameProps } from '@/types'

export type SearchStatus = 'idle' | 'loading'

export interface SearchFormProps extends ClassNameProps {
  onSearch?: (query: string) => void
  loadingMs?: number
}
