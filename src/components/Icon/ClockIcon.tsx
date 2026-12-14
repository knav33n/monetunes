import type { IconProps } from './types'
import { Svg } from './Svg'

export function ClockIcon(props: IconProps) {
  return (
    <Svg viewBox="0 0 16 16" strokeWidth={1.5} {...props}>
      <circle cx="8" cy="8" r="6" />
      <path d="M8 5v3l2 1.5" />
    </Svg>
  )
}
