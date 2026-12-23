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
- Spinner honours `motion="standard"`: the ribbon keeps a constant length and pace and does not wobble.
- Stepper honours `motion="standard"`: no elastic rebound on press, a plain nudge at the limits and no drag inertia.
- README: a table of what `standard` does in every component, and which ones have no standard mode (Button, LiquidButton, Activity).
- Rating, Progress, Switch, Checkbox, Tabs, Spinner, Stepper and Toast playgrounds on the site have a Liquid / Standard selector, like the components.
- CommandPalette honours `motion="standard"`: the hovered row gets a plain rounded bar that slides between rows, with no curvature.

### Changed
- Dark theme: softer text. Primary text and icons use `neutral-200` instead of `neutral-50`, secondary text the new `neutral-350` instead of `neutral-300`.
- The unprefixed names are the API (`Input`, `Dialog`, `LiquidSelect`, `ToastProvider`, `useToast`, `InputProps`…). The `Magma*` names
  remain as aliases marked `@deprecated`, to be removed in 1.0.
- Pagination: `variant` is now the kind of pagination, `'complete'` (every page, the default) or `'compact'` (a counter), and nothing else.
  It used to be `'liquid' | 'compact'`, which mixed the kind with the motion. How the complete list moves is the `motion` prop, like every
  other component: `magma` (liquid, the default) or `standard`. The compact counter has no liquid motion and is the same in both.
- `useControllable` returns a setter with a stable identity.
- Tabs: the `segmented` variant is now called `standard` (`'pill' | 'standard' | 'underline'`).
- Input: the focus border is neutral grey by default. It used the brand colour, which read as an error. The brand colour stays with `accent`.

- Light theme greys: hover surfaces (`surface/strong`, `surface/neutral-hover`) are one step lighter (new `neutral/150`, `#e6eaf0`, instead of
  `neutral/200`), and the Input has its own, stronger background (`surface/input`). This affects the hover of Slider, Select, Tooltip,
  Calendar range days, CommandPalette and Pagination, and every other component that used those tokens.
- Dark theme: `text/danger` is `red/300` instead of `red/400`, so error text passes AA contrast on the Input background (3.5 to 4.8).

- Drawer: only the handle on the left edge drags it. A press anywhere else used to drag it too, so its text could not be selected.

### Removed
- Rating: the `elastic` variant. `variant` is `'liquid' | 'flow'`. The `elasticity` prop stays: both variants use it.

### Fixed
- Pagination: reaching the first or last page from Previous or Next no longer drops the keyboard focus on the page; it moves to the
  selected page (complete) or the button that is still enabled (compact).
- Dialog and Drawer replayed their opening animation every time their parent re-rendered, and a `close()` from the footer was ignored
  while that happened. The Drawer slide-in restarted as well.
- Tooltip, TooltipLayer (used by AvatarGroup), DataTable and CommandPalette had markup that failed axe: an unnamed `role="tooltip"`,
  a button directly inside a table row, and a heading directly inside a listbox.
