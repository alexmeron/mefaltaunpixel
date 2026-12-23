import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Checkbox, MagmaCommandPalette, MagmaPagination, MagmaRating, MagmaStepper, MotionProvider, Select, Slider, Switch, Tabs } from '..'

const modes = ['magma', 'standard'] as const

describe.each(modes)('keyboard, %s mode', (mode) => {
  const wrap = (node: React.ReactNode) => <MotionProvider mode={mode}>{node}</MotionProvider>

  it('Switch toggles with Space', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(wrap(<Switch aria-label="Notifications" onCheckedChange={onCheckedChange} />))
    await user.tab()
    await user.keyboard(' ')
    expect(onCheckedChange).toHaveBeenLastCalledWith(true)
    await user.keyboard(' ')
    expect(onCheckedChange).toHaveBeenLastCalledWith(false)
  })

  it('Checkbox toggles with Space and is reachable by Tab', async () => {
    const user = userEvent.setup()
    render(wrap(<Checkbox label="Agree" />))
    const box = screen.getByRole('checkbox', { name: 'Agree' }) as HTMLInputElement
    await user.tab()
    expect(document.activeElement).toBe(box)
    await user.keyboard(' ')
    expect(box.checked).toBe(true)
    await user.keyboard(' ')
    expect(box.checked).toBe(false)
  })

  it('Tabs: arrow keys move between tabs and select them', async () => {
    const user = userEvent.setup()
    render(wrap(<Tabs items={[{ value: 'a', label: 'Overview' }, { value: 'b', label: 'Activity' }, { value: 'c', label: 'Settings' }]} />))
    const tabs = screen.getAllByRole('tab')
    expect(tabs).toHaveLength(3)
    expect(tabs[0]!.getAttribute('aria-selected')).toBe('true')
    tabs[0]!.focus()
    await user.keyboard('{ArrowRight}')
    expect(document.activeElement).toBe(tabs[1])
    await user.keyboard('{ArrowRight}')
    expect(document.activeElement).toBe(tabs[2])
    await user.keyboard('{ArrowLeft}')
    expect(document.activeElement).toBe(tabs[1])
  })

  it('Tabs: only the selected tab is in the tab order', async () => {
    render(wrap(<Tabs items={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} />))
    const [one, two] = screen.getAllByRole('tab')
    expect(one!.getAttribute('tabindex')).not.toBe('-1')
    expect(two!.getAttribute('tabindex')).toBe('-1')
  })

  it('Slider: arrows, Home and End change the value within its range', async () => {
    const user = userEvent.setup()
    function Controlled() {
      const [v, setV] = useState(5)
      return <Slider variant="default" label="Volume" min={0} max={10} value={v} onValueChange={setV as never} />
    }
    render(wrap(<Controlled />))
    const thumb = screen.getByRole('slider')
    thumb.focus()
    await user.keyboard('{ArrowRight}')
    expect(thumb.getAttribute('aria-valuenow')).toBe('6')
    await user.keyboard('{ArrowLeft}{ArrowLeft}')
    expect(thumb.getAttribute('aria-valuenow')).toBe('4')
    await user.keyboard('{End}')
    expect(thumb.getAttribute('aria-valuenow')).toBe('10')
    await user.keyboard('{Home}')
    expect(thumb.getAttribute('aria-valuenow')).toBe('0')
  })

  it('Select: opens from the keyboard, picks with arrows + Enter, closes with Escape', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(wrap(<Select label="Colour" options={[{ value: 'a', label: 'Amber' }, { value: 'b', label: 'Blue' }]} value="a" onChange={onChange} />))
    const trigger = screen.getByRole('button', { name: /Colour/ })
    trigger.focus()
    await user.keyboard('{Enter}')
    const list = await screen.findByRole('listbox')
    // Focus enters the menu asynchronously, on the selected option.
    await waitFor(() => expect(list.contains(document.activeElement)).toBe(true))
    await user.keyboard('{ArrowDown}{Enter}')
    await waitFor(() => expect(onChange).toHaveBeenCalled())
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    trigger.focus()
    await user.keyboard('{Enter}')
    await screen.findByRole('listbox')
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  })

  it('Stepper: its buttons are keyboard operable', async () => {
    const user = userEvent.setup()
    render(wrap(<MagmaStepper label="Quantity" />))
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThanOrEqual(2)
    buttons.forEach((b) => expect(b.getAttribute('aria-label') || b.textContent).toBeTruthy())
    buttons[1]!.focus()
    await user.keyboard('{Enter}')
  })

  it('Rating: is focusable and exposes a name', async () => {
    const user = userEvent.setup()
    render(wrap(<MagmaRating label="Rate this" />))
    await user.tab()
    expect(document.activeElement).not.toBe(document.body)
    expect(screen.getByLabelText('Rate this', { exact: false })).toBeTruthy()
  })

  it('Pagination: Next and Previous are buttons with names', async () => {
    const user = userEvent.setup()
    render(wrap(<MagmaPagination labels={{ group: 'Pages', previous: 'Prev', next: 'Next', page: (n: number) => `Page ${n}`, summary: (a: number, b: number) => `${a} of ${b}` } as never} />))
    const next = screen.getByRole('button', { name: /Next/ })
    next.focus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('button', { name: /Prev/ })).toBeTruthy()
  })

  it('CommandPalette: Escape closes it', async () => {
    const user = userEvent.setup()
    render(wrap(<MagmaCommandPalette defaultOpen={false} commands={[{ id: 'a', label: 'Open', icon: 'search', group: 'Actions' }, { id: 'b', label: 'Close', icon: 'search', group: 'Actions' }]} labels={{ placeholder: 'Search', empty: 'None', navigate: 'Navigate', select: 'Select', close: 'Close', open: 'Open' } as never} />))
    await user.click(screen.getByRole('button', { name: /Open/ }))
    const input = await screen.findByRole('combobox')
    await waitFor(() => expect(document.activeElement).toBe(input))
    const first = input.getAttribute('aria-activedescendant')
    await user.keyboard('{ArrowDown}')
    expect(input.getAttribute('aria-activedescendant')).not.toBe(first)
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('combobox')).toBeNull())
  })
})
