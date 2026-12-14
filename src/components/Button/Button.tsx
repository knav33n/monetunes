import { cx } from '@/utils/cx'
import { BUTTON_BASE_CLASSES, BUTTON_SIZE_CLASSES, BUTTON_VARIANT_CLASSES } from './constants'
import type { ButtonProps } from './types'

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', sheen = false, fullWidth = false, className, children } = props

  const classes = cx(BUTTON_BASE_CLASSES, BUTTON_VARIANT_CLASSES[variant], BUTTON_SIZE_CLASSES[size], fullWidth && 'w-full', className)
  const content = (label: ButtonProps['children']) => (
    <>
      {sheen && (
        <span
          aria-hidden="true"
          data-testid="button-sheen"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-[20deg] animate-sheen bg-white/20"
        />
      )}
      <span className="relative inline-flex items-center gap-2">{label}</span>
    </>
  )

  if (props.href !== undefined) {
    const { variant: _v, size: _s, sheen: _sh, fullWidth: _f, className: _c, children: _ch, ...anchor } = props
    return (
      <a {...anchor} className={classes}>
        {content(children)}
      </a>
    )
  }

  const {
    variant: _v,
    size: _s,
    sheen: _sh,
    fullWidth: _f,
    className: _c,
    children: _ch,
    loading = false,
    loadingText,
    disabled,
    type = 'button',
    ...button
  } = props
  return (
    <button {...button} type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={classes}>
      {content(loading && loadingText ? loadingText : children)}
    </button>
  )
}
