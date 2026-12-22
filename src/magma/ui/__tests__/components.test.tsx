import { createRef, type ComponentType, type ReactElement } from 'react'
import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import {
  Button, Checkbox, MagmaActivity, MagmaAvatar, MagmaAvatarGroup, MagmaCalendar, MagmaCommandPalette, MagmaDataTable, MagmaInput,
  MagmaPagination, MagmaProgress, MagmaRating, MagmaSelect, MagmaSpinner, MagmaStepper, MagmaTooltip, MotionProvider, Select, Slider,
  Switch, Tabs, AVATAR_PEOPLE,
} from '..'

type Mode = 'magma' | 'standard'
const noop = () => {}

/** Every component that renders in place, with the smallest valid props. `target` is where `id`, `data-*` and `ref` must land. */
const CASES: { name: string; node: (extra: Record<string, unknown>) => ReactElement; target?: string }[] = [
  { name: 'Button', node: (p) => <Button {...p}>Save</Button> },
  { name: 'MagmaInput', node: (p) => <MagmaInput label="Email" {...p} />, target: 'input' },
  { name: 'Switch', node: (p) => <Switch aria-label="On" {...p} />, target: 'input[type="checkbox"]' },
  { name: 'Checkbox', node: (p) => <Checkbox label="Agree" {...p} />, target: 'input[type="checkbox"]' },
  { name: 'Tabs', node: (p) => <Tabs items={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} {...p} /> },
  { name: 'MagmaRating', node: (p) => <MagmaRating label="Rate" {...p} /> },
  { name: 'MagmaStepper', node: (p) => <MagmaStepper label="Qty" {...p} /> },
  { name: 'MagmaProgress', node: (p) => <MagmaProgress label="Loading" {...p} /> },
  { name: 'MagmaPagination', node: (p) => <MagmaPagination labels={{ group: 'Pages', previous: 'Prev', next: 'Next', page: (n: number) => `Page ${n}`, summary: ((a: number, b: number) => `${a} of ${b}`) } as never} {...p} /> },
  { name: 'MagmaSpinner', node: (p) => <MagmaSpinner label="Loading" {...p} />, target: 'svg' },
  { name: 'MagmaActivity', node: (p) => <MagmaActivity label="Activity" description="Details" {...p} /> },
  { name: 'MagmaAvatar', node: (p) => <MagmaAvatar person={AVATAR_PEOPLE[0]!} {...p} /> },
  { name: 'MagmaAvatarGroup', node: (p) => <MagmaAvatarGroup {...p} /> },
  { name: 'Select', node: (p) => <Select label="Pick" options={[{ value: 'a', label: 'A' }]} value="a" onChange={noop} {...p} />, target: 'button' },
  { name: 'MagmaSelect', node: (p) => <MagmaSelect {...p} /> },
  { name: 'MagmaCalendar', node: (p) => <MagmaCalendar {...p} /> },
  { name: 'MagmaTooltip', node: (p) => <MagmaTooltip {...p} /> },
  { name: 'Slider', node: (p) => <Slider variant="default" label="Volume" min={0} max={10} {...p} /> },
  { name: 'MagmaCommandPalette', node: (p) => <MagmaCommandPalette commands={[{ id: 'a', label: 'Open', icon: 'search', group: 'Actions' }]} labels={{ placeholder: 'Search', empty: 'None', navigate: 'Navigate', select: 'Select', close: 'Close', open: 'Open' } as never} {...p} /> },
  {
    name: 'MagmaDataTable',
    node: (p) => <MagmaDataTable label="People" rows={[{ id: 1, name: 'Ada' }]} columns={[{ id: 'name', header: 'Name', track: '1fr', render: (r: { name: string }) => r.name } as never]} {...p} />,
  },
]

describe.each<Mode>(['magma', 'standard'])('components in %s mode', (mode) => {
  it.each(CASES)('$name mounts without errors', ({ node }) => {
    const { container } = render(<MotionProvider mode={mode}>{node({})}</MotionProvider>)
    expect(container.firstElementChild).not.toBeNull()
  })

  it.each(CASES.filter((c) => c.name !== 'Button' && c.name !== 'MagmaTooltip'))('$name forwards id and data-* attributes', ({ node, target }) => {
    const { container } = render(<MotionProvider mode={mode}>{node({ id: 'probe', 'data-probe': 'yes' })}</MotionProvider>)
    const el = container.querySelector('#probe')
    expect(el, 'an element with the forwarded id').not.toBeNull()
    if (target) expect(el!.matches(target)).toBe(true)
    expect(container.querySelector('[data-probe="yes"]')).not.toBeNull()
  })
})

describe('ref forwarding', () => {
  it.each([
    ['MagmaInput', (r: never) => <MagmaInput label="E" ref={r} />, HTMLInputElement],
    ['Checkbox', (r: never) => <Checkbox label="A" ref={r} />, HTMLInputElement],
    ['MagmaRating', (r: never) => <MagmaRating label="R" ref={r} />, HTMLDivElement],
    ['MagmaProgress', (r: never) => <MagmaProgress label="P" ref={r} />, HTMLDivElement],
    ['MagmaCalendar', (r: never) => <MagmaCalendar ref={r} />, HTMLDivElement],
    ['MagmaSpinner', (r: never) => <MagmaSpinner ref={r} />, SVGSVGElement],
  ] as [string, (ref: never) => ReactElement, new () => Element][])('%s', (_name, make, Ctor) => {
    const ref = createRef<Element>()
    render(make(ref as never))
    expect(ref.current).toBeInstanceOf(Ctor)
  })
})

describe('forms', () => {
  it('Input forwards required, autoComplete and name to the <input>', () => {
    const { container } = render(<MagmaInput label="Email" name="email" required autoComplete="email" />)
    const input = container.querySelector('input')!
    expect(input.required).toBe(true)
    expect(input.getAttribute('autocomplete')).toBe('email')
    expect(input.name).toBe('email')
  })
  it('Checkbox forwards name, value and required to the <input>', () => {
    const { container } = render(<Checkbox label="Agree" name="agree" value="yes" required />)
    const input = container.querySelector('input')!
    expect(input.name).toBe('agree')
    expect(input.value).toBe('yes')
    expect(input.required).toBe(true)
  })
})

// Keep the type import used: a component type must stay assignable to React's ComponentType.
export type _Assignable = ComponentType<Record<string, never>> | undefined
