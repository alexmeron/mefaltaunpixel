import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Dialog, Drawer, MotionProvider, MagmaToastProvider, useMagmaToast } from '..'

type Mode = 'magma' | 'standard'

describe.each<Mode>(['magma', 'standard'])('Dialog in %s mode', (mode) => {
  const setup = (props: Record<string, unknown> = {}) =>
    render(
      <MotionProvider mode={mode}>
        <Dialog trigger={<button>Open it</button>} title="Delete project" description="This cannot be undone." {...props}>
          <button>Inside</button>
        </Dialog>
      </MotionProvider>,
    )

  it('is closed until the trigger is pressed', () => {
    setup()
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('opens with an accessible name and description', async () => {
    const user = userEvent.setup()
    setup()
    await user.click(screen.getByRole('button', { name: 'Open it' }))
    const dialog = await screen.findByRole('dialog', { name: 'Delete project' })
    expect(dialog).toHaveProperty('tagName', 'DIV')
    expect(dialog.getAttribute('aria-describedby')).toBeTruthy()
    expect(document.getElementById(dialog.getAttribute('aria-describedby')!)?.textContent).toBe('This cannot be undone.')
  })

  it('moves focus inside on open and puts it back on the trigger when it closes', async () => {
    const user = userEvent.setup()
    setup()
    const trigger = screen.getByRole('button', { name: 'Open it' })
    await user.click(trigger)
    const dialog = await screen.findByRole('dialog')
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  it('closes with its close button, labelled by `closeLabel`', async () => {
    const user = userEvent.setup()
    setup({ closeLabel: 'Dismiss' })
    await user.click(screen.getByRole('button', { name: 'Open it' }))
    await user.click(await screen.findByRole('button', { name: 'Dismiss' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })

  it('hands `close` to a footer function', async () => {
    const user = userEvent.setup()
    setup({ footer: ({ close }: { close: () => void }) => <button onClick={close}>Cancel</button> })
    await user.click(screen.getByRole('button', { name: 'Open it' }))
    await user.click(await screen.findByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })

  it('reports changes through onOpenChange when uncontrolled', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    setup({ onOpenChange })
    await user.click(screen.getByRole('button', { name: 'Open it' }))
    await screen.findByRole('dialog')
    expect(onOpenChange).toHaveBeenLastCalledWith(true)
    await user.keyboard('{Escape}')
    await waitFor(() => expect(onOpenChange).toHaveBeenLastCalledWith(false))
  })

  it('stays closed while controlled `open` is false, even after a press', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    setup({ open: false, onOpenChange })
    await user.click(screen.getByRole('button', { name: 'Open it' }))
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('is open from the start with `defaultOpen`', async () => {
    setup({ defaultOpen: true })
    expect(await screen.findByRole('dialog', { name: 'Delete project' })).toBeTruthy()
  })
})

describe.each<Mode>(['magma', 'standard'])('Drawer in %s mode', (mode) => {
  const setup = (props: Record<string, unknown> = {}) =>
    render(
      <MotionProvider mode={mode}>
        <Drawer trigger={<button>Show</button>} title="Filters" description="Narrow the list." {...props}>
          <button>Inside</button>
        </Drawer>
      </MotionProvider>,
    )

  it('opens with an accessible name', async () => {
    const user = userEvent.setup()
    setup()
    expect(screen.queryByRole('dialog')).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Show' }))
    expect(await screen.findByRole('dialog', { name: 'Filters' })).toBeTruthy()
  })

  it('closes with Escape and returns focus to the trigger', async () => {
    const user = userEvent.setup()
    setup()
    const trigger = screen.getByRole('button', { name: 'Show' })
    await user.click(trigger)
    const drawer = await screen.findByRole('dialog')
    await waitFor(() => expect(drawer.contains(document.activeElement)).toBe(true))
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  it('is dragged away by its handle only', async () => {
    setup({ defaultOpen: true })
    const drawer = await screen.findByRole('dialog')
    await new Promise((r) => setTimeout(r, 600)) // fully open
    const pull = (el: Element, to: number) => {
      fireEvent.pointerDown(el, { pointerId: 1, isPrimary: true, button: 0, clientX: 200 })
      fireEvent.pointerMove(el, { pointerId: 1, isPrimary: true, clientX: to })
      fireEvent.pointerUp(el, { pointerId: 1, isPrimary: true, clientX: to })
    }
    for (const to of [0, 400]) {
      pull(drawer, to)
      pull(screen.getByText('Narrow the list.'), to)
    }
    await new Promise((r) => setTimeout(r, 600))
    expect(screen.queryByRole('dialog')).toBeTruthy()
    pull(drawer.querySelector('[class*="handle"]')!, 0)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })

  it('closes with its close button and with a footer `close`', async () => {
    const user = userEvent.setup()
    setup({ closeLabel: 'Shut', footer: ({ close }: { close: () => void }) => <button onClick={close}>Done</button> })
    await user.click(screen.getByRole('button', { name: 'Show' }))
    await user.click(await screen.findByRole('button', { name: 'Shut' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await user.click(screen.getByRole('button', { name: 'Show' }))
    await user.click(await screen.findByRole('button', { name: 'Done' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })

  it('does not open while controlled `open` is false', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    setup({ open: false, onOpenChange })
    await user.click(screen.getByRole('button', { name: 'Show' }))
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

function Fire({ options }: { options: Parameters<ReturnType<typeof useMagmaToast>['show']>[0] }) {
  const toast = useMagmaToast()
  return (
    <>
      <button onClick={() => toast.show(options)}>Fire</button>
      <button onClick={() => toast.close()}>Clear</button>
    </>
  )
}

describe.each<Mode>(['magma', 'standard'])('Toast in %s mode', (mode) => {
  const setup = (options = { title: 'Saved', description: 'All changes stored.' } as never, provider: Record<string, unknown> = {}) =>
    render(
      <MotionProvider mode={mode}>
        <MagmaToastProvider duration={60_000} {...provider}>
          <Fire options={options} />
        </MagmaToastProvider>
      </MotionProvider>,
    )

  it('shows the title and description of a toast', async () => {
    const user = userEvent.setup()
    setup()
    await user.click(screen.getByRole('button', { name: 'Fire' }))
    expect(await screen.findByText('Saved')).toBeTruthy()
    expect(screen.getByText('All changes stored.')).toBeTruthy()
  })

  it('exposes a labelled notifications region', async () => {
    const user = userEvent.setup()
    setup(undefined, { viewportLabel: 'Alerts' })
    await user.click(screen.getByRole('button', { name: 'Fire' }))
    await screen.findByText('Saved')
    expect(screen.getByLabelText('Alerts')).toBeTruthy()
  })

  it('dismisses with the close button, named by `closeLabel`', async () => {
    const user = userEvent.setup()
    setup(undefined, { closeLabel: 'Close toast' })
    await user.click(screen.getByRole('button', { name: 'Fire' }))
    await screen.findByText('Saved')
    // Base UI keeps the close button aria-hidden until the stack is expanded or it has focus, so it has no role-based name yet.
    await user.click(screen.getByLabelText('Close toast'))
    await waitFor(() => expect(screen.queryByText('Saved')).toBeNull())
  })

  it('calls onUndo and then confirms with the "undone" toast', async () => {
    const user = userEvent.setup()
    const onUndo = vi.fn()
    setup({ title: 'Archived', undo: true, onUndo } as never, { undoLabel: 'Take back', undoneTitle: 'Restored' })
    await user.click(screen.getByRole('button', { name: 'Fire' }))
    await user.click(await screen.findByRole('button', { name: /Take back/ }))
    expect(onUndo).toHaveBeenCalledTimes(1)
    expect(await screen.findByText('Restored')).toBeTruthy()
  })

  it('removes the toast by itself after its duration', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    try {
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
      setup({ title: 'Brief', duration: 500 } as never)
      await user.click(screen.getByRole('button', { name: 'Fire' }))
      await screen.findByText('Brief')
      await act(async () => { vi.advanceTimersByTime(1500) })
      await waitFor(() => expect(screen.queryByText('Brief')).toBeNull())
    } finally {
      vi.useRealTimers()
    }
  })
})

describe.each([['Dialog', Dialog, 'Open it'], ['Drawer', Drawer, 'Show']] as const)('%s while its parent re-renders', (_name, Surface, label) => {
  it('does not replay the opening animation, and `close` still works', async () => {
    const user = userEvent.setup()
    function Parent() {
      const [n, setN] = useState(0)
      return (
        <MotionProvider mode="magma">
          <button onClick={() => setN(n + 1)}>Rerender {n}</button>
          <Surface trigger={<button>{label}</button>} title="Panel" footer={({ close }: { close: () => void }) => <button onClick={close}>Done</button>}>
            <p>Body</p>
          </Surface>
        </MotionProvider>
      )
    }
    render(<Parent />)
    await user.click(screen.getByRole('button', { name: label }))
    await screen.findByRole('dialog')
    await new Promise((r) => setTimeout(r, 100))
    const animate = Element.prototype.animate as unknown as ReturnType<typeof vi.fn>
    const before = animate.mock.calls.length
    await user.click(screen.getByRole('button', { name: /Rerender/, hidden: true }))
    await screen.findByRole('button', { name: 'Rerender 1', hidden: true })
    await new Promise((r) => setTimeout(r, 100))
    expect(animate.mock.calls.length).toBe(before)
    await user.click(await screen.findByRole('button', { name: 'Done' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })
})
