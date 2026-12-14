import { cx } from '@/utils/cx'
import { LOGO_SRC } from './constants'
import type { LogoMarkProps } from './types'

export function LogoMark({ className = 'size-7', white = false }: LogoMarkProps) {
  return (
    <img
      src={LOGO_SRC}
      alt=""
      draggable={false}
      className={cx(className, 'select-none object-contain', white && 'brightness-0 invert')}
    />
  )
}
