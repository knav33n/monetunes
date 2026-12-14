import type { CountMarkProps } from './types'

export function CountMark({ children }: CountMarkProps) {
  return <span className="text-[4.1cqw] font-bold tracking-tight text-brand">{children}</span>
}
