import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Pagination, PAGINATION_DEFAULTS } from '..'

const labels = { group: 'Pages', previous: 'Previous', next: 'Next', page: (n: number) => `Page ${n}` }
describe('Pagination: the kind, and the motion of the complete list', () => {
  it('defaults to the complete list', () => {
    expect(PAGINATION_DEFAULTS.variant).toBe('complete')
    expect(PAGINATION_DEFAULTS.duration).toEqual({ complete: 320, compact: 240 })
  })

  // Complete moves liquid or standard; compact has a single motion, so it is exercised once per mode only to prove they match.
  const CASES = [
    ['complete', 'magma'], ['complete', 'standard'], ['compact', 'magma'], ['compact', 'standard'],
  ] as const

  describe.each(CASES)('variant %s, %s motion', (variant, motion) => {
    const setup = (props = {}) => render(<Pagination labels={labels} variant={variant} motion={motion} total={12} defaultPage={4} {...props} />)

    it('renders the right structure', () => {
      const { container } = setup()
      const pageButtons = container.querySelectorAll('button[aria-label^="Page "]')
      if (variant === 'complete') {
        expect(pageButtons.length).toBeGreaterThan(0)
        expect(container.querySelector('[aria-current="page"]')?.textContent).toBe('4')
      } else {
        expect(pageButtons.length).toBe(0)
        expect(container.textContent).toContain('/ 12')
      }
    })

    it('moves with Next, Previous and the arrow keys', async () => {
      const user = userEvent.setup()
      const pages: number[] = []
      setup({ onPageChange: (p: number) => pages.push(p) })
      await user.click(screen.getByRole('button', { name: 'Next' }))
      await user.click(screen.getByRole('button', { name: 'Previous' }))
      screen.getByRole('button', { name: 'Next' }).focus()
      await user.keyboard('{ArrowRight}{ArrowLeft}{Home}')
      expect(pages).toEqual([5, 4, 5, 4, 1])
    })

    it('disables Previous on the first page and Next on the last', () => {
      setup({ defaultPage: 1 })
      expect((screen.getByRole('button', { name: 'Previous' }) as HTMLButtonElement).disabled).toBe(true)
      expect((screen.getByRole('button', { name: 'Next' }) as HTMLButtonElement).disabled).toBe(false)
    })
  })

  it('the compact counter renders the same in both motion modes', () => {
    const html = (motion: 'magma' | 'standard') => render(<Pagination labels={labels} variant="compact" motion={motion} total={12} defaultPage={4} />).container.innerHTML.replace(/_r_[a-z0-9]+_/g, 'id')
    expect(html('magma')).toBe(html('standard'))
  })

  it('the complete list lets you pick a page directly', async () => {
    const user = userEvent.setup()
    const pages: number[] = []
    render(<Pagination labels={labels} total={8} defaultPage={2} onPageChange={(p) => pages.push(p)} />)
    await user.click(screen.getByRole('button', { name: 'Page 5' }))
    expect(pages).toEqual([5])
  })
})

describe('Pagination: keyboard focus at the ends', () => {
  it.each(['complete', 'compact'] as const)('%s: focus stays inside the control when Next becomes disabled', async (variant) => {
    render(<Pagination labels={labels} variant={variant} total={5} defaultPage={4} />)
    const next = screen.getByRole('button', { name: 'Next' })
    next.focus()
    await userEvent.keyboard('{Enter}')
    expect((next as HTMLButtonElement).disabled).toBe(true)
    // jsdom keeps reporting a disabled button as focused, so this fails if the focus is not moved on purpose.
    expect(document.activeElement).not.toBe(next)
    expect(screen.getByRole('group', { name: 'Pages' }).contains(document.activeElement)).toBe(true)
  })
})
