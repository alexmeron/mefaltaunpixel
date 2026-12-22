import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { MotionProvider } from '../foundations/MotionProvider'
import { STANDARD_MOTION, useMotionMode, useMotionProps } from '../foundations/motionMode'

function Probe({ motion }: { motion?: 'magma' | 'standard' }) {
  return <output>{useMotionMode(motion)}</output>
}
function Props({ explicit }: { explicit?: number }) {
  const p = useMotionProps<{ motion?: 'magma' | 'standard'; stretch?: number }>('pagination', { stretch: explicit })
  return <output>{String(p.stretch)}</output>
}

describe('motion mode', () => {
  it('is magma by default', () => {
    expect(render(<Probe />).container.textContent).toBe('magma')
  })
  it('follows the nearest provider', () => {
    expect(render(<MotionProvider mode="standard"><Probe /></MotionProvider>).container.textContent).toBe('standard')
  })
  it('lets a component prop win over the provider', () => {
    expect(render(<MotionProvider mode="standard"><Probe motion="magma" /></MotionProvider>).container.textContent).toBe('magma')
  })
  it('applies the standard table only in standard mode', () => {
    const std = render(<MotionProvider mode="standard"><Props /></MotionProvider>).container.textContent
    expect(std).toBe(String(STANDARD_MOTION.pagination?.stretch))
    expect(render(<Props />).container.textContent).toBe('undefined')
  })
  it('lets an explicit prop win over the standard table', () => {
    expect(render(<MotionProvider mode="standard"><Props explicit={18} /></MotionProvider>).container.textContent).toBe('18')
  })
})
