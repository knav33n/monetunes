import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Modal } from './Modal'

const getDialog = () => screen.getByRole('dialog', { hidden: true }) as HTMLDialogElement

describe('Modal', () => {
  it('stays closed when open is false', () => {
    render(
      <Modal open={false} onClose={vi.fn()} label="Settings">
        body
      </Modal>,
    )
    expect(getDialog().open).toBe(false)
  })

  it('opens as a native modal with its content', () => {
    const showModal = vi.spyOn(HTMLDialogElement.prototype, 'showModal')
    render(
      <Modal open onClose={vi.fn()} label="Settings">
        <p>Hello</p>
      </Modal>,
    )
    expect(showModal).toHaveBeenCalledOnce()
    expect(screen.getByRole('dialog', { name: 'Settings' })).toContainElement(screen.getByText('Hello'))
  })

  it('can be named by an element inside it', () => {
    render(
      <Modal open onClose={vi.fn()} labelledBy="t">
        <h2 id="t">Invite people</h2>
      </Modal>,
    )
    expect(screen.getByRole('dialog', { name: 'Invite people' })).toBeInTheDocument()
  })

  it('closes the native dialog when open flips to false', () => {
    const { rerender } = render(
      <Modal open onClose={vi.fn()} label="x">
        body
      </Modal>,
    )
    rerender(
      <Modal open={false} onClose={vi.fn()} label="x">
        body
      </Modal>,
    )
    expect(getDialog().open).toBe(false)
  })

  it('calls onClose from the close button, with a custom label', async () => {
    const onClose = vi.fn()
    render(
      <Modal open onClose={onClose} label="x" closeLabel="Dismiss">
        body
      </Modal>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Dismiss' }))
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('calls onClose when dismissed natively (Esc)', () => {
    const onClose = vi.fn()
    render(
      <Modal open onClose={onClose} label="x">
        body
      </Modal>,
    )
    fireEvent(getDialog(), new Event('close'))
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('closes on a backdrop click but not on a click inside the content', async () => {
    const onClose = vi.fn()
    render(
      <Modal open onClose={onClose} label="x">
        <p>inside</p>
      </Modal>,
    )
    await userEvent.click(screen.getByText('inside'))
    expect(onClose).not.toHaveBeenCalled()

    fireEvent.click(getDialog())
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('ignores backdrop clicks when closeOnBackdrop is false', () => {
    const onClose = vi.fn()
    render(
      <Modal open onClose={onClose} label="x" closeOnBackdrop={false}>
        body
      </Modal>,
    )
    fireEvent.click(getDialog())
    expect(onClose).not.toHaveBeenCalled()
  })

  it.each([
    ['sm', 'max-w-md'],
    ['md', 'max-w-2xl'],
    ['lg', 'max-w-[56rem]'],
  ] as const)('applies the %s size', (size, cls) => {
    render(
      <Modal open onClose={vi.fn()} label="x" size={size}>
        body
      </Modal>,
    )
    expect(getDialog()).toHaveClass(cls)
  })
})
