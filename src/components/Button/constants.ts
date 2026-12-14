import type { ButtonSize, ButtonVariant } from './types'

export const BUTTON_BASE_CLASSES =
  'relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-md font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-80'

export const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white shadow-[0_8px_24px_-8px_rgba(216,25,59,0.6)] hover:-translate-y-px hover:bg-brand-600 active:translate-y-0 active:scale-[0.97]',
  secondary: 'border border-white/15 text-white hover:border-white/35 hover:bg-white/5',
  ghost: 'text-zinc-400 hover:bg-white/5 hover:text-white',
}

export const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-1.5 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-7 text-[15px]',
  icon: 'size-9',
}
