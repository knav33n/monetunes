import { useId } from 'react'
import { cx } from '@/utils/cx'
import type { TextFieldProps } from './types'

export function TextField({
  label,
  hideLabel = false,
  icon,
  invalid = false,
  id,
  className,
  wrapperClassName,
  ...input
}: TextFieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId

  return (
    <div className={cx('group relative', wrapperClassName)}>
      <label htmlFor={inputId} className={hideLabel ? 'sr-only' : 'mb-1.5 block text-sm font-medium text-zinc-300'}>
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors group-focus-within:text-white [&>svg]:size-[18px]"
          >
            {icon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={invalid || undefined}
          className={cx(
            'h-12 w-full rounded-md border bg-white/[0.04] pr-4 text-base text-white placeholder:text-zinc-400 outline-none transition focus:bg-white/[0.06] focus:ring-4 [&::-webkit-search-cancel-button]:hidden',
            icon ? 'pl-11' : 'pl-4',
            invalid
              ? 'border-brand/70 focus:border-brand focus:ring-brand/20'
              : 'border-white/10 focus:border-brand/60 focus:ring-brand/15',
            className,
          )}
          {...input}
        />
      </div>
    </div>
  )
}
