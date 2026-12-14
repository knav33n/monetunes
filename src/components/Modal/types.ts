import type { ChildrenProps, ClassNameProps, DialogProps } from '@/types'

export type ModalSize = 'sm' | 'md' | 'lg'

interface ModalBaseProps extends DialogProps, ChildrenProps, ClassNameProps {
  size?: ModalSize
  closeOnBackdrop?: boolean
  closeLabel?: string
  bodyClassName?: string
}

export type ModalProps = ModalBaseProps &
  ({ labelledBy: string; label?: never } | { label: string; labelledBy?: never })
