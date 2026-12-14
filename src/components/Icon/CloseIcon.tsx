import type { IconProps } from './types'
import { Svg } from './Svg'

export function CloseIcon(props: IconProps) {
  return (
    <Svg viewBox="0 0 20 20" strokeWidth={1.6} {...props}>
      <path d="m5 5 10 10M15 5 5 15" />
    </Svg>
  )
}
