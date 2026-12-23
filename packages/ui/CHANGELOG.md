# Changelog

Format: [Keep a Changelog](https://keepachangelog.com). Versions: 0.x may change the API in a minor release; 1.0 removes the deprecated names.

## [0.1.0] - Unreleased

First release.

### Added
- 23 components with a liquid (`magma`) and a calm (`standard`) motion mode, a `MotionProvider`, and design tokens for light and dark.
- `API.md`: a props table per component, generated from the exported types (`npm run api`; the package build fails when it is stale).
- Tests for every component: mounting in both modes, forwarding of native attributes and refs, keyboard behaviour, and an axe-core
  pass (also with Dialog, Drawer, Toast and CommandPalette open).
- Avatar and AvatarGroup honour `motion="standard"`: a plain hover that only grows the face under the pointer (no pushing of neighbours),
  a tooltip that does not deform, an opacity-only fade between people and no pop on the status dot.
- CommandPalette honours `motion="standard"`: the hovered row gets a plain rounded bar that slides between rows, with no curvature.

### Changed
- The unprefixed names are the API (`Input`, `Dialog`, `LiquidSelect`, `ToastProvider`, `useToast`, `InputProps`…). The `Magma*` names
  remain as aliases marked `@deprecated`, to be removed in 1.0.
- Pagination: `variant` is now the kind of pagination, `'complete'` (every page, the default) or `'compact'` (a counter), and nothing else.
  It used to be `'liquid' | 'compact'`, which mixed the kind with the motion. How the complete list moves is the `motion` prop, like every
  other component: `magma` (liquid, the default) or `standard`. The compact counter has no liquid motion and is the same in both.
- `useControllable` returns a setter with a stable identity.

### Fixed
- Dialog and Drawer replayed their opening animation every time their parent re-rendered, and a `close()` from the footer was ignored
  while that happened. The Drawer slide-in restarted as well.
- Tooltip, TooltipLayer (used by AvatarGroup), DataTable and CommandPalette had markup that failed axe: an unnamed `role="tooltip"`,
  a button directly inside a table row, and a heading directly inside a listbox.
