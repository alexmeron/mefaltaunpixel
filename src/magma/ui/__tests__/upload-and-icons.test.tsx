import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AnimatedIconGrid, FileUpload, MotionProvider, type FileUploadHandle } from '..'

const labels = {
  choose: 'Choose files', dropTitle: 'Drop files', browse: 'browse', addMore: 'Add more',
  failed: 'Failed', retrying: 'Retrying', uploaded: 'Uploaded', removed: 'Removed', cancelled: 'Cancelled',
  pause: 'Pause', resume: 'Resume', retry: 'Retry', retryBusy: 'Retrying…', complete: 'Complete', remove: 'Remove',
  percent: (n: number) => `${n} percent`,
}

describe.each(['magma', 'standard'] as const)('FileUpload in %s mode', (mode) => {
  const setup = (props: Record<string, unknown> = {}) => {
    const ref = createRef<FileUploadHandle>()
    const utils = render(<MotionProvider mode={mode}><FileUpload ref={ref} labels={labels} {...props} /></MotionProvider>)
    return { ref, ...utils }
  }

  it('exposes the drop zone as a labelled button and hides the native input from assistive tech', () => {
    const { container } = setup()
    expect(screen.getByRole('button', { name: 'Choose files' })).toBeTruthy()
    const input = container.querySelector('input[type="file"]')!
    expect(input.getAttribute('aria-hidden')).toBe('true')
    expect(input.getAttribute('tabindex')).toBe('-1')
    expect(input.hasAttribute('multiple')).toBe(true)
  })

  it('adds a row per file through the handle, with a remove button named after the file', async () => {
    const { ref } = setup()
    act(() => ref.current!.add([{ name: 'report.pdf', size: 2_400_000 }, { name: 'photo.png', size: 800_000 }]))
    // Rows enter one after another, so each is awaited.
    expect(await screen.findByText('report.pdf')).toBeTruthy()
    expect(await screen.findByText('photo.png', {}, { timeout: 3000 })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Remove report.pdf' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Remove photo.png' })).toBeTruthy()
  })

  it('renders `initial` rows without any interaction', async () => {
    setup({ initial: [{ file: { name: 'seed.zip', size: 1024 }, state: 'done' }] })
    expect(await screen.findByText('seed.zip')).toBeTruthy()
  })

  it('disables the remove button as soon as it is pressed', async () => {
    const user = userEvent.setup()
    const { ref } = setup()
    act(() => ref.current!.add([{ name: 'gone.txt', size: 10 }]))
    const remove = await screen.findByRole('button', { name: 'Remove gone.txt' }) as HTMLButtonElement
    await user.click(remove)
    // The exit is a multi-stage layout animation that jsdom cannot measure, so only the immediate state is asserted.
    expect(remove.disabled).toBe(true)
  })

  it('reset() clears every row', async () => {
    const { ref } = setup()
    act(() => ref.current!.add([{ name: 'a.txt', size: 10 }]))
    await screen.findByText('a.txt')
    act(() => ref.current!.reset())
    await waitFor(() => expect(screen.queryByText('a.txt')).toBeNull(), { timeout: 3000 })
  })

  it('keeps the list in a polite live region', () => {
    const { container } = setup()
    expect(container.querySelector('[aria-live="polite"]')).not.toBeNull()
  })
})

const ICON_LABELS = Object.fromEntries(
  ['heart', 'bookmark', 'calendar', 'bell', 'download', 'trash', 'lock', 'eye', 'send', 'copy', 'refresh', 'theme', 'search', 'sound', 'star', 'wifi', 'menu', 'link']
    .map((id) => [id, `Icon ${id}`]),
) as never

describe.each(['magma', 'standard'] as const)('AnimatedIconGrid in %s mode', (mode) => {
  const setup = () => render(<MotionProvider mode={mode}><AnimatedIconGrid labels={ICON_LABELS} /></MotionProvider>)

  it('renders 18 buttons, each named by its label', () => {
    setup()
    expect(screen.getAllByRole('button')).toHaveLength(18)
    expect(screen.getByRole('button', { name: 'Icon heart' })).toBeTruthy()
  })

  it('hides the decorative svg from assistive tech', () => {
    const { container } = setup()
    container.querySelectorAll('button > svg').forEach((svg) => expect(svg.getAttribute('aria-hidden')).toBe('true'))
  })

  it('toggle icons carry aria-pressed and flip it when activated', async () => {
    const user = userEvent.setup()
    setup()
    const pressed = screen.getAllByRole('button', { pressed: false })
    expect(pressed.length).toBeGreaterThan(0)
    const first = pressed[0]!
    await user.click(first)
    expect(first.getAttribute('aria-pressed')).toBe('true')
    await user.click(first)
    expect(first.getAttribute('aria-pressed')).toBe('false')
  })

  it('is operable from the keyboard', async () => {
    const user = userEvent.setup()
    setup()
    const first = screen.getAllByRole('button', { pressed: false })[0]!
    first.focus()
    await user.keyboard('{Enter}')
    expect(first.getAttribute('aria-pressed')).toBe('true')
    await user.keyboard(' ')
    expect(first.getAttribute('aria-pressed')).toBe('false')
  })
})
