import { fireEvent } from '@testing-library/react'

export function fireAnimationEnd(el: Element) {
  fireEvent(el, new Event('webkitAnimationEnd', { bubbles: true }))
}
