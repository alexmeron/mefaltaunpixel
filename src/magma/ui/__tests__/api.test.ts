import { describe, expect, it } from 'vitest'
import * as ui from '..'

/** [deprecated name, canonical name] for every component and hook. */
const RENAMED: [string, string][] = [
  ['MagmaActivity', 'Activity'],
  ['MagmaAvatar', 'Avatar'],
  ['MagmaAvatarGroup', 'AvatarGroup'],
  ['MagmaCalendar', 'Calendar'],
  ['MagmaCommandPalette', 'CommandPalette'],
  ['MagmaDataTable', 'DataTable'],
  ['MagmaDialog', 'Dialog'],
  ['MagmaDrawer', 'Drawer'],
  ['MagmaInput', 'Input'],
  ['MagmaPagination', 'Pagination'],
  ['MagmaProgress', 'Progress'],
  ['MagmaRating', 'Rating'],
  ['MagmaSelect', 'LiquidSelect'],
  ['MagmaSpinner', 'Spinner'],
  ['MagmaStepper', 'Stepper'],
  ['MagmaToastProvider', 'ToastProvider'],
  ['useMagmaToast', 'useToast'],
  ['MagmaTooltip', 'Tooltip'],
]

describe('public API names', () => {
  it.each(RENAMED)('%s is the same thing as %s', (old, canonical) => {
    const exported = ui as unknown as Record<string, unknown>
    expect(exported[canonical], `${canonical} must be exported`).toBeDefined()
    expect(exported[old], `${old} must still be exported until 1.0`).toBe(exported[canonical])
  })

  it('exports no other Magma-prefixed value than the deprecated aliases', () => {
    // MagmaRootContext is the portal root provider documented in the README; it has no unprefixed twin.
    const allowed = new Set([...RENAMED.map(([old]) => old), 'MagmaRootContext'])
    const extra = Object.keys(ui).filter((k) => /^(Magma|useMagma)/.test(k) && !allowed.has(k))
    expect(extra).toEqual([])
  })
})
