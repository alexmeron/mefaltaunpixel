import { type ReactElement } from 'react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  AnimatedIconGrid, Button, Checkbox, Dialog, Drawer, FileUpload, MagmaActivity, MagmaAvatar, MagmaAvatarGroup, MagmaCalendar,
  MagmaCommandPalette, MagmaDataTable, MagmaInput, MagmaPagination, MagmaProgress, MagmaRating, MagmaSelect, MagmaSpinner,
  MagmaStepper, MagmaTooltip, MagmaToastProvider, MotionProvider, Select, Slider, Switch, Tabs, AVATAR_PEOPLE, useMagmaToast,
} from '..'

const noop = () => {}

/** jsdom has no layout or computed colour, so the rules that need them are off. Everything else runs. */
async function violations(node: Element) {
  const result = await axe.run(node, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false }, 'scrollable-region-focusable': { enabled: false } },
  })
  return result.violations.map((v) => `${v.id}: ${v.help} -> ${v.nodes.map((n) => n.target.join(' ') + ' [' + (n.failureSummary ?? '').replace(/\s+/g, ' ') + ']').join(' | ')}`)
}

const uploadLabels = {
  choose: 'Choose files', dropTitle: 'Drop files', browse: 'browse', addMore: 'Add more', failed: 'Failed', retrying: 'Retrying', uploaded: 'Uploaded',
  removed: 'Removed', cancelled: 'Cancelled', pause: 'Pause', resume: 'Resume', retry: 'Retry', retryBusy: 'Retrying…', complete: 'Complete', remove: 'Remove',
  percent: (n: number) => `${n} percent`,
}
const iconLabels = Object.fromEntries(
  ['heart', 'bookmark', 'calendar', 'bell', 'download', 'trash', 'lock', 'eye', 'send', 'copy', 'refresh', 'theme', 'search', 'sound', 'star', 'wifi', 'menu', 'link'].map((id) => [id, id]),
) as never

const CASES: [string, () => ReactElement][] = [
  ['Button', () => <Button>Save</Button>],
  ['Input', () => <MagmaInput label="Email" />],
  ['Switch', () => <Switch aria-label="Notifications" />],
  ['Checkbox', () => <Checkbox label="Agree" />],
  ['Tabs', () => <Tabs items={[{ value: 'a', label: 'Overview' }, { value: 'b', label: 'Activity' }]} />],
  ['Rating', () => <MagmaRating label="Rate" />],
  ['Stepper', () => <MagmaStepper label="Quantity" />],
  ['Progress', () => <MagmaProgress label="Loading" />],
  ['Spinner', () => <MagmaSpinner label="Loading" />],
  ['Activity', () => <MagmaActivity label="Activity" description="Details" />],
  ['Avatar', () => <MagmaAvatar person={AVATAR_PEOPLE[0]!} />],
  ['AvatarGroup', () => <MagmaAvatarGroup />],
  ['Select', () => <Select label="Pick" options={[{ value: 'a', label: 'A' }]} value="a" onChange={noop} />],
  ['Calendar', () => <MagmaCalendar />],
  ['Tooltip', () => <MagmaTooltip />],
  ['Slider', () => <Slider variant="default" label="Volume" min={0} max={10} />],
  ['Pagination', () => <MagmaPagination labels={{ group: 'Pages', previous: 'Prev', next: 'Next', page: (n: number) => `Page ${n}`, summary: (a: number, b: number) => `${a} of ${b}` } as never} />],
  ['DataTable', () => <MagmaDataTable label="People" rows={[{ id: 1, name: 'Ada' }]} columns={[{ id: 'name', header: 'Name', track: '1fr', render: (r: { name: string }) => r.name } as never]} />],
  ['FileUpload', () => <FileUpload labels={uploadLabels} initial={[{ file: { name: 'a.txt', size: 10 }, state: 'done' }]} />],
  ['AnimatedIconGrid', () => <AnimatedIconGrid labels={iconLabels} />],
]

describe.each(['magma', 'standard'] as const)('axe, %s mode', (mode) => {
  it.each(CASES)('%s has no violations', async (_name, make) => {
    const { container } = render(<MotionProvider mode={mode}>{make()}</MotionProvider>)
    expect(await violations(container)).toEqual([])
  })

  it('CommandPalette, open, has no violations', async () => {
    const user = userEvent.setup()
    render(
      <MotionProvider mode={mode}>
        <MagmaCommandPalette defaultOpen={false} commands={[{ id: 'a', label: 'Open', icon: 'search', group: 'Actions' }]} labels={{ placeholder: 'Search', empty: 'None', navigate: 'Navigate', select: 'Select', close: 'Close', open: 'Open' } as never} />
      </MotionProvider>,
    )
    await user.click(screen.getByRole('button', { name: /Open/ }))
    await screen.findByRole('combobox')
    expect(await violations(document.body)).toEqual([])
  })

  it('Dialog, open, has no violations', async () => {
    const user = userEvent.setup()
    render(<MotionProvider mode={mode}><Dialog trigger={<button>Open</button>} title="Delete" description="Sure?"><p>Body</p></Dialog></MotionProvider>)
    await user.click(screen.getByRole('button', { name: 'Open' }))
    await screen.findByRole('dialog')
    expect(await violations(document.body)).toEqual([])
  })

  it('Drawer, open, has no violations', async () => {
    const user = userEvent.setup()
    render(<MotionProvider mode={mode}><Drawer trigger={<button>Show</button>} title="Filters" description="Narrow"><p>Body</p></Drawer></MotionProvider>)
    await user.click(screen.getByRole('button', { name: 'Show' }))
    await screen.findByRole('dialog')
    expect(await violations(document.body)).toEqual([])
  })

  it('Toast, showing, has no violations', async () => {
    const user = userEvent.setup()
    function Fire() { const t = useMagmaToast(); return <button onClick={() => t.show({ title: 'Saved', description: 'Stored.' })}>Fire</button> }
    render(<MotionProvider mode={mode}><MagmaToastProvider duration={60_000}><Fire /></MagmaToastProvider></MotionProvider>)
    await user.click(screen.getByRole('button', { name: 'Fire' }))
    await screen.findByText('Saved')
    expect(await violations(document.body)).toEqual([])
  })
})
