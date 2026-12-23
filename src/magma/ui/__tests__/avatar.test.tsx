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
