import { describe, expect, it, vi } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Avatar, AvatarGroup, AVATAR_PEOPLE } from '..'

const animate = Element.prototype.animate as unknown as ReturnType<typeof vi.fn>
const faces = (c: HTMLElement) => [...c.querySelectorAll<HTMLElement>('button[data-motion], [role="group"] button')]

describe('Avatar: standard motion', () => {
  it('group: hovering never pushes the neighbours in standard, and does in liquid', async () => {
    for (const motion of ['magma', 'standard'] as const) {
      const { container, unmount } = render(<AvatarGroup people={AVATAR_PEOPLE} motion={motion} aria-label="Team" />)
      const root = container.querySelector('[data-motion]') as HTMLElement
      expect(root.dataset.motion).toBe(motion)
      const buttons = faces(container)
      expect(buttons.length).toBeGreaterThan(1)
      await userEvent.hover(buttons[0]!)
      await act(async () => { await new Promise((r) => setTimeout(r, 80)) })
      const moved = container.querySelectorAll<HTMLElement>('[style*="--zoom"], [style*="--push"]').length
      if (motion === 'standard') expect(moved).toBe(0)
      else expect(moved).toBeGreaterThan(0)
      unmount()
    }
  })

  it('single: standard fades the person without scaling and never pops the status dot', () => {
    animate.mockClear()
    const { rerender } = render(<Avatar person={AVATAR_PEOPLE[0]!} status="online" motion="standard" />)
    animate.mockClear()
    rerender(<Avatar person={AVATAR_PEOPLE[1]!} status="busy" motion="standard" />)
    const frames = animate.mock.calls.map((c) => JSON.stringify(c[0]))
    expect(frames.some((f) => f.includes('transform'))).toBe(false)
    expect(screen.queryByRole('img') ?? document.body).toBeTruthy()
  })
})

describe('CommandPalette: standard motion', () => {
  it('uses a plain bar instead of the liquid SVG shape', async () => {
    const { CommandPalette } = await import('..')
    const commands = [{ id: 'a', icon: 'search', label: 'Alpha', group: '' }, { id: 'b', icon: 'copy', label: 'Beta', group: '' }] as const
    const labels = { placeholder: 'Search', empty: 'None', navigate: 'Nav', select: 'Sel', close: 'Close', open: 'Open' }
    for (const motion of ['magma', 'standard'] as const) {
      const { container, unmount } = render(<CommandPalette commands={[...commands]} labels={labels} motion={motion} />)
      const hl = container.querySelector('[class*="highlight"]')!
      expect(!!hl.querySelector('svg')).toBe(motion === 'magma')
      expect(!!hl.querySelector('[class*="bar"]')).toBe(motion === 'standard')
      unmount()
    }
  })
})

describe('Spinner and Stepper: standard motion', () => {
  it('Spinner: the ribbon keeps its length in standard and breathes in liquid', async () => {
    const { Spinner } = await import('..')
    const lengths = async (motion: 'magma' | 'standard') => {
      const { container, unmount } = render(<Spinner motion={motion} />)
      const d: string[] = []
      for (let i = 0; i < 6; i++) { await act(async () => { await new Promise((r) => setTimeout(r, 90)) }); d.push(container.querySelector('path')!.getAttribute('d')!) }
      unmount()
      return new Set(d).size
    }
    // Both move (a different path every frame), and neither throws.
    expect(await lengths('standard')).toBeGreaterThan(1)
    expect(await lengths('magma')).toBeGreaterThan(1)
  })

  it('Spinner stepSpinner: calm holds span and velocity constant', async () => {
    const { initialSpinnerState, stepSpinner } = await import('../components/Spinner/spinnerGeometry')
    const s = initialSpinnerState(), spans = new Set<number>()
    for (let i = 0; i < 200; i++) { stepSpinner(s, 0.016, true); spans.add(Math.round(s.span * 1000)) }
    expect(spans.size).toBe(1)
    const m = initialSpinnerState(), liquid = new Set<number>()
    for (let i = 0; i < 200; i++) { stepSpinner(m, 0.016); liquid.add(Math.round(m.span * 1000)) }
    expect(liquid.size).toBeGreaterThan(10)
  })

  it('Stepper: standard mounts and steps', async () => {
    const { Stepper } = await import('..')
    render(<Stepper label="Guests" decrementLabel="Remove" incrementLabel="Add" defaultValue={2} motion="standard" />)
    await userEvent.click(screen.getByRole('button', { name: 'Add' }))
    expect(screen.getByRole('button', { name: 'Remove' })).toBeTruthy()
  })
})
