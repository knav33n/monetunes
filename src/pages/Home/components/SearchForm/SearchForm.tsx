import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/Button'
import { SearchIcon } from '@/components/Icon'
import { TextField } from '@/components/TextField'
import { cx } from '@/utils/cx'
import { DEFAULT_LOADING_MS } from './constants'
import type { SearchFormProps, SearchStatus } from './types'

export function SearchForm({ onSearch, loadingMs = DEFAULT_LOADING_MS, className }: SearchFormProps) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<SearchStatus>('idle')
  const [shaking, setShaking] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) {
      setShaking(true)
      return
    }
    onSearch?.(trimmed)
    setStatus('loading')
    timer.current = setTimeout(() => setStatus('idle'), loadingMs)
  }

  return (
    <search role="search" className={className}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 lg:flex-row" noValidate>
        <div
          data-testid="search-field"
          onAnimationEnd={() => setShaking(false)}
          className={cx('flex-1', shaking && 'animate-shake')}
        >
          <TextField
            label="Artist name or Spotify link"
            hideLabel
            type="search"
            name="q"
            autoComplete="off"
            placeholder="Artist name or Spotify link"
            icon={<SearchIcon />}
            invalid={shaking}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setShaking(false)
            }}
          />
        </div>
        <Button type="submit" size="lg" sheen loading={status === 'loading'} loadingText="Searching…">
          Find my royalties
        </Button>
      </form>
    </search>
  )
}
