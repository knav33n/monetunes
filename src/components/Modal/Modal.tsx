import { useEffect, useRef } from 'react'
import { Button } from '@/components/Button'
import { CloseIcon } from '@/components/Icon'
import { cx } from '@/utils/cx'
import { MODAL_SIZE_CLASSES } from './constants'
import type { ModalProps } from './types'

export function Modal({
  open,
  onClose,
  children,
  size = 'md',
  closeOnBackdrop = true,
  closeLabel = 'Close',
  className,
  bodyClassName = 'p-6 sm:p-8',
  labelledBy,
  label,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => closeOnBackdrop && e.target === e.currentTarget && onClose()}
      aria-labelledby={labelledBy}
      aria-label={label}
      className={cx(
        'modal m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1b] p-0 text-white shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm',
        MODAL_SIZE_CLASSES[size],
        className,
      )}
    >
      <div className={cx('relative max-h-[calc(100dvh-2rem)] overflow-y-auto', bodyClassName)}>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute! right-3 top-3 z-10 sm:right-4 sm:top-4"
        >
          <CloseIcon className="size-5" />
        </Button>
        {children}
      </div>
    </dialog>
  )
}
