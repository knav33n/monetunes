import type { IconProps } from './types'
import { Svg } from './Svg'

export function SearchIcon(props: IconProps) {
  return (
    <Svg viewBox="0 0 20 20" strokeWidth={1.6} {...props}>
      <circle cx="9" cy="9" r="5.5" />
      <path d="m13.2 13.2 3.3 3.3" />
    </Svg>
  )
}
