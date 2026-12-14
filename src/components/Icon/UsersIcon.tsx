import type { IconProps } from './types'
import { Svg } from './Svg'

export function UsersIcon(props: IconProps) {
  return (
    <Svg viewBox="0 0 16 16" strokeWidth={1.5} {...props}>
      <circle cx="6" cy="5.5" r="2.5" />
      <path d="M1.5 13.5c0-2.2 2-3.5 4.5-3.5s4.5 1.3 4.5 3.5M11 3.2a2.3 2.3 0 0 1 0 4.6M12.5 10.2c1.3.4 2 1.6 2 3.3" />
    </Svg>
  )
}
