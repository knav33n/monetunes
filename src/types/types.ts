import type { ElementType, ReactNode } from 'react'

/** Anything with an optional extra class list. */
export interface ClassNameProps {
  className?: string
}

/** Anything that renders children. Narrow T where only some content is allowed (e.g. string). */
export interface ChildrenProps<T = ReactNode> {
  children: T
}

/** Lets a component render as one of a fixed set of elements. */
export interface PolymorphicProps<E extends ElementType> {
  as?: E
}

/** A controlled overlay: dialogs, popups, drawers. */
export interface DialogProps {
  open: boolean
  onClose: () => void
}

/** A record with a stable id, for keys and lookups. */
export interface Identifiable {
  id: string
}
